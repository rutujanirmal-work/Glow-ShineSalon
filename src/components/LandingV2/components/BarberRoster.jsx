// Version 2, section 4: "The Roster". The barbers shown like a team sheet:
// a column of big names, one portrait in the middle with the chair number
// behind it like a jersey, and the chosen barber's "player stats" on the
// right. Hover or tap a name to pick a barber; on its own the roster moves
// to the next barber every few seconds while it is on screen.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { BARBERS, BARBER_SIZES, ROSTER_STEP_MS, barberSrc, barberSrcSet, nextSlot } from '../constants/rosterContent'
import { IconArrow, IconWhatsApp } from './V2Icons'

const pad = (n) => String(n + 1).padStart(2, '0')

function BarberRoster() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(null)
  const [hovering, setHovering] = useState(false)
  const [inView, setInView] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const sectionRef = useRef(null)
  const b = BARBERS[active]

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const pick = (i) => {
    if (i === active) return
    setPrev(active)
    setActive(i)
  }
  const autoplay = !reduced
  const paused = hovering || !inView

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.artists}
      aria-labelledby="roster-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* ---------- Heading ---------- */}
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
              <span className="h-px w-7 bg-ink-950" />
              04 · The barbers
            </p>
            <h2
              id="roster-title"
              className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
            >
              Meet the <em className="font-semibold">chairs</em>
              <span className="text-signal-500">.</span>
            </h2>
          </div>
          <p className="text-[11px] tracking-[0.22em] text-ink-500 uppercase">
            4 master barbers <span className="mx-2 text-ink-300">/</span> 45,000+ cuts
          </p>
        </div>

        <div
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="mt-8 grid gap-10 lg:mt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,0.95fr)] lg:grid-rows-[minmax(0,1fr)] lg:items-center lg:gap-12 lg:short:mt-4"
        >
          {/* ---------- Names ---------- */}
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0">
            <ol className="flex gap-7 lg:flex-col lg:gap-1">
              {BARBERS.map((x, i) => (
                <li key={x.slug}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    aria-pressed={i === active}
                    aria-controls="roster-card"
                    className="group flex items-baseline gap-3 text-left whitespace-nowrap"
                  >
                    <span
                      className={`text-[11px] tracking-[0.16em] tabular-nums transition-colors ${
                        i === active ? 'text-signal-500' : 'text-ink-300'
                      }`}
                    >
                      {pad(i)}
                    </span>
                    <span
                      className={`font-display text-[2.4rem] leading-[1.05] transition-[color,translate] duration-500 sm:text-[3rem] lg:text-[3.8rem] lg:short:text-[3.1rem] ${
                        i === active
                          ? 'font-medium text-ink-950 italic lg:translate-x-3'
                          : 'text-ink-300 group-hover:text-ink-700'
                      }`}
                    >
                      {x.first}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            {/* Time left before the roster moves on */}
            {autoplay && (
              <div aria-hidden="true" className="mt-6 hidden h-px w-40 bg-ink-100 lg:block">
                <span
                  key={active}
                  onAnimationEnd={() => pick((active + 1) % BARBERS.length)}
                  className="roster-fill block h-full origin-left bg-ink-950"
                  style={{ animationDuration: `${ROSTER_STEP_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                />
              </div>
            )}
          </div>

          {/* ---------- Portrait ---------- */}
          <div className="flex justify-center lg:h-full lg:min-h-0 lg:items-center lg:[container-type:size]">
            <figure className="relative w-full max-w-[400px] lg:w-[min(100cqw,calc(100cqh*0.8))]">
              <div className="relative z-10 aspect-[4/5] overflow-hidden bg-ink-50">
                {BARBERS.map((x, i) => {
                  const state = i === active ? 'in' : i === prev ? 'under' : 'out'
                  return (
                    <img
                      key={x.slug}
                      src={barberSrc(x.slug)}
                      srcSet={barberSrcSet(x.slug)}
                      sizes={BARBER_SIZES}
                      alt={i === active ? x.alt : ''}
                      aria-hidden={i !== active}
                      width="720"
                      height="900"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover ${
                        state === 'in'
                          ? 'z-20 [clip-path:inset(0_0_0_0)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]'
                          : state === 'under'
                            ? 'z-10 [clip-path:inset(0_0_0_0)]'
                            : 'z-0 [clip-path:inset(100%_0_0_0)]'
                      }`}
                    />
                  )
                })}
              </div>
            </figure>
          </div>

          {/* ---------- Stats ---------- */}
          <div id="roster-card" aria-live="polite">
            <div key={active} className="v2-in">
              <p className="text-[11px] tracking-[0.22em] text-ink-500 uppercase">
                {b.role} <span className="mx-1.5 text-ink-300">·</span> {b.years} yrs
              </p>
              <h3 className="mt-2 font-display text-[2.2rem] leading-none font-medium text-ink-950 lg:short:text-[1.9rem]">
                {b.first} <em>{b.last}</em>
              </h3>
            </div>

            <ul className="mt-7 space-y-4 lg:short:mt-5 lg:short:space-y-3">
              {b.stats.map((s) => (
                <li key={s.label} className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-4">
                  <span className="text-[11px] tracking-[0.16em] text-ink-500 uppercase">{s.label}</span>
                  <span className="h-[3px] bg-ink-100">
                    <span
                      className="block h-full bg-ink-950 transition-[width] duration-700 ease-out"
                      style={{ width: `${s.value}%` }}
                    />
                  </span>
                  <span className="text-right font-display text-[1.3rem] leading-none text-ink-950 tabular-nums">{s.value}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid grid-cols-2 border-y border-ink-100 py-4 lg:short:mt-5 lg:short:py-3">
              <div>
                <dt className="text-[10px] tracking-[0.2em] text-ink-500 uppercase">Cuts done</dt>
                <dd className="mt-1 font-display text-[1.9rem] leading-none font-medium text-ink-950">{b.cuts}</dd>
              </div>
              <div className="border-l border-ink-100 pl-6">
                <dt className="text-[10px] tracking-[0.2em] text-ink-500 uppercase">Rating</dt>
                <dd className="mt-1 font-display text-[1.9rem] leading-none font-medium text-ink-950">
                  {b.rating}
                  <span className="ml-1 text-[1.1rem] text-signal-500">★</span>
                </dd>
              </div>
            </dl>

            <blockquote key={`q-${active}`} className="v2-in mt-6 lg:short:mt-4">
              <p className="font-display text-[1.35rem] leading-snug text-ink-950 italic lg:short:text-[1.2rem]">“{b.quote}”</p>
            </blockquote>

            <div className="mt-6 flex gap-2 lg:short:mt-4">
              <a
                href={`#${SECTION_IDS.booking}`}
                className="group inline-flex h-12 flex-1 items-center justify-center gap-3 bg-ink-950 px-6 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-signal-500 sm:flex-none"
              >
                Book with {b.first}
                <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappLink(`Hi ${SALON.name}, I'd like to book a slot with ${b.first}.`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ask for ${b.first} on WhatsApp`}
                className="grid size-12 shrink-0 place-items-center border border-ink-950 text-ink-950 transition-colors hover:bg-ink-950 hover:text-white"
              >
                <IconWhatsApp className="size-5" />
              </a>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-ink-500">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Next free chair: <span className="text-ink-950">{nextSlot(b.slug)}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BarberRoster
