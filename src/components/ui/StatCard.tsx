import './StatCard.css'
import type { Level } from '../../lib/calc'

type StatCardProps = {
  label: string
  value: string | number
  unit?: string
  level?: Level
  note?: string
}

/** Compact telemetry readout used across the dashboard. */
export function StatCard({ label, value, unit, level = 'good', note }: StatCardProps) {
  return (
    <div className={`stat stat--${level}`}>
      <span className="stat__label">{label}</span>
      <span className="stat__value">
        {value}
        {unit && <span className="stat__unit">{unit}</span>}
      </span>
      {note && <span className="stat__note">{note}</span>}
    </div>
  )
}
