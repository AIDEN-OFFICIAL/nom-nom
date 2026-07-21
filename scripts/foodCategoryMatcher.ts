import fs from "fs/promises";

import menuItems from "./output/menuItems.json";
import { FOOD_CATEGORY_MATCHERS } from "./data/foodCategoryMatchers";

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchKeyword(text: string, keyword: string): boolean {
  if (!text) return false;
  const regex = new RegExp(`(?:^|\\W)${escapeRegExp(keyword.toLowerCase())}(?:$|\\W)`, "i");
  return regex.test(text);
}

function findFoodCategory(itemName: string, menuCategoryName?: string): string | null {
  const lowerItem = itemName.toLowerCase();

  // 1. Check itemName first across all defined category matchers
  for (const [category, keywords] of Object.entries(FOOD_CATEGORY_MATCHERS)) {
    if (keywords.some((kw) => matchKeyword(itemName, kw))) {
      return category;
    }
  }

  // 2. Secondary check on menuCategoryName if itemName didn't directly match
  if (menuCategoryName) {
    const lowerCat = menuCategoryName.toLowerCase();

    // Guardrail exclusions for generic menu category names
    if (lowerCat.includes("salad") && lowerItem.includes("soup")) return null;
    if (lowerCat.includes("pizza") && lowerItem.includes("sandwich")) return null;
    if (
      lowerCat.includes("biryani") &&
      (lowerItem.includes("fried rice") ||
        lowerItem.includes("curd rice") ||
        lowerItem.includes("steam rice") ||
        lowerItem.includes("jeera rice"))
    ) {
      return null;
    }

    for (const [category, keywords] of Object.entries(FOOD_CATEGORY_MATCHERS)) {
      if (keywords.some((kw) => matchKeyword(menuCategoryName, kw))) {
        return category;
      }
    }
  }

  return null;
}

async function main() {
  const matchedMenuItems = menuItems.map((item) => ({
    ...item,
    foodCategorySlug: findFoodCategory(item.name, item.menuCategoryName),
  }));

  const restaurantRelations = [
    ...new Map(
      matchedMenuItems
        .filter((item) => item.foodCategorySlug)
        .map((item) => [
          `${item.restaurantSourceId}-${item.foodCategorySlug}`,
          {
            restaurantSourceId: item.restaurantSourceId,
            foodCategorySlug: item.foodCategorySlug,
          },
        ]),
    ).values(),
  ];

  await fs.writeFile(
    "scripts/output/menuItemsFinal.json",
    JSON.stringify(matchedMenuItems, null, 2),
  );

  await fs.writeFile(
    "scripts/output/restaurantFoodCategories.json",
    JSON.stringify(restaurantRelations, null, 2),
  );

  const matchedCount = matchedMenuItems.filter((i) => i.foodCategorySlug).length;

  console.log("✅ Matching completed.");
  console.log(`Matched ${matchedCount} out of ${matchedMenuItems.length} menu items.`);

  const breakdown: Record<string, number> = {};
  matchedMenuItems.forEach((item) => {
    if (item.foodCategorySlug) {
      breakdown[item.foodCategorySlug] = (breakdown[item.foodCategorySlug] || 0) + 1;
    }
  });

  console.log("\nCategory Match Breakdown:");
  console.table(breakdown);
}

main();