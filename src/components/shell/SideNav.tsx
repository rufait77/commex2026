import './SideNav.css'
import { SECTIONS, type SectionId } from './sections'

type SideNavProps = {
  active: SectionId
  onSelect: (id: SectionId) => void
}

export function SideNav({ active, onSelect }: SideNavProps) {
  return (
    <nav className="nav" aria-label="Sections">
      <span className="nav__heading kicker">Sections</span>
      <ul className="nav__list">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <button
              className={`nav__item ${active === s.id ? 'is-active' : ''}`}
              onClick={() => onSelect(s.id)}
              aria-current={active === s.id ? 'page' : undefined}
            >
              <span className="nav__glyph" aria-hidden>
                {s.glyph}
              </span>
              <span className="nav__label">{s.label}</span>
              <span className="nav__index">{String(i + 1).padStart(2, '0')}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="nav__foot">
        <span className="kicker">Sig Coy</span>
        <span className="nav__foot-line">RADIO RELAY</span>
      </div>
    </nav>
  )
}
