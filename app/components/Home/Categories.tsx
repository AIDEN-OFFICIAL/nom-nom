"use client";
import Image from "next/image";

type FoodCategory = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

type CategoriesProps = {
  cat: FoodCategory[];
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
};

const Categories = ({
  cat,
  selectedCategory,
  setSelectedCategory,
}: CategoriesProps) => {
  return (
    <section className="w-full">
      <h2 className=" text-2xl font-bold"> What&apos;s on your mind?</h2>
      <div
        className="
        mt-3
        flex
        gap-8
        overflow-x-auto
        overflow-y-hidden
        scroll-smooth
        scrollbar-none
        "
      >
        {cat.map((category, index) => (
          <div key={category.id} className="flex shrink-0">
            <Image
              src={category.image}
              width={150}
              priority={index === 0}
              height={150}
              className={` h-37
              w-auto
              cursor-pointer
              transition-transform
              duration-200
              hover:scale-105
              ${selectedCategory === category.slug ? "scale-115" : ""}
            `}
              alt={category.name}
              onClick={() => setSelectedCategory(category.slug)}
            />
          </div>
        ))}
      </div>

      <hr className="mt-10 border-zinc-200" />
    </section>
  );
};

export default Categories;
