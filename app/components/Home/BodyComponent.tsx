"use client";

import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import RestaurantCardShimmer from "./RestaurantCardShimmer";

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
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadRestaurants() {
      setLoading(true);
      const res = await fetch(`/api/restaurants?category=${selectedCategory}`);

      const data = await res.json();
      console.log(data); // <-- Add this

      setRestaurants(data);
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
    console.log("res:", restaurants);
    loadRestaurants();
  }, [selectedCategory]);
  if (loading) {
    return <RestaurantCardShimmer/>;
  }

  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 ">
      {restaurants.map((restaurant,index) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} priority={index < 4}/>
      ))}
    </div>
  );
};
export default BodyComponent;
