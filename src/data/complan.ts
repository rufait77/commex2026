// COMPLAN — communication plan from the PPT.
// Geographic nodes (approximate / depicted coords), link layers, and per-axis detail.
// Coordinates are approximate cantonment / town locations for depiction only.

export type LinkType = 'rr' | 'of' | 'satcom'
export type NodeKind = 'ahq' | 'div' | 'exchange' | 'sat'
export type LayerId = 'axis1' | 'axis2' | 'axis3' | 'nttn' | 'hybrid'

export type GeoNode = {
  id: string
  label: string
  sub?: string
  kind: NodeKind
  lat: number
  lon: number
}

export type GeoLink = {
  from: string
  to: string
  type: LinkType
  layers: LayerId[]
}

export type LayerMeta = {
  id: LayerId
  label: string
  color: string
  defaultOn: boolean
}

export const LINK_TYPE_META: Record<LinkType, { label: string; color: string }> = {
  rr: { label: 'L3 Harris / RR', color: 'var(--c-phos)' },
  of: { label: 'Optical Fiber', color: 'var(--c-cyan)' },
  satcom: { label: 'SATCOM', color: 'var(--c-violet)' },
}

export const LAYERS: LayerMeta[] = [
  { id: 'axis1', label: 'RR Long Link — Axis 1', color: 'var(--c-axis-1)', defaultOn: true },
  { id: 'axis2', label: 'RR Long Link — Axis 2', color: 'var(--c-axis-2)', defaultOn: true },
  { id: 'axis3', label: 'RR Long Link — Axis 3', color: 'var(--c-axis-3)', defaultOn: true },
  { id: 'nttn', label: 'NTTN Backbone (OF)', color: 'var(--c-cyan)', defaultOn: false },
  { id: 'hybrid', label: 'Hybrid — 55 Inf Div', color: 'var(--c-violet)', defaultOn: false },
]

// Approximate geographic coordinates (lat, lon) within Bangladesh.
export const NODES: GeoNode[] = [
  { id: 'ahq', label: 'AHQ', sub: 'Dhaka Cantt', kind: 'ahq', lat: 23.83, lon: 90.4 },
  { id: 'sat', label: 'SATCOM', sub: 'Space Segment', kind: 'sat', lat: 26.4, lon: 91.7 },

  { id: 'div7', label: '7 Inf Div', sub: 'Barishal', kind: 'div', lat: 22.7, lon: 90.37 },
  { id: 'div9', label: '9 Inf Div', sub: 'Savar', kind: 'div', lat: 23.9, lon: 90.26 },
  { id: 'div10', label: '10 Inf Div', sub: 'Ramu', kind: 'div', lat: 21.43, lon: 92.1 },
  { id: 'div11', label: '11 Inf Div', sub: 'Bogura', kind: 'div', lat: 24.85, lon: 89.37 },
  { id: 'div17', label: '17 Inf Div', sub: 'Sylhet', kind: 'div', lat: 24.9, lon: 91.87 },
  { id: 'div19', label: '19 Inf Div', sub: 'Ghatail', kind: 'div', lat: 24.48, lon: 90.04 },
  { id: 'div24', label: '24 Inf Div', sub: 'Chattogram', kind: 'div', lat: 22.36, lon: 91.83 },
  { id: 'div33', label: '33 Inf Div', sub: 'Cumilla', kind: 'div', lat: 23.46, lon: 91.18 },
  { id: 'div55', label: '55 Inf Div', sub: 'Jashore', kind: 'div', lat: 23.17, lon: 89.2 },
  { id: 'div66', label: '66 Inf Div', sub: 'Rangpur', kind: 'div', lat: 25.74, lon: 89.27 },

  { id: 'ex-gopalganj', label: 'Gopalganj', sub: 'BTCL Exch', kind: 'exchange', lat: 23.01, lon: 89.83 },
  { id: 'ex-sherpur', label: 'Sherpur', sub: 'BTCL Exch', kind: 'exchange', lat: 25.02, lon: 90.02 },
  { id: 'ex-nabiganj', label: 'Nabiganj', sub: 'BTCL Exch', kind: 'exchange', lat: 24.58, lon: 91.43 },
  { id: 'ex-charia', label: 'Charia Bazar', sub: 'BTCL Exch', kind: 'exchange', lat: 22.5, lon: 91.8 },
  { id: 'ex-magura', label: 'Magura', sub: 'BTCL Exch', kind: 'exchange', lat: 23.49, lon: 89.42 },
  { id: 'ex-mithapukur', label: 'Mithapukur', sub: 'BTCL Exch', kind: 'exchange', lat: 25.55, lon: 89.28 },
  { id: 'ex-eidgah', label: 'Eidgah', sub: 'BTCL Exch', kind: 'exchange', lat: 21.5, lon: 92.0 },
  { id: 'ex-hasanpur', label: 'Hasanpur', sub: 'BTCL Exch', kind: 'exchange', lat: 23.4, lon: 91.0 },
]

