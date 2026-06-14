import { Map, CalendarClock, Car, Radio, Info } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type TabKey = 'karte' | 'zeitplan' | 'starterfeld' | 'live' | 'info'

const TABS: { key: TabKey; label: string; Icon: LucideIcon }[] = [
  { key: 'karte', label: 'Karte', Icon: Map },
  { key: 'zeitplan', label: 'Zeitplan', Icon: CalendarClock },
  { key: 'starterfeld', label: 'Starter', Icon: Car },
  { key: 'live', label: 'Live', Icon: Radio },
  { key: 'info', label: 'Info', Icon: Info },
]

interface Props {
  active: TabKey
  onChange: (key: TabKey) => void
}

export function TabBar({ active, onChange }: Props) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-app border-t border-line bg-paper/95 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Hauptnavigation"
    >
      <ul className="flex">
        {TABS.map(({ key, label, Icon }) => {
          const isActive = key === active
          return (
            <li key={key} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(key)}
                aria-current={isActive ? 'page' : undefined}
                className="flex w-full flex-col items-center gap-1 px-1 pt-2 pb-1.5"
                style={{ minHeight: 56 }}
              >
                <span className={isActive ? 'text-accent' : 'text-ink/45'}>
                  <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
                </span>
                <span
                  className={`font-display text-[11px] font-semibold uppercase tracking-wide ${
                    isActive ? 'text-ink' : 'text-ink/45'
                  }`}
                >
                  {label}
                </span>
                <span className={`h-0.5 w-6 rounded-full ${isActive ? 'bg-accent' : 'bg-transparent'}`} />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
