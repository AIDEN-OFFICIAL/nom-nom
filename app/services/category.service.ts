import { prisma } from "@/lib/prisma";

export async function getFoodCategories() {
  return prisma.foodCategory.findMany({
    where: {
      isActive: true,
    },

    orderBy: {
      displayOrder: "asc",
    },
  });
}