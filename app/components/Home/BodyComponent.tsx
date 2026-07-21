"use client";

import { useEffect, useState, useRef } from "react";
import RestaurantCard from "./RestaurantCard";
import RestaurantCardShimmer from "./RestaurantCardShimmer";
import type { Filters } from "./HomeContents";

type Props = {
  selectedCategory: string;
  filters: Filters;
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

const BodyComponent = ({ selectedCategory, filters }: Props) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const TAKE = 12;

  const isFetchingRef = useRef(false);

  async function loadRestaurants(pageNumber: number, reset = false) {
    try {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;
      setLoading(true);

      const params = new URLSearchParams({
        category: selectedCategory,
        skip: String(pageNumber * TAKE),
        sort: filters.sort,
        rating: filters.rating,
        fast: filters.fast,
        veg: filters["veg/non"],
      });

      const res = await fetch(
        `/api/restaurants?${params.toString()}`,
      );

      const data: Restaurant[] = await res.json();
      setTimeout(() => {
        if (reset) {
          setRestaurants(data);
        } else {
          setRestaurants((prev) => [...prev, ...data]);
        }
        setHasMore(data.length === TAKE);
        isFetchingRef.current = false;
        setLoading(false);
      }, 400);
    } catch (error) {
      console.log("Error while fetching data", error);
    }
  }
  useEffect(() => {
    isFetchingRef.current = false;
    setRestaurants([]);
    setPage(0);
    loadRestaurants(0, true);
  }, [selectedCategory, filters]);

  useEffect(() => {
    if (page === 0) return;
    loadRestaurants(page);
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (!first) return;

        if (first.isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      {
        threshold: 1,
      },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, loading]);

  if (loading && restaurants.length === 0) {
    return <RestaurantCardShimmer />;
  }

  return (
    <>
      <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 ">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            priority={index < 4}
          />
        ))}
      </div>
      {loading && restaurants.length > 0 && <RestaurantCardShimmer />}

      <div ref={loaderRef} className="h-15" />
    </>
  );
};
export default BodyComponent;
