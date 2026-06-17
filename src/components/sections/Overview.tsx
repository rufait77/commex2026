import './Overview.css'
import { Panel } from '../ui/Panel'
import { StatCard } from '../ui/StatCard'
import { Gauge } from '../ui/Gauge'
import { RadarSweep } from '../ui/RadarSweep'
import { EXERCISE, SCOPE } from '../../data/exercise'
import { AXIS_DETAILS, NTTN_TERMINALS } from '../../data/complan'
import { levelFor } from '../../lib/calc'
import type { SectionId } from '../shell/sections'

type OverviewProps = {
  manpowerPct: number
  readiness: number
  linksUp: number
  linksTotal: number
  onNavigate: (id: SectionId) => void
}

export function Overview({
  manpowerPct,
  readiness,
  linksUp,
  linksTotal,
  onNavigate,
}: OverviewProps) {
  return (
    <div className="ov">
      <section className="ov__hero">
        <div className="ov__hero-text">
          <span className="kicker">Communication Exercise · {EXERCISE.dtgWindow}</span>
          <h2 className="ov__title">
            EX NOBO <span className="ov__title-accent">SHONGJOG</span>
          </h2>
          <p className="ov__sub">
            {EXERCISE.unit} ({EXERCISE.role}) — establishing and depicting the battalion
            communication network across {AXIS_DETAILS.length} Radio Relay long-link axes, hybrid
            terminals, and the NTTN optical-fiber backbone.
          </p>
        </div>
        <div className="ov__hero-radar" aria-hidden>
          <RadarSweep size={188} />
        </div>
      </section>

      <div className="ov__stats">
        <StatCard label="RR Long Links" value={AXIS_DETAILS.length} note="Axis 1 · 2 · 3" />
        <StatCard label="NTTN Terminals" value={NTTN_TERMINALS} note="Optical fiber backbone" />
        <StatCard
          label="Links Active"
          value={`${linksUp}/${linksTotal}`}
          level={linksUp === linksTotal ? 'good' : 'fair'}
          note="Net control"
        />
        <StatCard
          label="Participation"
          value={manpowerPct}
          unit="%"
          level={levelFor(manpowerPct)}
          note="Attended Comm Ex"
        />
      </div>

      <Panel className="ov__readiness" kicker="Status" title="Equipment Readiness">
        <div className="ov__readiness-body">
          <Gauge value={readiness} label="Main Eqpt Held" />
          <ul className="ov__readiness-notes">
            <li>Readiness = total Held ÷ Auth across main equipment.</li>
            <li>Edit figures in the Equipment section — this updates live.</li>
          </ul>
        </div>
      </Panel>

      <div className="ov__scope">
        {SCOPE.map((s) => (
          <button
            type="button"
            key={s.id}
            className="scope"
            onClick={() => onNavigate(s.id as SectionId)}
          >
            <span className="scope__index">{s.index}</span>
            <span className="scope__title">{s.title}</span>
            <span className="scope__blurb">{s.blurb}</span>
            <span className="scope__go" aria-hidden>
              OPEN →
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
