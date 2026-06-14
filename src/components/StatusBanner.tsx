import { CloudRain } from 'lucide-react'
import type { EventStatus } from '../lib/time'
import { formatCountdown, formatRemaining } from '../lib/time'
import type { WeatherHour } from '../hooks/useWeather'

interface Props {
  status: EventStatus
  now: Date
  weatherHour: WeatherHour | null
}

function headline(status: EventStatus): { kicker: string; main: string; live: boolean } {
  switch (status.phase) {
    case 'before':
      return { kicker: 'Renntag', main: status.next ? `${status.next.title} startet` : 'Vorschau', live: false }
    case 'live':
      return { kicker: 'Jetzt live', main: status.current?.title ?? 'Session läuft', live: true }
    case 'gap':
      return { kicker: 'Gleich', main: status.next ? status.next.title : 'Nächste Session', live: false }
    case 'after':
      return { kicker: 'Beendet', main: 'Rennen beendet', live: false }
    default:
      return { kicker: 'Renntag', main: 'Eifel Trophy', live: false }
  }
}

export function StatusBanner({ status, now, weatherHour }: Props) {
  const h = headline(status)
  const ms = status.targetDate ? status.targetDate.getTime() - now.getTime() : 0

  let timing: string | null = null
  if (status.phase === 'live') timing = `Restzeit ${formatRemaining(ms)}`
  else if (status.phase === 'before' || status.phase === 'gap') timing = `in ${formatCountdown(ms)}`

  return (
    <div className="sticky top-0 z-20 border-b border-paper/10 bg-ink text-paper">
      <div className="wrap flex items-center justify-between gap-3 px-5 py-2.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            {h.live && <span className="live-dot h-2 w-2 rounded-full bg-accent" />}
            <span className="kicker text-paper/55">{h.kicker}</span>
          </div>
          <div className="truncate font-display text-[19px] font-semibold leading-tight">{h.main}</div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {weatherHour && (
            <div className="flex items-center gap-1.5 text-paper/80">
              <CloudRain size={15} strokeWidth={2} />
              <span className="text-[13px] tabular-nums">
                {weatherHour.temp}° · {weatherHour.precipProb}%
              </span>
            </div>
          )}
          {timing && (
            <div className="rounded-sm bg-paper/12 px-2.5 py-1 text-right">
              <span className="font-display text-[15px] font-semibold tabular-nums text-paper">{timing}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
