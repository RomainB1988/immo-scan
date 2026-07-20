export type Source = 'SeLoger' | 'Bienici' | 'PAP' | 'Leboncoin'
export type PropertyType = 'Studio' | 'T1' | 'T2' | 'T3' | 'T4' | 'T5+'
export type City = 'Paris' | 'Lyon' | 'Marseille' | 'Bordeaux' | 'Toulouse' | 'Nantes' | 'Lille'

export interface Listing {
  id: string
  title: string
  source: Source
  city: City
  neighborhood: string
  price: number
  surface: number
  rooms: number
  type: PropertyType
  address: string
  lat: number
  lng: number
  images: string[]
  description: string
  available: string
  publishedAt: Date
  isNew: boolean
  isFavorite?: boolean
  charges: number
  floor: number | null
  furnished: boolean
}

export interface Filters {
  city: City | 'Toutes'
  priceMin: number
  priceMax: number
  surfaceMin: number
  rooms: number | 'Tous'
  sources: Source[]
  furnished: boolean | null
  query: string
}
