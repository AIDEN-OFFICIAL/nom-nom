// scripts/transform/types.ts

export interface RawRestaurant {
  info: {
    id: string
    name: string
    cloudinaryImageId: string
    locality: string
    areaName: string
    costForTwo: string
    cuisines: string[]
    avgRating: number
    totalRatingsString: string
    sla: {
      deliveryTime: number
      slaString: string
    }
    availability: {
      opened: boolean
    }
    externalRatings?: {
      aggregatedRating?: {
        rating?: string
        ratingCount?: string
      }
    }
  }
}

export interface RestaurantOutput {
  sourceId: number

  name: string
  slug: string
  description: string | null

  image: string
  bannerImage: string | null

  locality: string
  area: string
  city: string
  state: string

  latitude: number | null
  longitude: number | null

  costForTwo: number

  avgRating: number
  totalRatings: number

  googleRating: number | null
  googleRatingCount: number | null

  deliveryTime: number
  deliveryTimeLabel: string

  status: "OPEN" | "CLOSED"
  pureVeg: boolean
}