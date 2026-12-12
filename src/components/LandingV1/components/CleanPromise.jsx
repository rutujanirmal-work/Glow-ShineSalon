// Version 1, section 8: "The Clean Promise". A light (ivory) break between
// the dark sections. Left: the 6-step reset done between every two guests.
// While the section is on screen it moves to the next step every 2 seconds,
// stamping each with a gold tick, and loops; any step can be clicked. Right: the photo for the current step, then the
// product shelf promises and three proof numbers. Fits one screen on desktop.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { RESET_STEPS, SHELF, STANDARD_SIZES, STATS, standardSrcSet } from '../constants/standardsContent'

const STEP_MS = 2000

// 36 little bumps around the edge make the foil seal look die-cut.
const SCALLOPS = Array.from({ length: 36 }, (_, i) => {
  const a = (i / 36) * Math.PI * 2
  return [60 + 55 * Math.cos(a), 60 + 55 * Math.sin(a)]
})

function Seal() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="size-[96px] shrink-0 drop-shadow-[0_8px_14px_rgb(165_123_54/0.35)] lg:size-[124px] short:lg:size-[104px]">
      <defs>
        <linearGradient id="seal-foil" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="112" y2="112">
          <stop offset="0" stopColor="#f7e3ad" />
          <stop offset="0.35" stopColor="#d9ad62" />
          <stop offset="0.62" stopColor="#a57b36" />
          <stop offset="1" stopColor="#ecc98a" />
        </linearGradient>
        <radialGradient id="seal-core" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#2e2520" />
          <stop offset="1" stopColor="#0c0a09" />
        </radialGradient>
        <path id="seal-ring" d="M60 60m-43.5 0a43.5 43.5 0 1 1 87 0a43.5 43.5 0 1 1-87 0" />
      </defs>

      {/* Turning foil band: scalloped edge, two fine rules and the words */}
      <g className="seal-spin">
        <circle cx="60" cy="60" r="55" fill="url(#seal-foil)" />
        {SCALLOPS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.6" fill="url(#seal-foil)" />
        ))}
        <circle cx="60" cy="60" r="52" fill="none" stroke="#fbf6ee" strokeOpacity="0.7" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="35.5" fill="none" stroke="#fbf6ee" strokeOpacity="0.7" strokeWidth="0.8" />
        <text fill="#0c0a09" fontSize="9.6" fontWeight="600" style={{ fontFamily: 'var(--font-sans)' }}>
          <textPath href="#seal-ring" textLength="270" lengthAdjust="spacing">
            STERILISED ✦ SEALED ✦ SAFE ✦
          </textPath>
        </text>
      </g>

      {/* Still centre: dark disc with a gold tick */}
      <circle cx="60" cy="60" r="32" fill="url(#seal-core)" />
      <circle cx="60" cy="60" r="28.5" fill="none" stroke="url(#seal-foil)" strokeWidth="0.9" />
      <path d="m49 55.5 7.5 7.5 15.5-17" fill="none" stroke="url(#seal-foil)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="60" y="75" textAnchor="middle" textLength="34" lengthAdjust="spacingAndGlyphs" fill="#ecc98a" fontSize="4.6" style={{ fontFamily: 'var(--font-sans)' }}>
        EVERY GUEST
      </text>
    </svg>
  )
}

