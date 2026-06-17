import './RadarSweep.css'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type Blip = { angle: number; radius: number; delay: number }

const BLIPS: Blip[] = [
  { angle: 35, radius: 0.62, delay: 0 },
  { angle: 110, radius: 0.4, delay: 0.6 },
  { angle: 168, radius: 0.78, delay: 1.4 },
  { angle: 232, radius: 0.55, delay: 0.9 },
  { angle: 300, radius: 0.33, delay: 1.9 },
  { angle: 330, radius: 0.7, delay: 2.4 },
]

/** Decorative PPI radar sweep with blips — pure visual, gated by reduced motion. */
export function RadarSweep({ size = 220 }: { size?: number }) {
  const reduced = useReducedMotion()
  const c = size / 2
  return (
    <div className="radar" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <defs>
          <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(87,242,135,0.10)" />
            <stop offset="100%" stopColor="rgba(87,242,135,0)" />
          </radialGradient>
        </defs>
        <circle cx={c} cy={c} r={c - 2} fill="url(#radarGlow)" />
        {[0.33, 0.66, 1].map((r) => (
          <circle
            key={r}
            cx={c}
            cy={c}
            r={(c - 4) * r}
            fill="none"
            stroke="var(--c-line-bright)"
            strokeWidth={1}
          />
        ))}
        <line x1={c} y1={2} x2={c} y2={size - 2} stroke="var(--c-line)" strokeWidth={1} />
        <line x1={2} y1={c} x2={size - 2} y2={c} stroke="var(--c-line)" strokeWidth={1} />
        {BLIPS.map((b, i) => {
          const rad = (b.angle * Math.PI) / 180
          const x = c + Math.cos(rad) * (c - 6) * b.radius
          const y = c + Math.sin(rad) * (c - 6) * b.radius
          return (
            <circle
              key={i}
              className="radar__blip"
              cx={x}
              cy={y}
              r={2.6}
              style={reduced ? undefined : { animationDelay: `${b.delay}s` }}
            />
          )
        })}
      </svg>
      {!reduced && <div className="radar__sweep" />}
    </div>
  )
}
