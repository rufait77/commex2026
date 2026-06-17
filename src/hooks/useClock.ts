import { useEffect, useState } from 'react'

/** Live clock; returns the current Date, ticking every second. */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const pad = (n: number) => String(n).padStart(2, '0')

/** Military Date-Time Group, e.g. "131142 JUN 26" (local time). */
export function toDTG(d: Date): string {
  return `${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(
    d.getSeconds(),
  )} ${MONTHS[d.getMonth()]} ${pad(d.getFullYear() % 100)}`
}
