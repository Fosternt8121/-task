import { useState, useRef, useEffect } from 'react'

export default function CustomSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const currentLabel = options.find(o => o.value === value)?.label || placeholder || 'Выбери...'

  return (
    <div className="cselect" ref={ref}>
      <button
        type="button"
        className={`cselect-trigger ${open ? 'cselect-open' : ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className="cselect-value">{currentLabel}</span>
        <span className="cselect-arrow">▾</span>
      </button>

      {open && (
        <div className="cselect-menu">
          {options.map(opt => (
            <button
              type="button"
              key={opt.value}
              className={`cselect-option ${opt.value === value ? 'cselect-selected' : ''}`}
              onClick={() => {
                onChange(opt.value)
                setOpen(false)
              }}
            >
              <span>{opt.label}</span>
              {opt.value === value && <span className="cselect-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
