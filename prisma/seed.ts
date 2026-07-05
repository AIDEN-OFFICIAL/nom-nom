import { PrismaClient } from "@prisma/client";

import restaurants from "../scripts/output/restaurants.json";
import cuisines from "../scripts/output/cuisines.json";
import restaurantCuisines from "../scripts/output/restaurantCuisines.json";
import foodCategories from "./data/foodCategories.json";

const prisma = new PrismaClient();

async function main() {
    
    console.log("🌱 Seeding FoodCategory...");
    await prisma.foodCategory.createMany({
        data: foodCategories,
        skipDuplicates:true
    })
    
    console.log("🌱 Seeding Restaurants...");
    await prisma.restaurant.createMany({
        data: restaurants,
        skipDuplicates:true
    })
    
    console.log("🌱 Seeding cuisines...");
    await prisma.cuisine.createMany({
        data: cuisines,
        skipDuplicates:true
        
    })

    //  await seedRestaurantCuisines();

    console.log("🎉Seeding completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });