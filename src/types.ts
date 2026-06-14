export type PoiCategory = 'spot' | 'parken' | 'essen' | 'service'

export interface Poi {
  id: string
  name: string
  category: PoiCategory
  blurb: string
  /** Ungefähre Position – NUR für die visuelle Karte, nicht navigationsgenau. */
  approx: [number, number]
  /** Suchbegriff für den Google-Maps-Deeplink (Navigation per Name). */
  navQuery: string
}

export type SessionKind = 'quali' | 'pit' | 'grid-setup' | 'gridwalk' | 'race'

export interface ScheduleItem {
  id: string
  start: string // 'HH:MM' lokale Eventzeit
  end: string // 'HH:MM'
  title: string
  kind: SessionKind
  note?: string
  /** Braucht Internet bzw. Anwesenheit – nur Hinweis. */
  tag?: string
}

export interface LiveAction {
  id: string
  label: string
  desc: string
  url: string
}

export interface InfoBlock {
  id: string
  title: string
  lines: string[]
  link?: { label: string; url: string }
}

export interface CarClass {
  code: string
  label: string
}

export interface EventData {
  name: string
  series: string
  roundLabel: string
  premiere: boolean
  premiereNote: string
  format: string
  circuit: string
  carsApprox: number
  classesApprox: number
  dateISO: string // 'YYYY-MM-DD' (lokale Eventzeit)
  dateLabel: string
  navAddress: string
  navQuery: string
  tickets: { lines: string[] }
  links: {
    liveTiming: string
    eventPage: string
    livestream: string
    webcamGp: string
    tour360: string
    parking: string
  }
  schedule: ScheduleItem[]
  pois: Poi[]
  liveActions: LiveAction[]
  entries: {
    availableFromISO: string
    availableFromLabel: string
    note: string
    classExplainer: string
    classes: CarClass[]
    docsLink: { label: string; url: string }
  }
  info: InfoBlock[]
  heroImage: { src: string; alt: string; attribution: string }
  disclaimer: string
}