export const LINKS: GeoLink[] = [
  // Axis 1 — 10, 33, 66 Inf Div
  { from: 'div10', to: 'ahq', type: 'rr', layers: ['axis1'] },
  { from: 'ahq', to: 'div33', type: 'rr', layers: ['axis1'] },
  { from: 'div33', to: 'div66', type: 'rr', layers: ['axis1'] },
  // Axis 2 — 9, 19 Inf Div
  { from: 'ahq', to: 'div9', type: 'rr', layers: ['axis2'] },
  { from: 'div9', to: 'div19', type: 'rr', layers: ['axis2'] },
  // Axis 3 — 24, 7, 55 Inf Div
  { from: 'ahq', to: 'div24', type: 'rr', layers: ['axis3'] },
  { from: 'div24', to: 'div55', type: 'rr', layers: ['axis3'] },
  { from: 'div55', to: 'div7', type: 'rr', layers: ['axis3'] },
  // Hybrid — 55 Inf Div HQ (OF + L3 Harris RR + SATCOM converge)
  { from: 'ahq', to: 'div55', type: 'of', layers: ['hybrid'] },
  { from: 'ahq', to: 'div55', type: 'rr', layers: ['hybrid'] },
  { from: 'sat', to: 'div55', type: 'satcom', layers: ['hybrid'] },
  // NTTN backbone (OF) — AHQ BTCL exch hub → exchanges → served Div HQ
  { from: 'ahq', to: 'ex-gopalganj', type: 'of', layers: ['nttn'] },
  { from: 'ex-gopalganj', to: 'div7', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-sherpur', type: 'of', layers: ['nttn'] },
  { from: 'ex-sherpur', to: 'div10', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-nabiganj', type: 'of', layers: ['nttn'] },
  { from: 'ex-nabiganj', to: 'div17', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-charia', type: 'of', layers: ['nttn'] },
  { from: 'ex-charia', to: 'div24', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-magura', type: 'of', layers: ['nttn'] },
  { from: 'ex-magura', to: 'div55', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-mithapukur', type: 'of', layers: ['nttn'] },
  { from: 'ex-mithapukur', to: 'div66', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-eidgah', type: 'of', layers: ['nttn'] },
  { from: 'ex-eidgah', to: 'div11', type: 'of', layers: ['nttn'] },
  { from: 'ex-eidgah', to: 'div33', type: 'of', layers: ['nttn'] },
  { from: 'ahq', to: 'ex-hasanpur', type: 'of', layers: ['nttn'] },
]

export type AxisDetail = {
  id: string
  layer: LayerId
  name: string
  divisions: string
  color: string
  chain: string[]
}

export const AXIS_DETAILS: AxisDetail[] = [
  {
    id: 'axis1',
    layer: 'axis1',
    name: 'RR Long Link — Axis 1',
    divisions: '10, 33, 66 Inf Div',
    color: 'var(--c-axis-1)',
    chain: [
      '10 Div HQ',
      '10 Sig Trg Gd',
      '86 Indep Sig Bde (ASSB Gd — Ch Dr Relay)',
      'AHQ Main',
      '11 Sig Volley Ball Gd',
      '33 Div HQ',
      'VSAT Gd',
      'CLB 1',
      '66 Div HQ',
      'ASSB Trg Gd',
    ],
  },
  {
    id: 'axis2',
    layer: 'axis2',
    name: 'RR Long Link — Axis 2',
    divisions: '9, 19 Inf Div',
    color: 'var(--c-axis-2)',
    chain: [
      'Dhaka Cantt',
      'Himadri Building',
      'CLVB 2',
      'Dottapara — Ch Dr Relay',
      '9 Div HQ',
      'Paragramme',
      '19 Div HQ',
      'Daffodil University',
    ],
  },
  {
    id: 'axis3',
    layer: 'axis3',
    name: 'RR Long Link — Axis 3',
    divisions: '24, 7, 55 Inf Div',
    color: 'var(--c-axis-3)',
    chain: [
      'AHQ Main',
      '11 Sig Volley Ball Gd',
      '24 Div HQ (Ch Dr Relay)',
      '11 Sig Play Gd',
      '55 Inf Div HQ',
      '11 Sig Play Gd',
      '7 Inf Div HQ',
    ],
  },
]

export const NTTN_TERMINALS = 14
