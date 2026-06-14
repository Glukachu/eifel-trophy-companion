import { Timer, MonitorPlay, Camera, Wifi, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { event } from '../data/event'
import { SectionHeading } from './ui'

const ICON: Record<string, LucideIcon> = {
  timing: Timer,
  stream: MonitorPlay,
  webcam: Camera,
}

export function LiveView() {
  return (
    <section className="px-5 pt-5">
      <SectionHeading kicker="Verfolgen" title="Live" />

      <div className="mb-4 flex items-center gap-2 text-[13px] text-ink/60">
        <Wifi size={15} strokeWidth={2} />
        Diese Aktionen brauchen Internet.
      </div>

      <div className="space-y-3">
        {event.liveActions.map((a) => {
          const Icon = ICON[a.id] ?? MonitorPlay
          return (
            <a
              key={a.id}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-sm border border-ink/15 bg-paper-warm p-4 transition-colors active:scale-[0.99] active:bg-paper-deep"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-ink text-paper">
                <Icon size={22} strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-display text-[17px] font-semibold leading-tight">{a.label}</div>
                <p className="mt-0.5 text-[13px] leading-snug text-ink/65">{a.desc}</p>
              </div>
              <ArrowUpRight size={20} strokeWidth={2.2} className="shrink-0 text-ink/40" />
            </a>
          )
        })}
      </div>
    </section>
  )
}
