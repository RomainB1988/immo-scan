import { SlidersHorizontal, X } from 'lucide-react'
import type { Source, City } from '../types'
import { useListingStore } from '../store/useListingStore'

const CITIES: (City | 'Toutes')[] = ['Toutes', 'Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse', 'Nantes', 'Lille']
const SOURCES: Source[] = ['SeLoger', 'Bienici', 'PAP', 'Leboncoin']
const ROOMS = ['Tous', 1, 2, 3, 4] as const

const sourceColors: Record<Source, string> = {
  SeLoger:   'bg-blue-500',
  Bienici:   'bg-violet-500',
  PAP:       'bg-orange-500',
  Leboncoin: 'bg-amber-500',
}

export default function Filters() {
  const { filters, setFilter, toggleSource, resetFilters } = useListingStore()

  return (
    <aside className="w-72 flex-shrink-0 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 h-fit sticky top-20">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 font-semibold text-slate-700">
          <SlidersHorizontal size={16} />
          Filtres
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-slate-400 hover:text-indigo-500 flex items-center gap-1 transition-colors"
        >
          <X size={12} /> Réinitialiser
        </button>
      </div>

      {/* Recherche */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Recherche</label>
        <input
          type="text"
          placeholder="Quartier, titre..."
          value={filters.query}
          onChange={(e) => setFilter('query', e.target.value)}
          className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Ville */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Ville</label>
        <div className="flex flex-wrap gap-1.5">
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => setFilter('city', city)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                filters.city === city
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Prix */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">
          Budget max : <span className="text-indigo-600 font-semibold">{filters.priceMax.toLocaleString('fr-FR')} €</span>
        </label>
        <input
          type="range"
          min={300} max={3000} step={50}
          value={filters.priceMax}
          onChange={(e) => setFilter('priceMax', Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>300 €</span><span>3 000 €</span>
        </div>
      </div>

      {/* Surface */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">
          Surface min : <span className="text-indigo-600 font-semibold">{filters.surfaceMin} m²</span>
        </label>
        <input
          type="range"
          min={0} max={120} step={5}
          value={filters.surfaceMin}
          onChange={(e) => setFilter('surfaceMin', Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>0 m²</span><span>120 m²</span>
        </div>
      </div>

      {/* Pièces */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Pièces</label>
        <div className="flex gap-1.5">
          {ROOMS.map((r) => (
            <button
              key={r}
              onClick={() => setFilter('rooms', r as typeof filters.rooms)}
              className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
                filters.rooms === r
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {r === 'Tous' ? 'Tous' : `${r}P`}
            </button>
          ))}
        </div>
      </div>

      {/* Meublé */}
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Meublé</label>
        <div className="flex gap-1.5">
          {([null, true, false] as const).map((val) => (
            <button
              key={String(val)}
              onClick={() => setFilter('furnished', val)}
              className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
                filters.furnished === val
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {val === null ? 'Tous' : val ? 'Oui' : 'Non'}
            </button>
          ))}
        </div>
      </div>

      {/* Sources */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Sources</label>
        <div className="space-y-2">
          {SOURCES.map((source) => (
            <label key={source} className="flex items-center gap-2.5 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={filters.sources.includes(source)}
                  onChange={() => toggleSource(source)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                  filters.sources.includes(source)
                    ? `${sourceColors[source]} border-transparent`
                    : 'border-slate-300'
                }`}>
                  {filters.sources.includes(source) && (
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm text-slate-600 group-hover:text-slate-800">{source}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
