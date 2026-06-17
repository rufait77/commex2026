import { useCallback, useMemo, useState } from 'react'
import './App.css'
import { CommandBar } from './components/shell/CommandBar'
import { SideNav } from './components/shell/SideNav'
import { StatusStrip } from './components/shell/StatusStrip'
import { type SectionId } from './components/shell/sections'
import { Overview } from './components/sections/Overview'
import { Complan } from './components/sections/Complan'
import { Manpower } from './components/sections/Manpower'
import { Equipment } from './components/sections/Equipment'
import { Limitations } from './components/sections/Limitations'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useReducedMotion } from './hooks/useReducedMotion'
import {
  STORAGE_KEY,
  defaultState,
  reviveState,
  type AppState,
  type LinkStatus,
} from './lib/state'
import { manpowerTotals, overallEquipReadiness } from './lib/calc'
import { downloadJson } from './lib/download'
import type { ManpowerField } from './data/manpower'
import type { EquipCategory } from './data/equipment'

const INITIAL = defaultState()

export function App() {
  const [section, setSection] = useState<SectionId>('overview')
  const [state, setState, reset] = useLocalStorage<AppState>(STORAGE_KEY, INITIAL, reviveState)
  const reducedMotion = useReducedMotion()

  // --- Immutable update handlers ---------------------------------------
  const updateManpower = useCallback(
    (id: string, field: ManpowerField, value: number) => {
      setState((prev) => ({
        ...prev,
        manpower: prev.manpower.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
      }))
    },
    [setState],
  )

  const updateEquipment = useCallback(
    (groupId: EquipCategory, itemId: string, field: 'auth' | 'held' | 'qty', value: number) => {
      setState((prev) => ({
        ...prev,
        equipment: prev.equipment.map((g) =>
          g.id !== groupId
            ? g
            : {
                ...g,
                items: g.items.map((it) =>
                  it.id === itemId ? { ...it, [field]: value } : it,
                ),
              },
        ),
      }))
    },
    [setState],
  )

  const setLinkStatus = useCallback(
    (key: string, status: LinkStatus) => {
      setState((prev) => ({ ...prev, linkStatus: { ...prev.linkStatus, [key]: status } }))
    },
    [setState],
  )

  const handleReset = useCallback(() => {
    if (window.confirm('Reset all figures and link status to default values?')) reset()
  }, [reset])

  const handleExport = useCallback(() => {
    downloadJson('nobo-shongjog-state.json', state)
  }, [state])

  // --- Derived telemetry ------------------------------------------------
  const telemetry = useMemo(() => {
    const mp = manpowerTotals(state.manpower)
    const readiness = overallEquipReadiness(state.equipment)
    const statuses = Object.values(state.linkStatus)
    const linksTotal = statuses.length
    const linksUp = statuses.filter((s) => s === 'up').length
    return { manpowerPct: mp.pct, readiness, linksTotal, linksUp }
  }, [state])

  return (
    <>
      <div className="backdrop" aria-hidden />
      <div className="shell">
        <CommandBar onReset={handleReset} onExport={handleExport} />
        <SideNav active={section} onSelect={setSection} />
        <main className="shell__main" key={section}>
          {section === 'overview' && (
            <Overview
              manpowerPct={telemetry.manpowerPct}
              readiness={telemetry.readiness}
              linksUp={telemetry.linksUp}
              linksTotal={telemetry.linksTotal}
              onNavigate={setSection}
            />
          )}
          {section === 'complan' && (
            <Complan
              linkStatus={state.linkStatus}
              onSetLinkStatus={setLinkStatus}
              animate={!reducedMotion}
            />
          )}
          {section === 'manpower' && (
            <Manpower rows={state.manpower} onChange={updateManpower} />
          )}
          {section === 'equipment' && (
            <Equipment groups={state.equipment} onChange={updateEquipment} />
          )}
          {section === 'limitations' && <Limitations />}
        </main>
        <StatusStrip
          linksUp={telemetry.linksUp}
          linksTotal={telemetry.linksTotal}
          manpowerPct={telemetry.manpowerPct}
          readiness={telemetry.readiness}
        />
      </div>
      <div className="scanlines" aria-hidden />
    </>
  )
}
