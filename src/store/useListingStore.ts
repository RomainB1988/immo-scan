import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Listing, Filters, Source } from '../types'
import { INITIAL_LISTINGS } from '../data/mockListings'

const DEFAULT_FILTERS: Filters = {
  city: 'Toutes',
  priceMin: 0,
  priceMax: 3000,
  surfaceMin: 0,
  rooms: 'Tous',
  sources: ['SeLoger', 'Bienici', 'PAP', 'Leboncoin'],
  furnished: null,
  query: '',
}

interface ListingStore {
  listings: Listing[]
  filters: Filters
  favorites: string[]
  view: 'list' | 'map'
  addListings: (listings: Listing[]) => void
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void
  toggleSource: (source: Source) => void
  toggleFavorite: (id: string) => void
  resetFilters: () => void
  setView: (v: 'list' | 'map') => void
  markSeen: () => void
}

export const useListingStore = create<ListingStore>()(
  persist(
    (set) => ({
      listings: INITIAL_LISTINGS,
      filters: DEFAULT_FILTERS,
      favorites: [],
      view: 'list',
      addListings: (newListings) =>
        set((s) => ({ listings: [...newListings, ...s.listings] })),
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),
      toggleSource: (source) =>
        set((s) => ({
          filters: {
            ...s.filters,
            sources: s.filters.sources.includes(source)
              ? s.filters.sources.filter((src) => src !== source)
              : [...s.filters.sources, source],
          },
        })),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
      setView: (view) => set({ view }),
      markSeen: () =>
        set((s) => ({
          listings: s.listings.map((l) => ({ ...l, isNew: false })),
        })),
    }),
    { name: 'immo-scan-storage', partialize: (s) => ({ favorites: s.favorites }) }
  )
)

export const selectFiltered = (s: ListingStore) => {
  const { listings, filters, favorites } = s
  return listings.filter((l) => {
    if (filters.city !== 'Toutes' && l.city !== filters.city) return false
    if (l.price < filters.priceMin || l.price > filters.priceMax) return false
    if (l.surface < filters.surfaceMin) return false
    if (filters.rooms !== 'Tous' && l.rooms !== filters.rooms) return false
    if (!filters.sources.includes(l.source)) return false
    if (filters.furnished !== null && l.furnished !== filters.furnished) return false
    if (filters.query) {
      const q = filters.query.toLowerCase()
      if (!l.title.toLowerCase().includes(q) && !l.neighborhood.toLowerCase().includes(q)) return false
    }
    return true
  }).map((l) => ({ ...l, isFavorite: favorites.includes(l.id) }))
}
