import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        
        const { searchParams } = new URL(req.url);
        
        const category = searchParams.get("category");
        const limit = Number(searchParams.get("limit") ?? 12);
        
        if (!category) {
    return NextResponse.json([]);
  }

  const restaurants = await prisma.restaurant.findMany({
    where: {
      foodCategories: {
          some: {
          category: {
            slug: category,
          },
        },
      },
    },

    include: {
      cuisines: {
        include: {
          cuisine: true,
        },
      },
    },

    take: limit,
  });
  
  return NextResponse.json(restaurants);
}
catch (err) {
    console.log('something went wrong',err)
}
}