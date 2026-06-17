import { useMemo } from 'react'
import './BangladeshMap.css'
import { BANGLADESH_OUTLINE } from '../../data/bangladesh.geo'
import { project, ringToPath, VIEW } from './projection'
import {
  LINKS,
  NODES,
  LINK_TYPE_META,
  type GeoLink,
  type GeoNode,
  type LayerId,
} from '../../data/complan'
import { linkKey, type LinkStatus } from '../../lib/state'

type BangladeshMapProps = {
  activeLayers: Set<LayerId>
  linkStatus: Record<string, LinkStatus>
  selectedNode: string | null
  onSelectNode: (id: string | null) => void
  animate: boolean
}

const STATUS_OPACITY: Record<LinkStatus, number> = { up: 0.95, degraded: 0.6, down: 0.22 }
const STATUS_DASH: Record<LinkStatus, string | undefined> = {
  up: undefined,
  degraded: '6 5',
  down: '2 6',
}

function visibleLinks(active: Set<LayerId>): GeoLink[] {
  return LINKS.filter((l) => l.layers.some((id) => active.has(id)))
}

function nodeById(id: string): GeoNode | undefined {
  return NODES.find((n) => n.id === id)
}

export function BangladeshMap({
  activeLayers,
  linkStatus,
  selectedNode,
  onSelectNode,
  animate,
}: BangladeshMapProps) {
  const outlinePath = useMemo(() => ringToPath(BANGLADESH_OUTLINE), [])
  const links = useMemo(() => visibleLinks(activeLayers), [activeLayers])

  // Only show nodes that participate in a visible link (plus AHQ + SAT hubs).
  const activeNodeIds = useMemo(() => {
    const ids = new Set<string>(['ahq'])
    for (const l of links) {
      ids.add(l.from)
      ids.add(l.to)
    }
    return ids
  }, [links])

  return (
    <div className="map">
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="map__svg"
        role="img"
        aria-label="Bangladesh communication plan map"
        onClick={() => onSelectNode(null)}
      >
        <defs>
          <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Landmass */}
        <path className="map__land" d={outlinePath} />
        <path className="map__coast" d={outlinePath} />

        {/* Links */}
        <g className="map__links">
          {links.map((l, i) => {
            const a = nodeById(l.from)
            const b = nodeById(l.to)
            if (!a || !b) return null
            const pa = project(a.lon, a.lat)
            const pb = project(b.lon, b.lat)
            const status = linkStatus[linkKey(l.from, l.to, l.type)] ?? 'up'
            const color = LINK_TYPE_META[l.type].color
            return (
              <g key={`${l.from}-${l.to}-${l.type}-${i}`}>
                <line
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={color}
                  strokeWidth={1.6}
                  strokeDasharray={STATUS_DASH[status]}
                  opacity={STATUS_OPACITY[status]}
                />
                {animate && status !== 'down' && (
                  <circle r={2.4} fill={color} className="map__pulse">
                    <animateMotion
                      dur={`${2 + (i % 3) * 0.6}s`}
                      repeatCount="indefinite"
                      path={`M${pa.x} ${pa.y} L${pb.x} ${pb.y}`}
                    />
                  </circle>
                )}
              </g>
            )
          })}
        </g>

        {/* Nodes */}
        <g className="map__nodes">
          {NODES.filter((n) => activeNodeIds.has(n.id)).map((n) => {
            const p = project(n.lon, n.lat)
            const isSel = selectedNode === n.id
            return (
              <g
                key={n.id}
                className={`map__node map__node--${n.kind} ${isSel ? 'is-selected' : ''}`}
                transform={`translate(${p.x} ${p.y})`}
                filter="url(#nodeGlow)"
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectNode(isSel ? null : n.id)
                }}
              >
                <NodeMark kind={n.kind} />
                <text className="map__node-label" x={9} y={3}>
                  {n.label}
                </text>
                {n.sub && (
                  <text className="map__node-sub" x={9} y={13}>
                    {n.sub}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      </svg>
      <span className="map__watermark">DEPICTED · APPROXIMATE LOCATIONS</span>
    </div>
  )
}

function NodeMark({ kind }: { kind: GeoNode['kind'] }) {
  if (kind === 'ahq')
    return <rect x={-5} y={-5} width={10} height={10} transform="rotate(45)" className="mark" />
  if (kind === 'sat') return <polygon points="0,-6 6,4 -6,4" className="mark" />
  if (kind === 'exchange') return <rect x={-3.5} y={-3.5} width={7} height={7} className="mark" />
  return <circle r={4} className="mark" />
}
