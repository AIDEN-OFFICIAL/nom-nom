"use client";

import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

type Props = {
  selectedCategory: string;
};

type Restaurant = {
  id: string;
  name: string;
  slug: string;
  image: string;
  avgRating: number;
  deliveryTime: number;
  costForTwo: number;
  offerHeader: string | null;
  offerSubHeader: string | null;
  locality: string;
  area: string;
  cuisines: {
    cuisine: {
      name: string;
    };
  }[];
};

const BodyComponent = ({ selectedCategory }: Props) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    async function loadRestaurants() {
      const res = await fetch(`/api/restaurants?category=${selectedCategory}`);

      const data = await res.json();
      console.log(data); // <-- Add this

      setRestaurants(data);
    }
    console.log("res:", restaurants);
    loadRestaurants();
  }, [selectedCategory]);

  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 ">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
};
export default BodyComponent;
