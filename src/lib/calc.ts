// Pure derivation helpers — computed values are never stored in state.
import type { TradeRow } from '../data/manpower'
import type { EquipGroup } from '../data/equipment'

export const READINESS_THRESHOLDS = { good: 85, fair: 60 } as const

export type Level = 'good' | 'fair' | 'low'

export function levelFor(pct: number): Level {
  if (pct >= READINESS_THRESHOLDS.good) return 'good'
  if (pct >= READINESS_THRESHOLDS.fair) return 'fair'
  return 'low'
}

/** Participation % of a trade row, based on Atnd Comm Ex over Held. */
export function commPct(row: TradeRow): number {
  if (row.held <= 0) return 0
  return Math.round((row.comm / row.held) * 100)
}

export type ManpowerTotals = {
  auth: number
  held: number
  present: number
  comm: number
  pct: number
}

export function manpowerTotals(rows: TradeRow[]): ManpowerTotals {
  const t = rows.reduce(
    (acc, r) => ({
      auth: acc.auth + r.auth,
      held: acc.held + r.held,
      present: acc.present + r.present,
      comm: acc.comm + r.comm,
    }),
    { auth: 0, held: 0, present: 0, comm: 0 },
  )
  const pct = t.held > 0 ? Math.round((t.comm / t.held) * 100) : 0
  return { ...t, pct }
}

/** Equipment readiness = total Held (or Qty) over total Auth (or Qty target). */
export function equipReadiness(group: EquipGroup): number {
  if (group.mode === 'authheld') {
    const auth = group.items.reduce((s, i) => s + (i.auth ?? 0), 0)
    const held = group.items.reduce((s, i) => s + (i.held ?? 0), 0)
    return auth > 0 ? Math.round((held / auth) * 100) : 0
  }
  // Qty-only categories: report deployable count as a share of the largest line.
  const total = group.items.reduce((s, i) => s + (i.qty ?? 0), 0)
  return total
}

export function overallEquipReadiness(groups: EquipGroup[]): number {
  const main = groups.find((g) => g.mode === 'authheld')
  if (!main) return 0
  return equipReadiness(main)
}

export function clampInt(value: number, min = 0, max = 99999): number {
  if (Number.isNaN(value)) return min
  return Math.min(max, Math.max(min, Math.round(value)))
}
