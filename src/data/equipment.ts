// Equipment State — three categories from the PPT (Main / Short MW / Optical Fiber).
// `auth`/`held`/`qty` are NOTIONAL defaults and are editable + persisted in-app.

export type EquipCategory = 'main' | 'mw' | 'of'

export type EquipItem = {
  id: string
  name: string
  auth?: number // Main category tracks Auth + Held
  held?: number
  qty?: number // MW / OF categories track a single Qty
  remark?: string
}

export type EquipGroup = {
  id: EquipCategory
  label: string
  mode: 'authheld' | 'qty'
  items: EquipItem[]
}

export const EQUIPMENT_DEFAULT: EquipGroup[] = [
  {
    id: 'main',
    label: 'Main Equipment',
    mode: 'authheld',
    items: [
      { id: 'terminal', name: 'Terminal', auth: 14, held: 12 },
      { id: 'rr-cd', name: 'RR Repeater Sta w/ Channel Drop (SELEX)', auth: 6, held: 5 },
      { id: 'rr-nocd', name: 'RR Repeater Sta w/o Channel Drop (SELEX)', auth: 8, held: 6 },
      { id: 'l3-term', name: 'L3 Harris Terminal', auth: 10, held: 9 },
      { id: 'l3-rep', name: 'L3 Harris Repeater', auth: 5, held: 4 },
      { id: 'satcom', name: 'SATCOM Terminal', auth: 3, held: 3 },
    ],
  },
  {
    id: 'mw',
    label: 'Short MW (Microwave)',
    mode: 'qty',
    items: [
      { id: 'epmp-tube', name: 'ePMP Force 200 Cambium Radio Tube', qty: 12 },
      { id: 'epmp-dish', name: 'ePMP Force 200 Cambium Reflector Dish', qty: 12 },
      { id: 'epmp-poe', name: 'ePMP Force 200 Cambium PoE Switch', qty: 12 },
      { id: 'epmp-rear', name: 'ePMP Force 200 Cambium Rear Housing Assembly', qty: 12 },
      { id: 'epmp-bracket', name: 'ePMP Force 200 Cambium Rear Mounting Bracket', qty: 12 },
      { id: 'fxo-fxs', name: 'FXO/FXS Voice Gateway 32 Channel', qty: 4 },
      { id: 'e1-mux', name: 'E1 PCM MUX (Data & Voice / Voice-only)', qty: 8 },
    ],
  },
  {
    id: 'of',
    label: 'Optical Fiber',
    mode: 'qty',
    items: [
      { id: 'edimax', name: 'Edimax 8-Port Switch', qty: 10 },
      { id: 'cisco-l3', name: 'Cisco Manageable L3 Switch (WS-C2960+24PC-S)', qty: 6 },
      { id: 'cisco-l2', name: 'Cisco Manageable L2 Switch (WS-C2960+24TC-L)', qty: 6 },
      { id: 'mikrotik', name: 'Mikrotik Router (CCR1009-7G-1C-1S+)', qty: 4 },
      { id: 'cisco-rtr', name: 'Cisco Router (Cisco 2911)', qty: 4 },
      { id: 'media-conv', name: '10/100 Base Media Converter', qty: 16 },
      { id: 'sfp', name: 'SFP Module (EHWIC dual-mode SFP-100M/1G)', qty: 16 },
      { id: 'console', name: 'Console Cable (Ethernet to USB / Serial)', qty: 12 },
    ],
  },
]
