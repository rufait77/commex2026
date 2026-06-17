import { useEffect, useRef, useState } from 'react'
import './EditableCell.css'
import { clampInt } from '../../lib/calc'

type EditableCellProps = {
  value: number
  onCommit: (next: number) => void
  ariaLabel: string
}

/** Inline-editable numeric cell. Commits on blur / Enter, reverts on Escape. */
export function EditableCell({ value, onCommit, ariaLabel }: EditableCellProps) {
  const [draft, setDraft] = useState(String(value))
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setDraft(String(value))
  }, [value])

  function commit() {
    const next = clampInt(Number(draft))
    onCommit(next)
    setDraft(String(next))
  }

  return (
    <input
      ref={inputRef}
      className="cell"
      type="number"
      inputMode="numeric"
      min={0}
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onFocus={(e) => e.target.select()}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur()
        if (e.key === 'Escape') {
          setDraft(String(value))
          e.currentTarget.blur()
        }
      }}
    />
  )
}
