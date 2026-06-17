import { useState } from 'react'
import './Equipment.css'
import { Panel } from '../ui/Panel'
import { EditableCell } from '../ui/EditableCell'
import type { EquipCategory, EquipGroup } from '../../data/equipment'
import { equipReadiness, levelFor } from '../../lib/calc'

type EquipField = 'auth' | 'held' | 'qty'

type EquipmentProps = {
  groups: EquipGroup[]
  onChange: (groupId: EquipCategory, itemId: string, field: EquipField, value: number) => void
}

export function Equipment({ groups, onChange }: EquipmentProps) {
  const [tab, setTab] = useState<EquipCategory>(groups[0]?.id ?? 'main')
  const group = groups.find((g) => g.id === tab) ?? groups[0]

  return (
    <div className="eq">
      <div className="eq__tabs" role="tablist">
        {groups.map((g) => {
          const isAuth = g.mode === 'authheld'
          const r = equipReadiness(g)
          return (
            <button
              key={g.id}
              role="tab"
              aria-selected={tab === g.id}
              className={`eq__tab ${tab === g.id ? 'is-active' : ''}`}
              onClick={() => setTab(g.id)}
            >
              <span className="eq__tab-label">{g.label}</span>
              <span className={`eq__tab-stat ${isAuth ? `is-${levelFor(r)}` : ''}`}>
                {isAuth ? `${r}%` : `${r} U`}
              </span>
            </button>
          )
        })}
      </div>

      <Panel
        kicker="Equipment State"
        title={group.label}
        right={
          group.mode === 'authheld' ? (
            <span className={`eq__readiness is-${levelFor(equipReadiness(group))}`}>
              {equipReadiness(group)}% READY
            </span>
          ) : (
            <span className="eq__readiness">{equipReadiness(group)} UNITS</span>
          )
        }
      >
        <div className="eq__table-wrap">
          <table className="eq__table">
            <thead>
              <tr>
                <th className="eq__th-ser">Ser</th>
                <th className="eq__th-name">Equipment</th>
                {group.mode === 'authheld' ? (
                  <>
                    <th>Auth</th>
                    <th>Held</th>
                    <th>Readiness</th>
                  </>
                ) : (
                  <th>Qty</th>
                )}
              </tr>
            </thead>
            <tbody>
              {group.items.map((item, i) => {
                const pct =
                  item.auth && item.auth > 0
                    ? Math.round(((item.held ?? 0) / item.auth) * 100)
                    : 0
                return (
                  <tr key={item.id}>
                    <td className="eq__ser">{i + 1}.</td>
                    <td className="eq__name">{item.name}</td>
                    {group.mode === 'authheld' ? (
                      <>
                        <td className="eq__num">
                          <EditableCell
                            value={item.auth ?? 0}
                            ariaLabel={`${item.name} Auth`}
                            onCommit={(v) => onChange(group.id, item.id, 'auth', v)}
                          />
                        </td>
                        <td className="eq__num">
                          <EditableCell
                            value={item.held ?? 0}
                            ariaLabel={`${item.name} Held`}
                            onCommit={(v) => onChange(group.id, item.id, 'held', v)}
                          />
                        </td>
                        <td className="eq__readycell">
                          <span className="eq__bar">
                            <span
                              className={`eq__bar-fill is-${levelFor(pct)}`}
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </span>
                          <span className={`eq__pct is-${levelFor(pct)}`}>{pct}%</span>
                        </td>
                      </>
                    ) : (
                      <td className="eq__num">
                        <EditableCell
                          value={item.qty ?? 0}
                          ariaLabel={`${item.name} Qty`}
                          onCommit={(v) => onChange(group.id, item.id, 'qty', v)}
                        />
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
