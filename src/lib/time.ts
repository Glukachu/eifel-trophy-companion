import type { EventData, ScheduleItem } from '../types'

export type Phase = 'before' | 'live' | 'gap' | 'after'

export interface EventStatus {
  phase: Phase
  current: ScheduleItem | null
  next: ScheduleItem | null
  /** Zieldatum für den Countdown (Start des nächsten bzw. Ende des laufenden). */
  targetDate: Date | null
}

/** Baut ein Date aus Event-Datum (lokal) + 'HH:MM'. */
export function atEventTime(dateISO: string, hhmm: string): Date {
  return new Date(`${dateISO}T${hhmm}:00`)
}

export function getEventStatus(now: Date, event: EventData): EventStatus {
  const items = event.schedule.map((i) => ({
    item: i,
    start: atEventTime(event.dateISO, i.start),
    end: atEventTime(event.dateISO, i.end),
  }))
  if (items.length === 0) return { phase: 'after', current: null, next: null, targetDate: null }

  const firstStart = items.reduce((a, b) => (b.start < a ? b.start : a), items[0].start)
  const lastEnd = items.reduce((a, b) => (b.end > a ? b.end : a), items[0].end)

  if (now < firstStart) {
    const nextItem = items.find((x) => x.start.getTime() === firstStart.getTime())!
    return { phase: 'before', current: null, next: nextItem.item, targetDate: firstStart }
  }
  if (now >= lastEnd) {
    return { phase: 'after', current: null, next: null, targetDate: null }
  }

  const active = items
    .filter((x) => now >= x.start && now < x.end)
    .sort((a, b) => b.start.getTime() - a.start.getTime())
  const upcoming = items
    .filter((x) => x.start > now)
    .sort((a, b) => a.start.getTime() - b.start.getTime())
  const nextItem = upcoming[0]?.item ?? null

  if (active.length > 0) {
    const cur = active[0]
    return { phase: 'live', current: cur.item, next: nextItem, targetDate: cur.end }
  }
  return { phase: 'gap', current: null, next: nextItem, targetDate: upcoming[0]?.start ?? null }
}

export interface DurationParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
}

export function durationParts(ms: number): DurationParts {
  const clamped = Math.max(0, ms)
  const totalSec = Math.floor(clamped / 1000)
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    totalMs: clamped,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Kompakter Countdown, kontextabhängig: Tage, Std:Min oder Std:Min:Sek. */
export function formatCountdown(ms: number): string {
  const d = durationParts(ms)
  if (d.days >= 1) return `${d.days} ${d.days === 1 ? 'Tag' : 'Tage'} ${d.hours} Std`
  if (d.hours >= 1) return `${d.hours}:${pad(d.minutes)} Std`
  return `${d.minutes}:${pad(d.seconds)} Min`
}

/** Restzeit für laufende Session, z. B. „2:48". */
export function formatRemaining(ms: number): string {
  const d = durationParts(ms)
  if (d.hours >= 1) return `${d.hours}:${pad(d.minutes)}`
  return `${pad(d.minutes)}:${pad(d.seconds)}`
}
