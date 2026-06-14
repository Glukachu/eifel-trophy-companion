import { useEffect, useState } from 'react'

/** Aktuelle Uhrzeit, tickt im angegebenen Intervall (Standard 1 s). */
export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}
