import { useEffect, useMemo, useState } from 'react'
import { LayoutGrid, Map, Bell, Heart, Search } from 'lucide-react'
import { useListingStore } from './store/useListingStore'
import { useRealtime } from './hooks/useRealtime'
import Filters from './components/Filters'
import ListingCard from './components/ListingCard'
import MapView from './components/MapView'

export default function App() {
  const listings = useListingStore((s) => s.listings)
  const filters = useListingStore((s) => s.filters)
  const favorites = useListingStore((s) => s.favorites)
  const view = useListingStore((s) => s.view)
  const setView = useListingStore((s) => s.setView)
  const markSeen = useListingStore((s) => s.markSeen)

  const filtered = useMemo(() => {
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
  }, [listings, filters, favorites])
  const [showFavorites, setShowFavorites] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  useRealtime()

  const newCount = listings.filter((l) => l.isNew).length

  useEffect(() => {
    if (newCount > 0) {
      setToastVisible(true)
      const t = setTimeout(() => setToastVisible(false), 4000)
      return () => clearTimeout(t)
    }
  }, [listings.length])

  const displayed = showFavorites
    ? filtered.filter((l) => favorites.includes(l.id))
    : filtered

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Search size={15} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 leading-none">ImmoScan</h1>
              <p className="text-[10px] text-slate-400">Agrégateur d'annonces en temps réel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setShowFavorites(!showFavorites) }}
              className={`flex items-center gap-1.5 text-sm px-3 py-2 rounded-xl border transition-colors ${
                showFavorites
                  ? 'bg-red-50 text-red-500 border-red-200'
                  : 'text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              <Heart size={14} className={showFavorites ? 'fill-red-500' : ''} />
              <span className="hidden sm:inline">Favoris</span>
              {favorites.length > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => { markSeen(); setView('list') }}
              className={`flex items-center gap-1.5 text-sm px-3 py-2 rounded-xl border transition-colors ${
                view === 'list' && !showFavorites
                  ? 'bg-indigo-50 text-indigo-600 border-indigo-200'
                  : 'text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              <LayoutGrid size={14} />
              <span className="hidden sm:inline">Liste</span>
              {newCount > 0 && (
                <span className="bg-emerald-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">
                  {newCount} new
                </span>
              )}
            </button>

            <button
              onClick={() => setView('map')}
              className={`flex items-center gap-1.5 text-sm px-3 py-2 rounded-xl border transition-colors ${
                view === 'map'
                  ? 'bg-indigo-50 text-indigo-600 border-indigo-200'
                  : 'text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              <Map size={14} />
              <span className="hidden sm:inline">Carte</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast nouvelle annonce */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <div className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-3 rounded-2xl shadow-lg text-sm font-medium">
          <Bell size={14} />
          Nouvelle annonce disponible !
        </div>
      </div>

      {/* Main */}
      <main className="max-w-screen-xl mx-auto px-6 py-6">
        {/* Stats bar */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-800">{displayed.length}</span> annonce{displayed.length > 1 ? 's' : ''}
            {showFavorites ? ' en favoris' : ' trouvée' + (displayed.length > 1 ? 's' : '')}
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400">Mise à jour en temps réel</span>
          </div>
        </div>

        <div className="flex gap-6 items-start">
          <Filters />

          {view === 'map' ? (
            <MapView listings={displayed} />
          ) : (
            <div className="flex-1">
              {displayed.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                  <Search size={40} className="mb-3 opacity-30" />
                  <p className="font-medium">Aucune annonce ne correspond à vos critères</p>
                  <p className="text-sm mt-1">Essayez d'élargir vos filtres</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayed.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
