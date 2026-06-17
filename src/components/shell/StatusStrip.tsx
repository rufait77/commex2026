import './StatusStrip.css'
import { useClock, toDTG } from '../../hooks/useClock'

export type StatusReadout = {
  linksUp: number
  linksTotal: number
  manpowerPct: number
  readiness: number
}

/** Bottom telemetry strip with live operational counts. */
export function StatusStrip({ linksUp, linksTotal, manpowerPct, readiness }: StatusReadout) {
  const now = useClock()
  const allUp = linksUp === linksTotal
  return (
    <footer className="status">
      <span className={`status__lamp ${allUp ? 'is-up' : 'is-warn'}`} aria-hidden />
      <span className="status__item">
        NET <b>{allUp ? 'NOMINAL' : 'DEGRADED'}</b>
      </span>
      <span className="status__sep" />
      <span className="status__item">
        LINKS <b>{linksUp}/{linksTotal}</b>
      </span>
      <span className="status__sep" />
      <span className="status__item">
        PARTICIPATION <b>{manpowerPct}%</b>
      </span>
      <span className="status__sep" />
      <span className="status__item">
        EQPT READINESS <b>{readiness}%</b>
      </span>
      <span className="status__spacer" />
      <span className="status__item status__item--mute">EX NOBO SHONGJOG</span>
      <span className="status__sep" />
      <span className="status__item">{toDTG(now)}</span>
    </footer>
  )
}
