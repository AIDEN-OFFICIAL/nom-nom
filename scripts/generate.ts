import fs from 'fs'
import path from 'path'

import { transformRestaurantCuisines } from './restaurantCuisines'
import {transformCuisines} from './cuisines'
import { extractRestaurantInfos, transformRestaurant } from './restaurant'

const outputDir = path.join(__dirname, "output");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

function saveJSON(filename: string, data: unknown) {
  fs.writeFileSync(
    path.join(outputDir, filename),
    JSON.stringify(data, null, 2)
  );

  console.log(`✅ Generated ${filename}`);
}

const restaurants = extractRestaurantInfos().map(transformRestaurant);
console.log(restaurants)
saveJSON("restaurants.json", restaurants);

const cuisines = transformCuisines();
saveJSON("cuisines.json", cuisines);

const restaurantCuisines = transformRestaurantCuisines()
saveJSON("restaurantCuisines.json", restaurantCuisines)

console.log("🎉 All JSON files generated successfully!");