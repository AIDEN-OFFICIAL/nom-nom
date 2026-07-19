import fs from "fs/promises";
import path from "path";
import { slugify } from "./utils";
type MenuCategoryOutput = {
  restaurantSourceId: number;
  name: string;
  description: string | null;
  displayOrder: number;
};

function findItemCategories(obj: any, result: any[] = []) {
  if (!obj || typeof obj !== "object") return result;

  if (obj["@type"]?.includes("ItemCategory") && obj.title && obj.itemCards) {
    result.push(obj);
  }

  for (const value of Object.values(obj)) {
    findItemCategories(value, result);
  }

  return result;
}

async function findMenuCategories() {
  const INPUT_DIR = "scripts/scrape/output";
  const files = await fs.readdir(INPUT_DIR);
  console.log(files);

  const output: MenuCategoryOutput[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    const filePath = path.join(INPUT_DIR, file);
    const fileContent = await fs.readFile(filePath, "utf-8");
    const json = JSON.parse(fileContent);
    const restaurantSourceId = Number(path.parse(file).name);

    const categories = findItemCategories(json);

    const transformed = categories.map((category, index) => ({
      restaurantSourceId,
      name: category.title,
      description: null,
      displayOrder: index + 1,
      slug: slugify(category.title),
    }));

    const unique = [...new Map(transformed.map((c) => [c.name, c])).values()];
    output.push(...unique);

    console.log(`🎉 Extracted ${output.length} menu categories`);
  }
  await fs.writeFile(
    "scripts/output/menuCategories.json",
    JSON.stringify(output, null, 2),
  );
}

findMenuCategories();
