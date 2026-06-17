import { useMemo, useState } from 'react'
import './Complan.css'
import { Panel } from '../ui/Panel'
import { BangladeshMap } from '../map/BangladeshMap'
import {
  AXIS_DETAILS,
  LAYERS,
  LINKS,
  LINK_TYPE_META,
  NODES,
  NTTN_TERMINALS,
  type LayerId,
  type LinkType,
} from '../../data/complan'
import { linkKey, type LinkStatus } from '../../lib/state'

type ComplanProps = {
  linkStatus: Record<string, LinkStatus>
  onSetLinkStatus: (key: string, status: LinkStatus) => void
  animate: boolean
}

const STATUSES: LinkStatus[] = ['up', 'degraded', 'down']
const STATUS_LABEL: Record<LinkStatus, string> = { up: 'UP', degraded: 'DEGR', down: 'DOWN' }

export function Complan({ linkStatus, onSetLinkStatus, animate }: ComplanProps) {
  const [active, setActive] = useState<Set<LayerId>>(
    () => new Set(LAYERS.filter((l) => l.defaultOn).map((l) => l.id)),
  )
  const [selectedNode, setSelectedNode] = useState<string | null>(null)

  function toggleLayer(id: LayerId) {
    setActive((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const selectedLinks = useMemo(
    () => (selectedNode ? LINKS.filter((l) => l.from === selectedNode || l.to === selectedNode) : []),
    [selectedNode],
  )
  const selected = NODES.find((n) => n.id === selectedNode)

  return (
    <div className="complan">
      <Panel
        className="complan__map-panel"
        kicker="Communication Plan"
        title="Operational Picture"
        right={<span className="complan__terminals">{NTTN_TERMINALS} TERMINALS</span>}
      >
        <BangladeshMap
          activeLayers={active}
          linkStatus={linkStatus}
          selectedNode={selectedNode}
          onSelectNode={setSelectedNode}
          animate={animate}
        />
      </Panel>

      <div className="complan__side">
        <Panel kicker="Layers" title="Net Control">
          <div className="layers">
            {LAYERS.map((l) => (
              <button
                key={l.id}
                className={`layers__btn ${active.has(l.id) ? 'is-on' : ''}`}
                onClick={() => toggleLayer(l.id)}
                aria-pressed={active.has(l.id)}
              >
                <span className="layers__swatch" style={{ background: l.color }} />
                {l.label}
              </button>
            ))}
          </div>
          <div className="legend">
            <span className="kicker">Link Types</span>
            <div className="legend__row">
              {(Object.keys(LINK_TYPE_META) as LinkType[]).map((t) => (
                <span key={t} className="legend__item">
                  <span className="legend__line" style={{ background: LINK_TYPE_META[t].color }} />
                  {LINK_TYPE_META[t].label}
                </span>
              ))}
            </div>
          </div>
        </Panel>

        {selected ? (
          <Panel kicker="Selected Node" title={selected.label}>
            <p className="complan__node-sub">{selected.sub}</p>
            <ul className="linklist">
              {selectedLinks.map((l) => {
                const other = l.from === selected.id ? l.to : l.from
                const otherNode = NODES.find((n) => n.id === other)
                const key = linkKey(l.from, l.to, l.type)
                const status = linkStatus[key] ?? 'up'
                return (
                  <li key={key} className="linklist__row">
                    <span
                      className="linklist__type"
                      style={{ color: LINK_TYPE_META[l.type].color }}
                    >
                      {LINK_TYPE_META[l.type].label}
                    </span>
                    <span className="linklist__to">→ {otherNode?.label ?? other}</span>
                    <span className="seg">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          className={`seg__btn seg__btn--${s} ${status === s ? 'is-on' : ''}`}
                          onClick={() => onSetLinkStatus(key, s)}
                        >
                          {STATUS_LABEL[s]}
                        </button>
                      ))}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="complan__hint">Set link status to simulate degradation / outage.</p>
          </Panel>
        ) : (
          <Panel kicker="RR Long Links" title="Axis Routing">
            <div className="axes">
              {AXIS_DETAILS.map((ax) => (
                <div key={ax.id} className="axis">
                  <div className="axis__head" style={{ borderColor: ax.color }}>
                    <span className="axis__dot" style={{ background: ax.color }} />
                    <span className="axis__name">{ax.name}</span>
                    <span className="axis__div">{ax.divisions}</span>
                  </div>
                  <ol className="axis__chain">
                    {ax.chain.map((step, i) => (
                      <li key={i} className="axis__step">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <p className="complan__hint">Select a node on the map to inspect its links.</p>
          </Panel>
        )}
      </div>
    </div>
  )
}
