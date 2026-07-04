import rawData from "./transform/input/restaurants.json";
import { slugify } from "./utils";
function extractRestaurantInfos() {
  return rawData.data.cards
    .map((card: any) => card.card?.card?.info)
    .filter(Boolean);
}
export function transformRestaurantCuisines() {
  const restaurants = extractRestaurantInfos();
  return restaurants.flatMap((restaurant: any) =>
    restaurant.cuisines.map((cuisine: string) => ({
      restaurantSourceId: Number(restaurant.id),
      cuisineSlug: slugify(cuisine),
    })),
  );
}
console.log(transformRestaurantCuisines());
