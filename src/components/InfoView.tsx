import { Navigation, Ticket, Car, Compass, Radio, FileImage } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { event } from '../data/event'
import { SectionHeading, ExtLink, naviUrl } from './ui'

const BLOCK_ICON: Record<string, LucideIcon> = {
  tickets: Ticket,
  anfahrt: Car,
  tour: Compass,
  radio: Radio,
  attribution: FileImage,
}

export function InfoView() {
  return (
    <section className="px-5 pt-5">
      <SectionHeading kicker="Service" title="Info" />

      <a href={naviUrl(event.navQuery)} target="_blank" rel="noopener noreferrer" className="navi-btn mb-6 w-full justify-center bg-ink text-paper">
        <Navigation size={16} strokeWidth={2.2} />
        Zum Nürburgring navigieren
      </a>

      <div className="space-y-6">
        {event.info.map((b) => {
          const Icon = BLOCK_ICON[b.id] ?? Compass
          return (
            <div key={b.id}>
              <div className="mb-2 flex items-center gap-2">
                <Icon size={17} strokeWidth={2} className="text-accent" />
                <h3 className="font-display text-[17px] font-semibold">{b.title}</h3>
              </div>
              <ul className="space-y-1.5">
                {b.lines.map((l, i) => (
                  <li key={i} className="text-[14px] leading-snug text-ink/75">
                    {l}
                  </li>
                ))}
              </ul>
              {b.link && (
                <div className="mt-2">
                  <ExtLink href={b.link.url} variant="text">
                    {b.link.label}
                  </ExtLink>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p className="mt-8 border-t border-line pt-4 text-[12px] leading-snug text-ink/45">
        {event.disclaimer}
      </p>
    </section>
  )
}
