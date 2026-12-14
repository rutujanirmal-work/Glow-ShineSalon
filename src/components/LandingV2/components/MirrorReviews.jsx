// Version 2, section 9: "The Mirror". Reviews shown in a barber's arched
// mirror: the client's finished look fills the glass and their review is
// written across the fogged bottom of it, letter by letter, as if traced
// with a finger. Round thumbnails switch clients; it moves on by itself
// while on screen (paused on hover). Names and lines are demo placeholders;
// photos reuse the V2 menu and timeline shots.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { IconArrow } from './V2Icons'

const REVIEWS = [
  { name: 'Aditya K.', cut: 'Skin fade', barber: 'Arjun', src: '/v2/timeline/fade-final', w: [480, 800], line: 'Best fade in Pune. Not even close.', since: 'Client since 2021' },
  { name: 'Faisal R.', cut: 'Beard sculpt', barber: 'Kabir', src: '/v2/timeline/beard-final', w: [480, 800], line: 'Kabir drew my beard line better than I ever could.', since: 'Client since 2022' },
  { name: 'Rohan D.', cut: 'Textured crop', barber: 'Rehan', src: '/v2/timeline/crop-final', w: [480, 800], line: 'Walked in for a trim, walked out a new man.', since: 'Client since 2023' },
  { name: 'Siddharth P.', cut: 'Hair colour', barber: 'Vikram', src: '/v2/services/colour', w: [360, 640], line: 'Colour looks natural even after a month.', since: 'Client since 2020' },
  { name: 'Karan M.', cut: 'Wedding-day look', barber: 'Vikram', src: '/v2/services/groom', w: [360, 640], line: 'Every wedding photo, my hair was perfect.', since: 'Groom, Feb 2026' },
]
// What reviews mention most (demo counts).
const TALK = [
  ['Sharp fades', 412],
  ['Spotless tools', 286],
  ['On time', 241],
  ['Fair prices', 198],
]
const TYPE_MS = 38
const HOLD_MS = 4200
const srcSet = (r) => r.w.map((w) => `${r.src}-${w}.webp ${w}w`).join(', ')

