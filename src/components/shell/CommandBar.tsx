import './CommandBar.css'
import logo from '../../assets/logo.png'
import { EXERCISE } from '../../data/exercise'
import { useClock, toDTG } from '../../hooks/useClock'

type CommandBarProps = {
  onReset: () => void
  onExport: () => void
}

/** Top command bar: exercise marking, unit crest, live DTG, and data controls. */
export function CommandBar({ onReset, onExport }: CommandBarProps) {
  const now = useClock()
  return (
    <header className="cmdbar">
      <img className="cmdbar__crest" src={logo} alt="11 Signal Battalion crest" width={42} height={42} />

      <div className="cmdbar__id">
        <div className="cmdbar__title-row">
          <h1 className="cmdbar__title">{EXERCISE.title}</h1>
          <span className="cmdbar__event">{EXERCISE.event}</span>
        </div>
        <span className="cmdbar__unit">
          {EXERCISE.unit} · {EXERCISE.role}
        </span>
      </div>

      <div className="cmdbar__marking" role="status">
        <span className="cmdbar__pulse" aria-hidden />
        {EXERCISE.classification}
      </div>

      <div className="cmdbar__clock">
        <span className="kicker">DTG</span>
        <span className="cmdbar__dtg">{toDTG(now)}</span>
      </div>

      <div className="cmdbar__actions">
        <button
          type="button"
          className="cmdbar__btn"
          onClick={onExport}
          title="Export current state as JSON"
        >
          ⤓ Export
        </button>
        <button
          type="button"
          className="cmdbar__btn cmdbar__btn--warn"
          onClick={onReset}
          title="Reset all figures to defaults"
        >
          ↺ Reset
        </button>
      </div>
    </header>
  )
}
