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

const HomeContents = ({cat}:HomeContentsProps) => {
  const [selectedCategory, setSelectedCategory] = useState(cat[0].slug);
  return (
    <>
          <Categories cat={cat} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
          <Filter/>
          <BodyComponent selectedCategory={selectedCategory} />
    </>
  );
};
export default HomeContents;
