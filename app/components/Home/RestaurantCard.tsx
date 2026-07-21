"use client";

import Image from "next/image";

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

type Props = {
  restaurant: Restaurant;
  priority?: boolean;
};
const RestaurantCard = ({ restaurant, priority = false,}: Props) => {
  if (!restaurant) return null;
  const { offerHeader, offerSubHeader } = restaurant || {};

  const { avgRating, name, locality, image, deliveryTime } =
    restaurant;
  return (
    <div
      className="Card  w-65 h-6 rounded-2xl mb-65 hover:border-7 border-solid border-white "
    >
      <div className="Image relative h-40 ">
        <Image
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${image}`}
          alt={name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 220px"
          className="w-full  object-cover object-center rounded-xl h-full  "
        />
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/100 to-transparent  rounded-xl h-15 text-white text-xl font-bold flex items-end py-2 pl-1 ">
          {offerHeader && offerSubHeader && (
            <h3>
              {offerHeader} {offerSubHeader}
            </h3>
          )}
        </div>
      </div>
      <div className="Card_footer mx-3 mt-1 ">
        <h3 className="font-bold text-lg truncate">{name}</h3>
        <h3 className="font-medium tracking-tight ">
          <span className="text-green-600 text-2xl">✪</span> {avgRating}
          <span className="font-semibold tracking-tighter"><span className="font-extralight"> • </span>{deliveryTime}-{deliveryTime+5} mins</span>
        </h3>
        {/* <h3>description</h3> */}
        <h3 className="text-zinc-500 font-medium truncate">
          {restaurant.cuisines.map((c) => c.cuisine.name).join(", ")}
        </h3>
        <h3 className="text-zinc-500 font-medium ">{locality}</h3>
      </div>
    </div>
  );
};

export default RestaurantCard;
