import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import { Eye, ParkingSquare, Utensils, Store, Navigation, Info } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { event } from '../data/event'
import type { Poi, PoiCategory } from '../types'
import { SectionHeading, naviUrl } from './ui'

type Filter = 'alle' | PoiCategory

const CAT: Record<PoiCategory, { label: string; Icon: LucideIcon; accent: boolean }> = {
  spot: { label: 'Spots', Icon: Eye, accent: true },
  parken: { label: 'Parken', Icon: ParkingSquare, accent: false },
  essen: { label: 'Essen', Icon: Utensils, accent: false },
  service: { label: 'Service', Icon: Store, accent: false },
}

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'alle', label: 'Alle' },
  { key: 'spot', label: 'Spots' },
  { key: 'parken', label: 'Parken' },
  { key: 'essen', label: 'Essen' },
  { key: 'service', label: 'Service' },
]

function divIcon(cat: PoiCategory): L.DivIcon {
  const { Icon, accent } = CAT[cat]
  const html = `<span class="poi-pin ${accent ? 'is-accent' : ''}">${renderToStaticMarkup(
    <Icon size={15} strokeWidth={2.3} />,
  )}</span>`
  return L.divIcon({ html, className: '', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] })
}

const ICONS = {
  spot: divIcon('spot'),
  parken: divIcon('parken'),
  essen: divIcon('essen'),
  service: divIcon('service'),
}

function NaviButton({ poi }: { poi: Poi }) {
  return (
    <a
      href={naviUrl(poi.navQuery)}
      target="_blank"
      rel="noopener noreferrer"
      className="navi-btn shrink-0"
    >
      <Navigation size={15} strokeWidth={2.2} />
      Navi
    </a>
  )
}

export function MapView() {
  const [filter, setFilter] = useState<Filter>('alle')

  const visible = useMemo(
    () => (filter === 'alle' ? event.pois : event.pois.filter((p) => p.category === filter)),
    [filter],
  )

  const grouped = useMemo(() => {
    const order: PoiCategory[] = ['spot', 'parken', 'essen', 'service']
    return order
      .map((c) => ({ cat: c, items: visible.filter((p) => p.category === c) }))
      .filter((g) => g.items.length > 0)
  }, [visible])

  return (
    <section>
      <div className="px-5 pt-5">
        <SectionHeading kicker="Vor Ort" title="Karte & Spots" />
      </div>

      <div className="mb-3 flex gap-2 overflow-x-auto px-5 pb-1" style={{ scrollbarWidth: 'none' }}>
        {FILTERS.map((f) => {
          const on = f.key === filter
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`shrink-0 rounded-full border px-3.5 py-2 font-display text-[13px] font-semibold transition-colors ${
                on ? 'border-accent bg-accent text-paper' : 'border-ink/20 bg-transparent text-ink/70'
              }`}
              style={{ minHeight: 40 }}
            >
              {f.label}
            </button>
          )
        })}
      </div>

      <div className="relative h-[56vh] min-h-[360px] w-full border-y border-line">
        <MapContainer
          center={[50.3357, 6.9558]}
          zoom={13}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {visible.map((p) => (
            <Marker key={p.id} position={p.approx} icon={ICONS[p.category]}>
              <Popup>
                <div className="min-w-[180px]">
                  <div className="font-display text-[15px] font-bold text-ink">{p.name}</div>
                  <p className="mt-1 text-[13px] leading-snug text-ink/75">{p.blurb}</p>
                  <a
                    href={naviUrl(p.navQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-dark"
                  >
                    <Navigation size={14} strokeWidth={2.3} /> Navi starten
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <p className="flex items-start gap-2 px-5 py-3 text-[12px] leading-snug text-ink/55">
        <Info size={14} strokeWidth={2} className="mt-0.5 shrink-0" />
        Marker-Positionen sind ungefähr. „Navi" startet die Google-Maps-Suche nach dem Namen – das führt
        dich zuverlässig hin.
      </p>

      <div className="px-5 pb-6">
        {grouped.map((g) => (
          <div key={g.cat} className="mb-5">
            <div className="mb-2 flex items-center gap-2">
              <h3 className="kicker text-ink/55">{CAT[g.cat].label}</h3>
              <span className="rule flex-1" />
            </div>
            <ul className="space-y-3">
              {g.items.map((p) => {
                const { Icon, accent } = CAT[p.category]
                return (
                  <li key={p.id} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm ${
                        accent ? 'bg-accent text-paper' : 'bg-paper-deep text-ink'
                      }`}
                    >
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-[16px] font-semibold leading-tight">{p.name}</div>
                      <p className="mt-0.5 text-[13px] leading-snug text-ink/65">{p.blurb}</p>
                    </div>
                    <NaviButton poi={p} />
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
