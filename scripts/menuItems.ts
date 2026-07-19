import fs from "fs/promises";
import path from "path";
import { slugify, parseRatingCount } from "./utils";
import restaurants from "./output/restaurants.json";

type ItemInfo = {
  id: string;
  name: string;
  description?: string;
  imageId?: string;
  price?: number;
  defaultPrice?: number;
  finalPrice?: number;
  isAvailable?: boolean;

  itemAttribute?: {
    vegClassifier?: string;
  };

  ratings?: {
    aggregatedRating?: {
      rating?: string;
      ratingCountV2?: string;
    };
  };
};

type ItemCard = {
  card: {
    info: ItemInfo;
  };
};

type ItemCategory = {
  menuCategoryName: string;
  items: ItemCard[];
};

type MenuItemOutput = {
  restaurantSourceId: number;
  restaurantName: string;

  menuCategoryName: string;

  sourceId: number;

  name: string;
  slug: string;

  description: string | null;

  image: string;
  imageId: string | null;

  displayOrder: number;

  price: number;
  originalPrice: number | null;

  rating: number;
  ratingCount: number;

  isVeg: boolean;
  isAvailable: boolean;
};

function findMenuItems(
  obj: unknown,
  result: ItemCategory[] = [],
): ItemCategory[] {
  if (!obj || typeof obj !== "object") return result;

  const current = obj as Record<string, unknown>;

  if (
    typeof current["@type"] === "string" &&
    current["@type"].includes("ItemCategory") &&
    typeof current.title === "string" &&
    Array.isArray(current.itemCards)
  ) {
    result.push({
      menuCategoryName: current.title,
      items: current.itemCards as ItemCard[],
    });
  }

  for (const value of Object.values(current)) {
    findMenuItems(value, result);
  }

  return result;
}

async function findMenu() {
  const INPUT_DIR = "scripts/scrape/output";

  const files = await fs.readdir(INPUT_DIR);

  const output: MenuItemOutput[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    const json = JSON.parse(
      await fs.readFile(path.join(INPUT_DIR, file), "utf-8"),
    );

    const restaurantSourceId = Number(path.parse(file).name);

    const restaurant = restaurants.find(
      (r) => r.sourceId === restaurantSourceId,
    );

    const categories = findMenuItems(json);

    for (const category of categories) {
      category.items.forEach((item, index) => {
        const info = item.card.info;

        output.push({
          restaurantSourceId,
          restaurantName: restaurant?.name ?? "",

          menuCategoryName: category.menuCategoryName,

          sourceId: Number(info.id),

          name: info.name,
          slug: slugify(info.name),

          description: info.description ?? null,

          image: info.imageId
            ? `https://media-assets.swiggy.com/swiggy/image/upload/${info.imageId}`
            : "",

          imageId: info.imageId ?? null,

          displayOrder: index + 1,

          price: Math.round((info.price ?? info.defaultPrice ?? 0) / 100),

          originalPrice:
            info.price &&
            info.finalPrice &&
            info.price !== info.finalPrice
              ? Math.round(info.price / 100)
              : null,

          rating: Number(info.ratings?.aggregatedRating?.rating ?? 0),

          ratingCount: parseRatingCount(
            info.ratings?.aggregatedRating?.ratingCountV2 ?? "0",
          ),

          isVeg: info.itemAttribute?.vegClassifier === "VEG",

          isAvailable: info.isAvailable ?? true,
        });
      });
    }
  }

  await fs.writeFile(
    "scripts/output/menuItems.json",
    JSON.stringify(output, null, 2),
  );

  console.log(`🎉 Extracted ${output.length} menu items`);
}

findMenu();