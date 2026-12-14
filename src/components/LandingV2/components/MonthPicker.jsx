// A small month calendar for the Chair Schedule: the button shows the chosen
// date (when it is beyond the quick chips) and opens a popover with a month
// grid. Days before today and after the booking window are disabled.
import { useEffect, useRef, useState } from 'react'

const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString()

function IconCalendar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  )
}

function Chevron({ dir, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

function MonthPicker({ value, active, min, max, onPick }) {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(() => new Date((value || min).getFullYear(), (value || min).getMonth(), 1))
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const toggle = () => {
    if (!open) setView(new Date((value || min).getFullYear(), (value || min).getMonth(), 1))
    setOpen((o) => !o)
  }

  // Monday-first grid with blanks before the 1st.
  const lead = (view.getDay() + 6) % 7
  const daysIn = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const cells = [...Array(lead).fill(null), ...Array.from({ length: daysIn }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))]
  const canPrev = new Date(view.getFullYear(), view.getMonth(), 0) >= min
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= max
  const shift = (n) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1))

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex h-full flex-col items-start border px-3.5 py-2 text-left transition-colors ${
          active ? 'border-ink-950 bg-ink-950 text-white' : 'border-ink-100 bg-white text-ink-950 hover:border-ink-950'
        }`}
      >
        <span className="flex items-center gap-1.5 font-display text-[1.15rem] leading-tight">
          <IconCalendar className="size-4" />
          {active && value ? value.toLocaleDateString('en-IN', { weekday: 'short' }) : 'More'}
        </span>
        <span className={`text-[10px] tracking-[0.16em] uppercase ${active ? 'text-white/60' : 'text-ink-500'}`}>
          {active && value ? value.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Any date'}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose a date"
          className="v2-in absolute top-[calc(100%+8px)] right-0 z-40 w-[290px] border border-ink-950 bg-white p-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)]"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => shift(-1)}
              disabled={!canPrev}
              aria-label="Previous month"
              className="grid size-8 place-items-center text-ink-950 disabled:opacity-25"
            >
              <Chevron dir="left" className="size-4" />
            </button>
            <p className="font-display text-[1.25rem] text-ink-950">
              {view.toLocaleDateString('en-IN', { month: 'long' })} <em>{view.getFullYear()}</em>
            </p>
            <button
              type="button"
              onClick={() => shift(1)}
              disabled={!canNext}
              aria-label="Next month"
              className="grid size-8 place-items-center text-ink-950 disabled:opacity-25"
            >
              <Chevron dir="right" className="size-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-7 text-center text-[9px] tracking-[0.14em] text-ink-500 uppercase">
            {WEEK.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((d, i) =>
              d ? (
                <button
                  key={i}
                  type="button"
                  disabled={d < min || d > max}
                  onClick={() => {
                    onPick(d)
                    setOpen(false)
                  }}
                  aria-label={d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
                  aria-pressed={sameDay(d, value)}
                  className={`aspect-square text-[13px] tabular-nums transition-colors disabled:text-ink-100 ${
                    sameDay(d, value)
                      ? 'bg-ink-950 text-white'
                      : sameDay(d, min)
                        ? 'text-signal-500 enabled:hover:bg-ink-50'
                        : 'text-ink-950 enabled:hover:bg-ink-50'
                  }`}
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={i} />
              ),
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default MonthPicker
