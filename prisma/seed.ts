import { PrismaClient,RestaurantStatus } from "@prisma/client";

import restaurants from "../scripts/output/restaurants.json";
import cuisines from "../scripts/output/cuisines.json";
import restaurantCuisines from "../scripts/output/restaurantCuisines.json";
import foodCategories from "./data/foodCategories.json";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding FoodCategory...");
  await prisma.foodCategory.createMany({
    data: foodCategories,
    skipDuplicates: true,
  });

  console.log("🌱 Seeding Restaurants...");
  await prisma.restaurant.createMany({
    data: restaurants.map((restaurant) => ({
    ...restaurant,
    status: restaurant.status as RestaurantStatus,
  })),
    skipDuplicates: true,
  });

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

  const restaurantMap = new Map(dbRestaurants.map((r) => [r.sourceId,r.id]));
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
