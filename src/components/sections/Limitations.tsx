import './Limitations.css'
import { LIMITATIONS, type Severity } from '../../data/limitations'

const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'CRITICAL',
  warning: 'WARNING',
  caution: 'CAUTION',
}

const SEVERITY_GLYPH: Record<Severity, string> = {
  critical: '⬢',
  warning: '▲',
  caution: '◆',
}

export function Limitations() {
  return (
    <div className="lim">
      <header className="lim__head">
        <span className="kicker">Risk Register</span>
        <h2 className="lim__title">Limitations &amp; Challenges</h2>
        <p className="lim__sub">
          Constraints affecting the realistic depiction and conduct of Exercise NOBO SHONGJOG.
        </p>
      </header>

      <div className="lim__grid">
        {LIMITATIONS.map((l) => (
          <article key={l.id} className={`lim__card lim__card--${l.severity}`}>
            <div className="lim__card-top">
              <span className="lim__glyph" aria-hidden>
                {SEVERITY_GLYPH[l.severity]}
              </span>
              <span className="lim__sev">{SEVERITY_LABEL[l.severity]}</span>
              <span className="lim__index">{l.index}</span>
            </div>
            <h3 className="lim__card-title">{l.title}</h3>
            <p className="lim__card-detail">{l.detail}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
