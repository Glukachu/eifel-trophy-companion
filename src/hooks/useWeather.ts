import { useEffect, useState } from 'react'

export interface WeatherHour {
  time: string // ISO
  hour: string // 'HH'
  temp: number
  precipProb: number
  wind: number
  code: number
}

interface WeatherState {
  hours: WeatherHour[] | null
  loading: boolean
  error: boolean
}

const NUERBURG = { lat: 50.33, lon: 6.94 }

export function useWeather(dateISO: string): WeatherState {
  const [state, setState] = useState<WeatherState>({ hours: null, loading: true, error: false })

  useEffect(() => {
    let active = true
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${NUERBURG.lat}&longitude=${NUERBURG.lon}` +
      `&hourly=temperature_2m,precipitation_probability,wind_speed_10m,weather_code` +
      `&timezone=Europe%2FBerlin&start_date=${dateISO}&end_date=${dateISO}`

    setState({ hours: null, loading: true, error: false })

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error('weather request failed')
        return r.json()
      })
      .then((json) => {
        if (!active) return
        const h = json.hourly
        const hours: WeatherHour[] = (h.time as string[]).map((t, i) => ({
          time: t,
          hour: t.slice(11, 13),
          temp: Math.round(h.temperature_2m[i]),
          precipProb: Math.round(h.precipitation_probability?.[i] ?? 0),
          wind: Math.round(h.wind_speed_10m[i]),
          code: h.weather_code[i],
        }))
        setState({ hours, loading: false, error: false })
      })
      .catch(() => {
        if (active) setState({ hours: null, loading: false, error: true })
      })

    return () => {
      active = false
    }
  }, [dateISO])

  return state
}
