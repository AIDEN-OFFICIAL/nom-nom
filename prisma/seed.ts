import { PrismaClient, RestaurantStatus } from "@prisma/client";

import restaurants from "../scripts/output/restaurants.json";
import cuisines from "../scripts/output/cuisines.json";
import restaurantCuisines from "../scripts/output/restaurantCuisines.json";
import foodCategories from "./data/foodCategories.json";
import menuCategories from "../scripts/output/menuCategories.json";
import restaurantFoodCategories from "../scripts/output/restaurantFoodCategories.json";
import menuItems from "../scripts/output/menuItemsFinal.json";

import { slugify } from "@/scripts/utils";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding FoodCategory...");
  await prisma.foodCategory.createMany({
    data: foodCategories,
    skipDuplicates: true,
  });

  console.log("🌱 Seeding Restaurants...");
  for (const restaurant of restaurants) {
    await prisma.restaurant.upsert({
      where: {
        slug: restaurant.slug,
      },
      update: {
        ...restaurant,
        status: restaurant.status as RestaurantStatus,
      },
      create: {
        ...restaurant,
        status: restaurant.status as RestaurantStatus,
      },
    });
  }

  console.log("🌱 Seeding cuisines...");
  await prisma.cuisine.createMany({
    data: cuisines,
    skipDuplicates: true,
  });

  console.log("🌱 Seeding Restaurant Cuisines...");
  const dbRestaurants = await prisma.restaurant.findMany({
    select: {
      id: true,
      sourceId: true,
    },
  });
  const dbCuisines = await prisma.cuisine.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const restaurantMap = new Map(dbRestaurants.map((r) => [r.sourceId, r.id]));
  const cuisineMap = new Map(dbCuisines.map((c) => [c.slug, c.id]));

  const relations = restaurantCuisines
    .flatMap((relation) => {
      const restaurantId = restaurantMap.get(relation.restaurantSourceId);
      const cuisineId = cuisineMap.get(relation.cuisineSlug);

      if (!restaurantId || !cuisineId) return [];

      return [{ restaurantId, cuisineId }];
    })
    .filter(Boolean);

  await prisma.restaurantCuisine.createMany({
    data: relations,
    skipDuplicates: true,
  });

  //menuCategory seeding
  console.log("🌱 Menu category seeding...");

  const categoryData = menuCategories.flatMap((category) => {
    const restaurantId = restaurantMap.get(category.restaurantSourceId);

    if (!restaurantId) return [];

    return [
      {
        restaurantId,
        slug: slugify(category.name),
        name: category.name,
        description: category.description,
        displayOrder: category.displayOrder,
      },
    ];
  });

  await prisma.menuCategory.createMany({
    data: categoryData,
    skipDuplicates: true,
  });

  //MenuCategory Map to get the MenuCategoryId to menuitems
  console.log("🌱 Restauraant food categoy seeding...");

  const dbMenuCategories = await prisma.menuCategory.findMany({
    select: {
      id: true,
      restaurantId: true,
      slug: true,
    },
  });

  const menuCategoryMap = new Map(
    dbMenuCategories.map((c) => [`${c.restaurantId}-${c.slug}`, c.id]),
  );

  const dbFoodCategories = await prisma.foodCategory.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const foodCategoryMap = new Map(dbFoodCategories.map((f) => [f.slug, f.id]));

  const restaurantFoodCategoryData = restaurantFoodCategories.flatMap(
    (relation) => {
      const restaurantId = restaurantMap.get(relation.restaurantSourceId);

      const categoryId = foodCategoryMap.get(relation.foodCategorySlug);

      if (!restaurantId || !categoryId) return [];

      return [
        {
          restaurantId,
          categoryId,
        },
      ];
    },
  );

  await prisma.restaurantFoodCategory.createMany({
    data: restaurantFoodCategoryData,
    skipDuplicates: true,
  });

  //menu Items
  console.log("🌱 Menu Items seeding...");

  const menuItemData = menuItems.flatMap((item) => {
    if (!item.foodCategorySlug) return [];

    const restaurantId = restaurantMap.get(item.restaurantSourceId);

    const menuCategorySlug = slugify(item.menuCategoryName);

    const menuCategoryId = menuCategoryMap.get(
      `${restaurantId}-${menuCategorySlug}`,
    );

    const foodCategoryId = foodCategoryMap.get(item.foodCategorySlug);

    if (!restaurantId || !menuCategoryId || !foodCategoryId) return [];

    return [
      {
        restaurantId,

        menuCategoryId,

        foodCategoryId,

        sourceId: item.sourceId,

        name: item.name,

        slug: item.slug,

        description: item.description,

        image: item.image,

        imageId: item.imageId,

        displayOrder: item.displayOrder,

        price: item.price,

        originalPrice: item.originalPrice,

        rating: item.rating,

        ratingCount: item.ratingCount,

        isVeg: item.isVeg,

        isAvailable: item.isAvailable,
      },
    ];
  });

  await prisma.menuItem.createMany({
    data: menuItemData,
    skipDuplicates: true,
  });

  console.log("🎉Seeding completed");
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
