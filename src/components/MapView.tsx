import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import type { Listing } from '../types'
import SourceBadge from './SourceBadge'

const createIcon = (isNew: boolean) =>
  L.divIcon({
    className: '',
    html: `<div style="
      background:${isNew ? '#10b981' : '#6366f1'};
      width:12px;height:12px;border-radius:50%;
      border:2px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  })

export default function MapView({ listings }: { listings: Listing[] }) {
  const center: [number, number] = listings.length > 0
    ? [listings[0].lat, listings[0].lng]
    : [46.603354, 1.888334]

  return (
    <div className="flex-1 rounded-2xl overflow-hidden border border-slate-100 shadow-sm" style={{ height: '70vh' }}>
      <MapContainer center={center} zoom={6} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {listings.map((l) => (
          <Marker key={l.id} position={[l.lat, l.lng]} icon={createIcon(l.isNew)}>
            <Popup>
              <div className="min-w-[180px]">
                <div className="mb-1"><SourceBadge source={l.source} /></div>
                <p className="font-semibold text-sm text-slate-800">{l.title}</p>
                <p className="text-xs text-slate-500 mb-1">{l.neighborhood}</p>
                <p className="text-base font-bold text-indigo-600">{l.price.toLocaleString('fr-FR')} €/mois</p>
                <p className="text-xs text-slate-500">{l.surface} m² · {l.rooms} pièce{l.rooms > 1 ? 's' : ''}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