function Stamp({ on, n }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full border text-[12px] font-semibold transition-colors duration-300 short:lg:size-7 ${
        on ? 'border-gold-600 bg-gold-400 text-noir-950' : 'border-noir-950/20 text-noir-950/45'
      }`}
    >
      {on ? (
        <svg key="tick" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="stamp size-3.5">
          <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        n
      )}
    </span>
  )
}

function CleanPromise() {
  const [active, setActive] = useState(0)
  const [done, setDone] = useState(() => new Set([0]))
  const [inView, setInView] = useState(false)
  const [shelf, setShelf] = useState(0)
  const sectionRef = useRef(null)
  const step = RESET_STEPS[active]

  const show = (i) => {
    setActive(i)
    setDone((d) => new Set(d).add(i))
  }

  // Autoplay: next step every 2 s while the section is on screen, then loop.
  // A click on a step restarts the 2 s from that step.
  useEffect(() => {
    if (!inView) return undefined
    const t = setTimeout(() => {
      const next = (active + 1) % RESET_STEPS.length
      setActive(next)
      setDone((d) => (next === 0 ? new Set([0]) : new Set(d).add(next)))
    }, STEP_MS)
    return () => clearTimeout(t)
  }, [inView, active])

  // Only run while the section is on screen (and never with reduced motion).
  useEffect(() => {
    const el = sectionRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.standards}
      aria-labelledby="standards-title"
      className="relative overflow-clip bg-cream-50 py-20 text-noir-950 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_100%_0%,rgb(217_173_98/0.14),transparent_70%),radial-gradient(ellipse_40%_50%_at_0%_100%,rgb(217_154_140/0.12),transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-4 lg:px-10 short:lg:gap-y-3">
        {/* Heading with the turning seal */}
        <div className="flex items-center gap-4 lg:col-start-1 lg:row-start-1">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] tracking-[0.42em] text-gold-600 uppercase">08 · Products &amp; hygiene</p>
            <h2 id="standards-title" className="mt-2 font-display text-[2.7rem] leading-[0.95] font-medium sm:text-6xl lg:text-[3.3rem] short:lg:text-[2.7rem]">
              Clean, <em className="font-semibold text-gold-600">by ritual</em>
            </h2>
            <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-noir-950/70 short:lg:mt-1.5 short:lg:text-[13.5px]">
              Between every two guests, the same six steps. No shortcuts on busy days.
            </p>
          </div>
          <Seal />
        </div>

        {/* Photo for the current step, then the shelf */}
        <div className="flex min-h-0 flex-col gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 short:lg:gap-3">
          <div className="flex min-h-0 items-center justify-center lg:flex-1 lg:[container-type:size]">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[28px] bg-noir-950/10 shadow-[0_24px_50px_-20px_rgb(12_10_9/0.45)] ring-1 ring-gold-600/25 lg:w-[min(100cqw,calc(100cqh*1.5))]">
              {RESET_STEPS.map((s, i) => (
                <img
                  key={s.slug}
                  src={`/v1/standards/${s.slug}-960.webp`}
                  srcSet={standardSrcSet(s.slug)}
                  sizes={STANDARD_SIZES}
                  alt={i === active ? s.alt : ''}
                  aria-hidden={i !== active}
                  width="960"
                  height="640"
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-noir-950/75 to-transparent" />
              <p aria-live="polite" className="absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-3 text-cream-50">
                <span className="font-display text-[1.35rem] leading-tight">{step.title}</span>
                <span className="shrink-0 rounded-full bg-cream-50/15 px-3 py-1 text-[11px] tracking-[0.18em] uppercase ring-1 ring-cream-50/30">
                  Step {active + 1} / {RESET_STEPS.length}
                </span>
              </p>
              {/* Progress bar while the reset plays */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-noir-950/20">
                <span className="block h-full bg-gold-400 transition-[width] duration-500" style={{ width: `${((active + 1) / RESET_STEPS.length) * 100}%` }} />
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-600/25 bg-white/50 p-4 short:lg:p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10.5px] tracking-[0.3em] text-gold-600 uppercase">On our shelf</span>
              {SHELF.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setShelf(i)}
                  onMouseEnter={() => setShelf(i)}
                  aria-pressed={shelf === i}
                  className={`h-8 rounded-full border px-3 text-[12.5px] transition-colors ${
                    shelf === i ? 'border-noir-950 bg-noir-950 text-gold-100' : 'border-noir-950/20 hover:border-noir-950/50'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[13.5px] text-noir-950/75">{SHELF[shelf].note}</p>
            <dl className="mt-3 grid grid-cols-3 gap-3 border-t border-gold-600/20 pt-3 short:lg:mt-2 short:lg:pt-2">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[1.7rem] leading-none font-semibold text-gold-600 short:lg:text-[1.45rem]">{s.value}</dd>
                  <dd className="mt-1 text-[11.5px] leading-tight text-noir-950/65">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* The six steps */}
        <div className="flex min-h-0 flex-col lg:col-start-1 lg:row-start-2">
          <ol className="flex min-h-0 flex-col lg:flex-1 lg:justify-between">
            {RESET_STEPS.map((s, i) => {
              const on = i === active
              return (
                <li key={s.slug} className="border-b border-noir-950/10 last:border-0">
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-current={on ? 'step' : undefined}
                    className="flex w-full items-start gap-3 py-2 text-left short:lg:py-1.5"
                  >
                    <Stamp on={done.has(i)} n={i + 1} />
                    <span className="min-w-0 pt-1">
                      <span className={`block text-[15.5px] leading-snug transition-colors short:lg:text-[14.5px] ${on ? 'font-semibold text-noir-950' : 'text-noir-950/65'}`}>
                        {s.title}
                      </span>
                      <span
                        className={`grid text-[13px] leading-snug text-noir-950/65 transition-[grid-template-rows,opacity] duration-300 ${
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-0.5">{s.line}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default CleanPromise
