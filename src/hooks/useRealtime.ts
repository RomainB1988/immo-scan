import { useEffect } from 'react'
import { useListingStore } from '../store/useListingStore'
import { NEW_LISTINGS_POOL } from '../data/mockListings'
import type { Listing } from '../types'

let poolIndex = 0

export function useRealtime() {
  const addListings = useListingStore((s) => s.addListings)

  useEffect(() => {
    const interval = setInterval(() => {
      const template = NEW_LISTINGS_POOL[poolIndex % NEW_LISTINGS_POOL.length]
      poolIndex++
      const newListing: Listing = {
        ...template,
        id: crypto.randomUUID(),
        publishedAt: new Date(),
        isNew: true,
      }
      addListings([newListing])
    }, 18000)

    return () => clearInterval(interval)
  }, [addListings])
}
