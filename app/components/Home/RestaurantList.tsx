import { getRestaurantsByCategory } from "@/app/services/restaurant.service";

const RestaurantList = async() => {
     const restaurants = await getRestaurantsByCategory("biriyani");
  return (
    <div>RestaurantList</div>
  )
}
export default RestaurantList
