import rawData from "./transform/input/restaurants.json";
import { slugify } from "./utils";

function extractRestaurantInfos() {
  return rawData.data.cards
    .map((card: any) => card.card?.card?.info)
    .filter(Boolean);
}
export function transformCuisines() {
  const restaurants = extractRestaurantInfos();
  const cuisineSet = new Set<string>();
  restaurants.forEach((restaurant: any) => {
    restaurant.cuisines.forEach((cuisine: string) => {
      cuisineSet.add(cuisine);
    });
  });
  return [...cuisineSet]
    .map((name) => ({
      name,
      slug: slugify(name),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
console.log(transformCuisines());
