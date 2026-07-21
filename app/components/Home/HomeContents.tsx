"use client";
import { useState } from "react";
import Categories from "./Categories";
import Filter from "./Filter";
import BodyComponent from "./BodyComponent";

type FoodCategory = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

type HomeContentsProps = {
  cat: FoodCategory[];
};

export type Filters = {
  sort: string;
  rating: string;
  fast: string;
  "veg/non": string;
};

const HomeContents = ({ cat }: HomeContentsProps) => {
  const [selectedCategory, setSelectedCategory] = useState(cat[0].slug);
  const [filters, setFilters] = useState<Filters>({
    sort: "",
    rating: "",
    fast: "",
    "veg/non": "",
  });
  return (
    <>
      <Categories
        cat={cat}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <Filter setFilters={setFilters} filters={filters} />
      <BodyComponent selectedCategory={selectedCategory} filters={filters} />
    </>
  );
};
export default HomeContents;
