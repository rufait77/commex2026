import type { ReactNode } from 'react'
import './Panel.css'

type PanelProps = {
  title?: string
  kicker?: string
  right?: ReactNode
  className?: string
  children: ReactNode
}

/** Glass console panel with corner brackets and an optional titled header. */
export function Panel({ title, kicker, right, className = '', children }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      <span className="panel__bracket panel__bracket--tl" aria-hidden />
      <span className="panel__bracket panel__bracket--tr" aria-hidden />
      <span className="panel__bracket panel__bracket--bl" aria-hidden />
      <span className="panel__bracket panel__bracket--br" aria-hidden />
      {(title || right) && (
        <header className="panel__head">
          <div>
            {kicker && <span className="kicker">{kicker}</span>}
            {title && <h3 className="panel__title">{title}</h3>}
          </div>
          {right && <div className="panel__right">{right}</div>}
        </header>
      )}
      <div className="panel__body">{children}</div>
    </section>
  )
}
