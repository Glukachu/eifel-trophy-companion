import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  WifiOff,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { WeatherHour } from '../hooks/useWeather'

interface Props {
  hours: WeatherHour[] | null
  loading: boolean
  error: boolean
}

function codeInfo(code: number): { Icon: LucideIcon; label: string } {
  if (code === 0) return { Icon: Sun, label: 'Klar' }
  if (code === 1 || code === 2) return { Icon: CloudSun, label: 'Heiter' }
  if (code === 3) return { Icon: Cloud, label: 'Bewölkt' }
  if (code === 45 || code === 48) return { Icon: CloudFog, label: 'Nebel' }
  if ([51, 53, 55, 56, 57].includes(code)) return { Icon: CloudDrizzle, label: 'Niesel' }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { Icon: CloudRain, label: 'Regen' }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { Icon: CloudSnow, label: 'Schnee' }
  if ([95, 96, 99].includes(code)) return { Icon: CloudLightning, label: 'Gewitter' }
  return { Icon: Cloud, label: 'Wechselhaft' }
}

export function WeatherPanel({ hours, loading, error }: Props) {
  const relevant = hours?.filter((h) => {
    const n = Number(h.hour)
    return n >= 7 && n <= 20
  })

  return (
    <section className="mt-8">
      <div className="mb-1 kicker text-accent">Wetter</div>
      <h3 className="text-[22px] font-bold leading-none">Nürburg, Renntag</h3>
      <p className="mt-1.5 text-[13px] text-ink/60">Relevant für Spot- und Klamottenwahl.</p>

      {loading && <div className="mt-4 text-[14px] text-ink/55">Vorhersage wird geladen …</div>}

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-sm border border-line bg-paper-warm px-3 py-3 text-[14px] text-ink/70">
          <WifiOff size={16} strokeWidth={2} />
          Wetter gerade nicht verfügbar – braucht Internet.
        </div>
      )}

      {relevant && relevant.length > 0 && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {relevant.map((h) => {
            const { Icon, label } = codeInfo(h.code)
            const wet = h.precipProb >= 50
            return (
              <div
                key={h.time}
                className="flex w-[68px] shrink-0 flex-col items-center rounded-sm border border-line bg-paper-warm px-2 py-3"
              >
                <span className="font-display text-[13px] font-semibold tabular-nums text-ink/70">
                  {h.hour} Uhr
                </span>
                <span className="my-1.5 text-ink" title={label}>
                  <Icon size={22} strokeWidth={2} />
                </span>
                <span className="font-display text-[18px] font-bold tabular-nums">{h.temp}°</span>
                <span
                  className={`mt-1 inline-flex items-center gap-0.5 text-[11px] tabular-nums ${
                    wet ? 'text-accent-dark' : 'text-ink/55'
                  }`}
                >
                  <Droplets size={11} strokeWidth={2.2} />
                  {h.precipProb}%
                </span>
                <span className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] tabular-nums text-ink/45">
                  <Wind size={11} strokeWidth={2.2} />
                  {h.wind}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
