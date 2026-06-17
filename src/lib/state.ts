// Editable application state — defaults + (de)serialisation with safe fallback.
import { MANPOWER_DEFAULT, type TradeRow } from '../data/manpower'
import { EQUIPMENT_DEFAULT, type EquipGroup } from '../data/equipment'
import { LINKS } from '../data/complan'

export type LinkStatus = 'up' | 'degraded' | 'down'

export type AppState = {
  manpower: TradeRow[]
  equipment: EquipGroup[]
  /** Per-link operational status, keyed by `${from}->${to}#${type}`. */
  linkStatus: Record<string, LinkStatus>
}

export const STORAGE_KEY = 'nobo-shongjog-state-v1'

export function linkKey(from: string, to: string, type: string): string {
  return `${from}->${to}#${type}`
}

export function defaultState(): AppState {
  const linkStatus: Record<string, LinkStatus> = {}
  for (const l of LINKS) linkStatus[linkKey(l.from, l.to, l.type)] = 'up'
  return {
    manpower: structuredClone(MANPOWER_DEFAULT),
    equipment: structuredClone(EQUIPMENT_DEFAULT),
    linkStatus,
  }
}

/** Validate parsed JSON against the expected shape; fall back to defaults on mismatch. */
export function reviveState(raw: unknown): AppState {
  const base = defaultState()
  if (!raw || typeof raw !== 'object') return base
  const obj = raw as Partial<AppState>
  return {
    manpower: Array.isArray(obj.manpower) ? (obj.manpower as TradeRow[]) : base.manpower,
    equipment: Array.isArray(obj.equipment) ? (obj.equipment as EquipGroup[]) : base.equipment,
    linkStatus:
      obj.linkStatus && typeof obj.linkStatus === 'object'
        ? { ...base.linkStatus, ...(obj.linkStatus as Record<string, LinkStatus>) }
        : base.linkStatus,
  }
}
