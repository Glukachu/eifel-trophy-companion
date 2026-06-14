import { useEffect, useMemo, useRef, useState } from 'react'
import { event } from './data/event'
import { useNow } from './hooks/useNow'
import { useWeather } from './hooks/useWeather'
import { getEventStatus } from './lib/time'
import { HeroHeader } from './components/HeroHeader'
import { StatusBanner } from './components/StatusBanner'
import { TabBar } from './components/TabBar'
import type { TabKey } from './components/TabBar'
import { MapView } from './components/MapView'
import { ScheduleView } from './components/ScheduleView'
import { EntriesView } from './components/EntriesView'
import { LiveView } from './components/LiveView'
import { InfoView } from './components/InfoView'

export default function App() {
  const now = useNow(1000)
  const weather = useWeather(event.dateISO)
  const status = useMemo(() => getEventStatus(now, event), [now])

  const [tab, setTab] = useState<TabKey>('karte')
  const mainRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    mainRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [tab])

  const repHour = status.phase === 'live' || status.phase === 'gap' ? now.getHours() : 12
  const weatherHour =
    weather.hours?.find((h) => Number(h.hour) === repHour) ??
    weather.hours?.find((h) => Number(h.hour) === 12) ??
    null

  return (
    <div className="mx-auto min-h-screen max-w-app bg-paper pb-24">
      <HeroHeader />
      <StatusBanner status={status} now={now} weatherHour={weatherHour} />
      <main ref={mainRef} className="scroll-mt-[60px]">
        {tab === 'karte' && <MapView />}
        {tab === 'zeitplan' && <ScheduleView status={status} weather={weather} />}
        {tab === 'starterfeld' && <EntriesView now={now} />}
        {tab === 'live' && <LiveView />}
        {tab === 'info' && <InfoView />}
      </main>
      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
