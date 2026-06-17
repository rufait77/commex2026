import './Manpower.css'
import { Panel } from '../ui/Panel'
import { EditableCell } from '../ui/EditableCell'
import { MANPOWER_FIELDS, type ManpowerField, type TradeRow } from '../../data/manpower'
import { commPct, levelFor, manpowerTotals } from '../../lib/calc'

type ManpowerProps = {
  rows: TradeRow[]
  onChange: (id: string, field: ManpowerField, value: number) => void
}

export function Manpower({ rows, onChange }: ManpowerProps) {
  const totals = manpowerTotals(rows)

  return (
    <div className="mp">
      <Panel
        kicker="Participation State"
        title="Man Power State"
        right={<span className="mp__note">Editable · auto-computed %</span>}
      >
        <div className="mp__table-wrap">
          <table className="mp__table">
            <thead>
              <tr>
                <th className="mp__th-trade">Trade</th>
                {MANPOWER_FIELDS.map((f) => (
                  <th key={f.key}>{f.label}</th>
                ))}
                <th>% (Held)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const pct = commPct(r)
                return (
                  <tr key={r.id}>
                    <td className="mp__trade">{r.trade}</td>
                    {MANPOWER_FIELDS.map((f) => (
                      <td key={f.key} className="mp__num">
                        <EditableCell
                          value={r[f.key]}
                          ariaLabel={`${r.trade} ${f.label}`}
                          onCommit={(v) => onChange(r.id, f.key, v)}
                        />
                      </td>
                    ))}
                    <td className="mp__pct">
                      <span className="mp__bar">
                        <span
                          className={`mp__bar-fill is-${levelFor(pct)}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </span>
                      <span className={`mp__pct-val is-${levelFor(pct)}`}>{pct}%</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr>
                <td className="mp__trade">Total</td>
                <td className="mp__num mp__total">{totals.auth}</td>
                <td className="mp__num mp__total">{totals.held}</td>
                <td className="mp__num mp__total">{totals.present}</td>
                <td className="mp__num mp__total">{totals.comm}</td>
                <td className="mp__pct">
                  <span className={`mp__pct-val is-${levelFor(totals.pct)}`}>{totals.pct}%</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>

      <div className="mp__cards">
        {rows.map((r) => {
          const pct = commPct(r)
          return (
            <div key={r.id} className={`mp__card is-${levelFor(pct)}`}>
              <span className="mp__card-trade">{r.trade}</span>
              <span className="mp__card-pct">{pct}%</span>
              <span className="mp__card-detail">
                {r.comm} of {r.held} held attended Comm Ex
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
