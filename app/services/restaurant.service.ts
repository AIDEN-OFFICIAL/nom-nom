import { prisma } from "@/lib/prisma";

export async function getRestaurantsByCategory(slug:string, limit=12) {
  return prisma.restaurant.findMany({
    where: {
          foodCategories: {
            some: {
              slug,
          },
      },
    },

      take: limit,
      include: {
        cuisine:true,
    },
  });
}