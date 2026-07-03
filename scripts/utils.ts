// scripts/transform/utils.ts

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function parsePrice(costForTwo: string): number {
  return Number(costForTwo.replace(/[^\d]/g, ""));
}

export function parseRatingCount(rating: string): number {
  if (!rating || rating === "--") return 0;

  const value = rating.toUpperCase();

  if (value.includes("K")) {
    return Math.round(parseFloat(value) * 1000);
  }

  if (value.includes("M")) {
    return Math.round(parseFloat(value) * 1000000);
  }

  return Number(value.replace(/[^\d]/g, ""));
}

export function getRestaurantStatus(isOpen: boolean) {
  return isOpen ? "OPEN" : "CLOSED";
}