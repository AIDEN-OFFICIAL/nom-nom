import fs from "fs/promises";
import restaurants from "../output/restaurants.json";

//helper function to fetch menu:

async function fetchMenu(restaurantId: number) {
  const url =
    `https://www.swiggy.com/mapi/menu/pl` +
    `?page-type=REGULAR_MENU` +
    `&complete-menu=true` +
    `&lat=9.94060` +
    `&lng=76.26530` +
    `&restaurantId=${restaurantId}` +
    `&submitAction=ENTER`;

  const response = await fetch(url, {
    headers: {
      platform: "mweb",
      __fetch_req__: "true",
      "content-type": "application/json",
      "user-agent": "Mozilla/5.0",
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return await response.json();
}

async function scrapeMenus() {
  for (const restaurant of restaurants) {
    console.log(
      "Downloading details of",
      restaurant.name,
      "\nId:",
      restaurant.sourceId,
    );

    try {
      if (!restaurant.sourceId) continue;
      const menu = await fetchMenu(restaurant.sourceId);

      await fs.writeFile(
        `scripts/scrape/output/${restaurant.sourceId}.json`,
        JSON.stringify(menu, null, 2),
      );
      await new Promise((resolve) => setTimeout(resolve, 700));
    } catch (err) {
        console.log("Failed:", restaurant.name);
        console.log(err);
        
    }
  }
}

scrapeMenus();
