import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sort = searchParams.get("sort");
    const rating = searchParams.get("rating");
    const fast = searchParams.get("fast");
    const veg = searchParams.get("veg");
    const category = searchParams.get("category");
    const limit = Number(searchParams.get("limit") ?? 12);
    const skip = Number(searchParams.get("skip") ?? 0);

    if (!category) {
      return NextResponse.json([]);
    }

    const where: Prisma.RestaurantWhereInput = {};
    if (rating === "Ratings 4.0+") {
      where.avgRating = { gte: 4 };
    }

    if (rating === "Ratings 4.5+") {
      where.avgRating = { gte: 4.5 };
    }

    if (veg === "Veg") {
      where.pureVeg = true;
    }

    if (veg === "Non Veg") {
      where.pureVeg = false;
    }

    let orderBy: Prisma.RestaurantOrderByWithRelationInput = {};
    switch (sort) {
      case "Top - Rated":
        orderBy = { avgRating: "desc" };
        break;

      case "Fast Delivery":
        orderBy = { deliveryTime: "asc" };
        break;

      case "Cost: Low to High":
        orderBy = { costForTwo: "asc" };
        break;

      case "Cost: High to Low":
        orderBy = { costForTwo: "desc" };
        break;

      default:
        orderBy = {};
    }
    const restaurants = await prisma.restaurant.findMany({
      where: {
        ...where,

        foodCategories: {
          some: {
            category: {
              slug: category,
            },
          },
        },

        ...(fast === "10 min delivery" && {
          deliveryTime: {
            lte: 10,
          },
        }),
      },

      orderBy,

      include: {
        cuisines: {
          include: {
            cuisine: true,
          },
        },
      },

      skip,
      take: limit,
    });

    return NextResponse.json(restaurants);
  } catch (err) {
    console.log("something went wrong", err);
  }
}
