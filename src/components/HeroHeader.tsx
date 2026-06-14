import { MapPin } from 'lucide-react'
import { event } from '../data/event'

export function HeroHeader() {
  return (
    <header className="relative h-[58vh] min-h-[360px] w-full overflow-hidden bg-ink">
      <img
        src={event.heroImage.src}
        alt={event.heroImage.alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(15,14,9,0.92) 0%, rgba(15,14,9,0.55) 34%, rgba(15,14,9,0.08) 64%, rgba(15,14,9,0.28) 100%)',
        }}
      />
      <div className="wrap absolute inset-x-0 bottom-0 px-5 pb-7">
        <div className="flex items-center gap-2.5">
          <span className="kicker text-paper/85">{event.series.replace('Nürburgring Langstrecken-Serie (NLS)', 'NLS')} · {event.roundLabel}</span>
          {event.premiere && (
            <span className="kicker bg-accent px-2 py-1 text-paper">1. Auflage</span>
          )}
        </div>
        <h1 className="mt-3 text-[44px] font-extrabold leading-[0.95] text-paper">
          {event.name}
        </h1>
        <p className="mt-2 max-w-[19rem] font-display text-[17px] font-medium leading-snug text-paper/85">
          {event.format}
        </p>
        <div className="mt-4 flex items-center gap-2 text-paper/80">
          <MapPin size={16} strokeWidth={2} />
          <span className="text-[14px]">{event.dateLabel} · {event.circuit}</span>
        </div>
      </div>
    </header>
  )
}
