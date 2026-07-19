import fs from "fs/promises";

import menuItems from "./output/menuItems.json";
import { FOOD_CATEGORY_MATCHERS } from "./data/foodCategoryMatchers";

function findFoodCategory(itemName: string): string | null {
  const lower = itemName.toLowerCase();

  for (const [category, keywords] of Object.entries(
    FOOD_CATEGORY_MATCHERS,
  )) {
    if (
      keywords.some((keyword) =>
        lower.includes(keyword.toLowerCase()),
      )
    ) {
      return category;
    }
  }

  return null;
}
async function main() {
const matchedMenuItems = menuItems.map((item) => ({
  ...item,
  foodCategorySlug: findFoodCategory(item.name),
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

console.log("✅ Matching completed.");
console.log(
  `Matched ${matchedMenuItems.filter(i => i.foodCategorySlug).length} menu items.`,
);
}
main()