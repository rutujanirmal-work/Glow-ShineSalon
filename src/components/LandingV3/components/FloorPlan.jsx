// Version 3, section 6: "The Floor Plan". The section itself is the plan:
// five rooms drawn as one building, walls as thin dark lines, reception
// at the front. Rooms you are not in look like a drawing (faded,
// grey, on graph paper, with their name and size); the room you point at
// opens up and grows to show its real photo, and its details sit in the
// header. A first-time visitor sees where they will sit before they come,
// and women see that their wing is screened off. Phones: the rooms stack
// and the open one is tall.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { ROOMS, SALON_FACTS, roomSrc, roomSrcSet } from '../constants/roomsContent'

const COLS = { 1: '2.4fr 1fr 1fr', 2: '1fr 2.4fr 1fr', 3: '1fr 1fr 2.4fr' }
const ROWS = { 0: '1fr 1fr', 1: '1.8fr 1fr', 2: '1fr 1.8fr' }
const PLACE = {
  reception: 'lg:col-start-1 lg:row-span-2 lg:row-start-1',
  'her-wing': 'lg:col-start-2 lg:row-start-1',
  'his-wing': 'lg:col-start-2 lg:row-start-2',
  'wash-spa': 'lg:col-start-3 lg:row-start-1',
  'bridal-suite': 'lg:col-start-3 lg:row-start-2',
}
const STEP_MS = 1500
const GRAPH = {
  backgroundImage: 'linear-gradient(rgb(34 37 27 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(34 37 27 / 0.06) 1px, transparent 1px)',
  backgroundSize: '14px 14px',
}

function FloorPlan() {
  const ref = useRef(null)
  const [open, setOpen] = useState('her-wing')
  const [hold, setHold] = useState(false)
  const [inView, setInView] = useState(false)
  const room = ROOMS.find((r) => r.id === open)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // Walk through the rooms one by one; stop while the visitor points at one.
  useEffect(() => {
    if (!inView || hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setOpen((id) => ROOMS[(ROOMS.findIndex((r) => r.id === id) + 1) % ROOMS.length].id), STEP_MS)
    return () => clearInterval(t)
  }, [inView, hold])

  return (
    <section
      ref={ref}
      id={SECTION_IDS.ambience}
      aria-labelledby="plan-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Header: title on the left, the open room's details on the right */}
        <div className="grid gap-5 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="plan-title" className="font-display text-[2.8rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.2rem] lg:short:text-[2.6rem]">
            Walk in <em className="font-semibold text-clay-500">before</em>
            <br className="hidden lg:block" /> you walk in.
          </h2>
          <div key={room.id} className="v3-in border-l-2 border-clay-500 pl-5" aria-live="polite">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-olive-600 uppercase">
              {room.name} · {room.size}
            </p>
            <p className="mt-1.5 max-w-xl font-display text-[1.45rem] leading-snug text-olive-950 italic lg:short:text-[1.25rem]">{room.line}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-olive-800">
              {room.facts.map((f) => (
                <span key={f}>
                  <span className="text-clay-500">✓</span> {f}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* The plan */}
        <div className="relative mt-6 lg:mt-5 lg:min-h-0 lg:flex-1 lg:short:mt-3">
          <div
            role="group"
            aria-label="Salon floor plan"
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onFocus={() => setHold(true)}
            onBlur={() => setHold(false)}
            className="flex flex-col gap-[3px] rounded-xl bg-olive-950 p-[3px] lg:grid lg:h-full lg:transition-[grid-template-columns,grid-template-rows] lg:duration-700 lg:ease-[cubic-bezier(.65,0,.35,1)]"
            style={{ gridTemplateColumns: COLS[room.col], gridTemplateRows: ROWS[room.row] }}
          >
            {ROOMS.map((r) => {
              const on = r.id === open
              return (
                <button
                  key={r.id}
                  type="button"
                  onMouseEnter={() => setOpen(r.id)}
                  onFocus={() => setOpen(r.id)}
                  onClick={() => setOpen(r.id)}
                  aria-pressed={on}
                  aria-label={`${r.name}, ${r.size}`}
                  className={`relative overflow-hidden bg-white text-left transition-[height] duration-500 lg:h-auto ${PLACE[r.id]} ${
                    r.id === 'reception' ? 'rounded-t-[9px] lg:rounded-l-[9px] lg:rounded-tr-none' : ''
                  } ${r.id === 'bridal-suite' ? 'rounded-b-[9px] lg:rounded-br-[9px] lg:rounded-bl-none' : ''} ${r.id === 'wash-spa' ? 'lg:rounded-tr-[9px]' : ''} ${
                    on ? 'h-60 sm:h-80' : 'h-16'
                  }`}
                >
                  <img
                    src={roomSrc(r.id)}
                    srcSet={roomSrcSet(r.id)}
                    sizes="(max-width: 1023px) 100vw, 60vw"
                    alt={r.alt}
                    width="960"
                    height="640"
                    loading="lazy"
                    className={`absolute inset-0 size-full object-cover transition-[opacity,filter,scale] duration-700 ${on ? 'scale-100 opacity-100' : 'scale-105 opacity-25 grayscale'}`}
                  />
                  {/* Drawing look for the rooms you are not in */}
                  <span aria-hidden="true" className={`absolute inset-0 transition-opacity duration-500 ${on ? 'opacity-0' : 'opacity-100'}`} style={GRAPH} />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 grid place-items-center p-2 text-center transition-opacity duration-300 ${on ? 'opacity-0' : 'opacity-100'}`}
                  >
                    <span>
                      <span className="block font-display text-[1.2rem] leading-tight text-olive-950 lg:text-[1.35rem]">{r.name}</span>
                      <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-olive-600 uppercase">{r.size}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Footer: plan key and salon facts */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12px] text-olive-600">
          <span className="hidden items-center gap-2 lg:inline-flex">
            <span className="inline-block h-[3px] w-6 bg-olive-950" /> Ground floor · point at a room to step in
          </span>
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase">{SALON_FACTS.join(' · ')}</span>
        </div>
      </div>
    </section>
  )
}

export default FloorPlan
