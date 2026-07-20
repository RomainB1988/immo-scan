import { Heart, MapPin, Maximize2, BedDouble, Zap } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import type { Listing } from '../types'
import { useListingStore } from '../store/useListingStore'
import SourceBadge from './SourceBadge'

export default function ListingCard({ listing }: { listing: Listing }) {
  const toggleFavorite = useListingStore((s) => s.toggleFavorite)

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
      <div className="relative overflow-hidden h-44">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {listing.isNew && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
            <Zap size={10} />
            Nouveau
          </div>
        )}

        <button
          onClick={() => toggleFavorite(listing.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition-transform"
        >
          <Heart
            size={14}
            className={listing.isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400'}
          />
        </button>

        <div className="absolute bottom-3 left-3">
          <SourceBadge source={listing.source} />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-1">{listing.title}</h3>
          <span className="text-base font-bold text-indigo-600 whitespace-nowrap">
            {listing.price.toLocaleString('fr-FR')} €
            <span className="text-xs font-normal text-slate-400">/mois</span>
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
          <MapPin size={11} />
          <span className="line-clamp-1">{listing.neighborhood}</span>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1">
            <Maximize2 size={11} />
            {listing.surface} m²
          </span>
          <span className="flex items-center gap-1">
            <BedDouble size={11} />
            {listing.rooms} pièce{listing.rooms > 1 ? 's' : ''}
          </span>
          {listing.furnished && (
            <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[10px]">Meublé</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
          <span className="text-[11px] text-slate-400">
            {formatDistanceToNow(listing.publishedAt, { addSuffix: true, locale: fr })}
          </span>
          <span className="text-[11px] text-slate-400">
            CC : +{listing.charges} €
          </span>
        </div>
      </div>
    </div>
  )
}
