import { CalendarClock, CheckCircle2, FileText } from 'lucide-react'
import { event } from '../data/event'
import { atEventTime } from '../lib/time'
import { SectionHeading, ExtLink } from './ui'

export function EntriesView({ now }: { now: Date }) {
  const e = event.entries
  const available = now >= atEventTime(e.availableFromISO, '00:00')

  return (
    <section className="px-5 pt-5">
      <SectionHeading kicker="Cars to watch" title="Starterfeld" />

      {available ? (
        <div className="flex items-start gap-3 rounded-sm border border-line bg-paper-warm p-4">
          <CheckCircle2 size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <p className="font-display text-[16px] font-semibold">Teilnehmerliste ist online</p>
            <p className="mt-1 text-[13px] leading-snug text-ink/65">
              Die offizielle Liste findest du auf der Event-Seite.
            </p>
            <div className="mt-2">
              <ExtLink href={event.links.eventPage} variant="solid">
                Teilnehmerliste öffnen
              </ExtLink>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-sm border border-line bg-paper-warm p-4">
          <CalendarClock size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-ink/60" />
          <div>
            <p className="font-display text-[16px] font-semibold">
              Kommt ab {e.availableFromLabel}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-ink/65">{e.note}</p>
            <div className="mt-2">
              <ExtLink href={event.links.eventPage} variant="outline">
                Event-Seite öffnen
              </ExtLink>
            </div>
          </div>
        </div>
      )}

      <div className="mt-7">
        <h3 className="kicker text-ink/55">Die Klassen kurz erklärt</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/75">{e.classExplainer}</p>

        <ul className="mt-4 divide-y divide-line border-y border-line">
          {e.classes.map((c) => (
            <li key={c.code} className="flex items-baseline gap-3 py-2.5">
              <span className="w-[92px] shrink-0 font-display text-[15px] font-bold tabular-nums text-accent-dark">
                {c.code}
              </span>
              <span className="text-[14px] leading-snug text-ink/80">{c.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <ExtLink href={e.docsLink.url} variant="text">
            <FileText size={15} strokeWidth={2} />
            {e.docsLink.label}
          </ExtLink>
        </div>
      </div>
    </section>
  )
}
