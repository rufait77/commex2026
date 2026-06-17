import './Gauge.css'
import { levelFor } from '../../lib/calc'

type GaugeProps = {
  value: number // 0..100
  label: string
  size?: number
}

const LEVEL_COLOR = {
  good: 'var(--c-phos)',
  fair: 'var(--c-amber)',
  low: 'var(--c-alert)',
} as const

/** Circular readiness gauge (0–100%). */
export function Gauge({ value, label, size = 150 }: GaugeProps) {
  const pct = Math.max(0, Math.min(100, value))
  const r = size / 2 - 10
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - pct / 100)
  const color = LEVEL_COLOR[levelFor(pct)]
  const c = size / 2

  return (
    <div className="gauge" style={{ width: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--c-line)" strokeWidth={8} />
        <circle
          className="gauge__arc"
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${c} ${c})`}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <text x="50%" y="48%" className="gauge__value" style={{ fill: color }}>
          {pct}
        </text>
        <text x="50%" y="64%" className="gauge__pct">
          %
        </text>
      </svg>
      <span className="gauge__label">{label}</span>
    </div>
  )
}
