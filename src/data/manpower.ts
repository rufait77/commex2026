// Man Power State (Participation State) — trades from the PPT.
// Figures are NOTIONAL defaults; every cell is editable in-app and persisted.

export type ManpowerField = 'auth' | 'held' | 'present' | 'comm'

export type TradeRow = {
  id: string
  trade: string
  auth: number
  held: number
  present: number
  comm: number // attended Comm Ex
  remark?: string
}

export const MANPOWER_FIELDS: { key: ManpowerField; label: string }[] = [
  { key: 'auth', label: 'Auth' },
  { key: 'held', label: 'Held' },
  { key: 'present', label: 'Present' },
  { key: 'comm', label: 'Atnd Comm Ex' },
]

export const MANPOWER_DEFAULT: TradeRow[] = [
  { id: 'tech', trade: 'Tech', auth: 64, held: 52, present: 47, comm: 41 },
  { id: 'wsig', trade: 'W Sig', auth: 88, held: 71, present: 63, comm: 58 },
  { id: 'dvr', trade: 'Dvr', auth: 36, held: 30, present: 27, comm: 22 },
  { id: 'other', trade: 'Other Trade', auth: 42, held: 34, present: 29, comm: 19 },
]
