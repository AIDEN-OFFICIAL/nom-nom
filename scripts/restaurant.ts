// scripts/transform/restaurants.ts

import rawData from "./transform/input/restaurants.json";
import {
  slugify,
  parsePrice,
  parseRatingCount,
  getRestaurantStatus,
} from "./utils";

// import {RawRestaurant} from '../types'
export function extractRestaurantInfos() {
  return rawData.data.cards.map((card: any) => card.card?.card).filter(Boolean);
}

export function transformRestaurant(rawRestaurant: any) {
  const raw = rawRestaurant.info;

  return {
    sourceId: Number(raw.id),

    name: raw.name || "Unknown Restaurant",

    slug: slugify(raw.name),

    description: `${raw.name} serves ${raw.cuisines.join(", ")}.`,

    image: raw.cloudinaryImageId || "default-image",

    bannerImage: raw.cloudinaryImageId,

    locality: raw.locality || raw.areaName || "Unknown",

    area: raw.areaName || raw.locality || "Unknown",

    city: "Ernakulam",

    state: "Kerala",

    latitude: 9.9312,

    longitude: 76.2673,

    costForTwo: parsePrice(raw.costForTwo),

    avgRating: raw.avgRating ?? 0,

    totalRatings: parseRatingCount(raw.totalRatingsString),

    googleRating:
      raw.externalRatings?.aggregatedRating?.rating === "--"
        ? raw.avgRating
        : Number(raw.externalRatings?.aggregatedRating?.rating),

    googleRatingCount: parseRatingCount(
      raw.externalRatings?.aggregatedRating?.ratingCount ?? "0",
    ),

    deliveryTime: raw.sla?.deliveryTime ?? 0,

    deliveryTimeLabel: raw.sla?.slaString ?? "N/A",

    offerHeader: raw.aggregatedDiscountInfoV3?.header ?? null,

    offerSubHeader: raw.aggregatedDiscountInfoV3?.subHeader ?? null,

    menuLink: rawRestaurant.cta?.link ?? null,

    status: getRestaurantStatus(raw.isOpen),

    pureVeg: false,
  };
}
