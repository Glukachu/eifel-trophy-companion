import { Timer, DoorOpen, LayoutGrid, Footprints, Flag } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { event } from '../data/event'
import type { SessionKind } from '../types'
import type { EventStatus } from '../lib/time'
import { SectionHeading } from './ui'
import { WeatherPanel } from './WeatherPanel'
import type { WeatherHour } from '../hooks/useWeather'

const KIND: Record<SessionKind, LucideIcon> = {
  quali: Timer,
  pit: DoorOpen,
  'grid-setup': LayoutGrid,
  gridwalk: Footprints,
  race: Flag,
}

interface Props {
  status: EventStatus
  weather: { hours: WeatherHour[] | null; loading: boolean; error: boolean }
}

export function ScheduleView({ status, weather }: Props) {
  return (
    <section className="px-5 pt-5">
      <SectionHeading kicker="Renntag" title="Zeitplan" />

      <ol className="relative">
        {event.schedule.map((s) => {
          const Icon = KIND[s.kind]
          const isLive = status.current?.id === s.id
          const isNext = !isLive && status.next?.id === s.id
          return (
            <li
              key={s.id}
              className={`relative flex gap-4 border-l-2 pl-4 ${
                isLive ? 'border-accent' : 'border-line'
              } pb-6 last:pb-0`}
            >
              <span
                className={`absolute -left-[9px] top-1 grid h-4 w-4 place-items-center rounded-full ${
                  isLive ? 'bg-accent' : 'bg-paper-deep'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-paper' : 'bg-ink/40'}`} />
              </span>

              <div className="w-[58px] shrink-0 pt-0.5">
                <div className="font-display text-[19px] font-bold leading-none tabular-nums">{s.start}</div>
                <div className="mt-0.5 text-[12px] tabular-nums text-ink/45">bis {s.end}</div>
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-center gap-2">
                  <Icon size={17} strokeWidth={2} className={isLive ? 'text-accent' : 'text-ink/60'} />
                  <h3 className="font-display text-[18px] font-semibold leading-tight">{s.title}</h3>
                  {isLive && (
                    <span className="kicker rounded-sm bg-accent px-1.5 py-0.5 text-paper">live</span>
                  )}
                  {isNext && (
                    <span className="kicker rounded-sm border border-ink/25 px-1.5 py-0.5 text-ink/60">
                      als Nächstes
                    </span>
                  )}
                </div>
                {s.note && <p className="mt-1 text-[13px] leading-snug text-ink/65">{s.note}</p>}
                {s.tag && (
                  <span className="mt-1.5 inline-block kicker text-ink/40">{s.tag}</span>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <WeatherPanel hours={weather.hours} loading={weather.loading} error={weather.error} />
    </section>
  )
}