function MirrorReviews() {
  const ref = useRef(null)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [active, setActive] = useState(0)
  const [typed, setTyped] = useState(0)
  const [inView, setInView] = useState(false)
  const [hover, setHover] = useState(false)
  const r = REVIEWS[active]
  const shown = reduced ? r.line.length : typed

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Write the line, hold, then move to the next client.
  useEffect(() => {
    if (!inView || reduced) return
    if (typed < r.line.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS)
      return () => clearTimeout(t)
    }
    if (hover) return
    const t = setTimeout(() => {
      setTyped(0)
      setActive((a) => (a + 1) % REVIEWS.length)
    }, HOLD_MS)
    return () => clearTimeout(t)
  }, [inView, reduced, typed, hover, r.line.length])

  const pick = (i) => {
    setTyped(0)
    setActive((i + REVIEWS.length) % REVIEWS.length)
  }

  return (
    <section
      ref={ref}
      id={SECTION_IDS.reviews}
      aria-labelledby="mirror-title"
      className="relative bg-ink-50 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_auto] lg:gap-16">
        {/* Words */}
        <div className="flex min-w-0 flex-col">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
            <span className="h-px w-7 bg-ink-950" />
            09 · Reviews
          </p>
          <h2
            id="mirror-title"
            className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
          >
            Ask the <em className="font-semibold">mirror</em>
            <span className="text-signal-500">.</span>
          </h2>
          <p className="mt-4 flex items-center gap-3 text-[13px] text-ink-700">
            <span className="font-display text-[1.9rem] leading-none text-ink-950">4.9</span>
            <span className="text-signal-500" aria-hidden="true">★★★★★</span>
            <span className="text-ink-500">1,240 Google reviews</span>
          </p>

          {/* What reviews mention most */}
          <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-ink-100 lg:mt-7 lg:short:mt-5">
            {TALK.map(([word, n]) => (
              <li key={word} className="flex items-baseline justify-between gap-3 border-b border-ink-100 py-3 lg:short:py-2">
                <span className="font-display text-[1.25rem] text-ink-950 italic">{word}</span>
                <span className="text-[11px] tracking-[0.14em] text-ink-500 uppercase">{n} mentions</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-ink-950 pt-6 lg:mt-auto lg:short:mt-5 lg:short:pt-4" aria-live="polite">
            <p className="text-[11px] tracking-[0.24em] text-ink-500 uppercase">
              {String(active + 1).padStart(2, '0')} / {String(REVIEWS.length).padStart(2, '0')}
            </p>
            <p className="mt-3 font-display text-[2rem] leading-none font-medium text-ink-950 lg:short:text-[1.7rem]">{r.name}</p>
            <p className="mt-2 text-[13px] text-ink-700">
              {r.cut} with {r.barber} <span className="text-ink-300">·</span> <span className="text-ink-500">{r.since}</span>
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3 lg:short:mt-4">
            {REVIEWS.map((x, i) => (
              <button
                key={x.name}
                type="button"
                onClick={() => pick(i)}
                aria-label={`Review by ${x.name}`}
                aria-pressed={i === active}
                className={`size-11 shrink-0 overflow-hidden rounded-full sm:size-12 ring-offset-2 ring-offset-ink-50 transition-[box-shadow,opacity] lg:short:size-10 ${
                  i === active ? 'ring-2 ring-ink-950' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={`${x.src}-${x.w[0]}.webp`} alt="" width="48" height="48" loading="lazy" decoding="async" className="size-full object-cover object-top" />
              </button>
            ))}
            <span className="ml-auto hidden gap-2 sm:flex">
              <button type="button" onClick={() => pick(active - 1)} aria-label="Previous review" className="grid size-11 place-items-center border border-ink-950 transition-colors hover:bg-ink-950 hover:text-white">
                <IconArrow className="size-4 rotate-180" />
              </button>
              <button type="button" onClick={() => pick(active + 1)} aria-label="Next review" className="grid size-11 place-items-center border border-ink-950 transition-colors hover:bg-ink-950 hover:text-white">
                <IconArrow className="size-4" />
              </button>
            </span>
          </div>
        </div>

        {/* Mirror */}
        <figure
          className="relative mx-auto aspect-[4/5] w-full max-w-[440px] lg:h-full lg:w-auto lg:max-w-full lg:justify-self-end"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {/* Frame */}
          <div className="absolute inset-0 rounded-t-full bg-ink-950 p-2.5 shadow-[0_40px_60px_-40px_rgb(0_0_0/0.6)]">
            <div className="relative size-full overflow-hidden rounded-t-full bg-ink-100">
              {REVIEWS.map((x, i) => (
                <img
                  key={x.name}
                  src={`${x.src}-${x.w[1]}.webp`}
                  srcSet={srcSet(x)}
                  sizes="(max-width: 1023px) 90vw, 480px"
                  alt={`${x.name} after a ${x.cut.toLowerCase()}`}
                  width="640"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 size-full object-cover object-top transition-[opacity,scale] duration-700 ${
                    i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              ))}
              {/* Glass sheen */}
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgb(255_255_255/0.18)_45%,transparent_55%)]" />
              {/* Fog with the written line */}
              <blockquote className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/85 via-white/60 to-transparent px-7 pt-16 pb-7 backdrop-blur-[2px] lg:short:pb-5">
                <p className="min-h-[2.3em] font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.15] font-medium text-ink-950 italic">
                  {r.line.slice(0, shown)}
                  {shown < r.line.length && <span className="ml-0.5 inline-block h-[0.9em] w-px translate-y-0.5 animate-pulse bg-ink-950" />}
                  <span className="sr-only">{r.line.slice(shown)}</span>
                </p>
              </blockquote>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}

export default MirrorReviews
