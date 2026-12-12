// Version 1, section 3: "The Reveal Studio". A before/after frame with a
// gold scissors handle: drag (or arrow keys) to compare. The first time the
// section comes into view, and on every story change, the handle sweeps by
// itself so visitors see what to do. Fits one screen on desktop.
import { useCallback, useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { REVEAL_SIZES, REVEAL_STORIES, revealSrcSet } from '../constants/revealContent'
import { IconWhatsApp } from './V1Icons'

function IconScissors(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.6 7.6 20 18M8.6 16.4 20 6" strokeLinecap="round" />
    </svg>
  )
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function RevealStudio() {
  const [active, setActive] = useState(0)
  const [pos, setPos] = useState(50) // % from the left where "after" begins
  const frameRef = useRef(null)
  const rafRef = useRef(0)
  const touchedRef = useRef(false)
  const story = REVEAL_STORIES[active]

  const stopSweep = () => cancelAnimationFrame(rafRef.current)

  // Handle sweeps 92% → 8% → 50%: a quick show of before, then after.
  const sweep = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    stopSweep()
    const keys = [
      [0, 92],
      [700, 92],
      [1700, 8],
      [2500, 50],
    ]
    const start = performance.now()
    const tick = (now) => {
      const t = now - start
      let i = keys.findIndex(([at]) => at > t)
      if (i === -1) {
        setPos(50)
        return
      }
      if (i === 0) i = 1
      const [t0, v0] = keys[i - 1]
      const [t1, v1] = keys[i]
      setPos(v0 + (v1 - v0) * ease((t - t0) / (t1 - t0)))
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  // First sweep when the frame scrolls into view.
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !touchedRef.current) {
          sweep()
          io.disconnect()
        }
      },
      { threshold: 0.55 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stopSweep()
    }
  }, [sweep])

  const pick = (i) => {
    if (i === active) return
    setActive(i)
    setPos(92)
    sweep()
  }

  const fromPointer = (clientX) => {
    const r = frameRef.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  const onPointerDown = (e) => {
    touchedRef.current = true
    stopSweep()
    e.currentTarget.setPointerCapture(e.pointerId)
    fromPointer(e.clientX)
  }
  const onPointerMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e.clientX)
  }

  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 4
    const map = { ArrowLeft: -step, ArrowRight: step, Home: -100, End: 100 }
    if (!(e.key in map)) return
    e.preventDefault()
    touchedRef.current = true
    stopSweep()
    setPos((p) => Math.min(100, Math.max(0, p + map[e.key])))
  }

  const bookText = `Hi ${SALON.fullName}, I'd love the "${story.to}" look (${story.service}). Can I book a consultation?`

  return (
    <section
      id={SECTION_IDS.transformations}
      aria-labelledby="reveal-title"
      className="relative overflow-hidden bg-noir-950 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-7"
    >
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Heading: outline "Before" / gold slash / solid "After" */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="reveal-title"
            className="flex items-baseline gap-3 font-display text-[3.2rem] leading-none font-semibold sm:text-7xl lg:text-[4.2rem]"
          >
            <span className="text-transparent [-webkit-text-stroke:1.2px_var(--color-cream-300)]">Before</span>
            <span className="text-foil text-[0.9em] font-light italic">/</span>
            <span className="text-foil">After</span>
          </h2>
          <p className="text-[11px] tracking-[0.34em] text-cream-300 uppercase sm:pb-2">
            Real clients · Real results · <span className="text-gold-300">Unfiltered</span>
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:mt-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[250px_minmax(0,1fr)_280px] lg:gap-8 xl:grid-cols-[270px_minmax(0,1fr)_300px]">
          {/* ---------- Stories ---------- */}
          <div
            role="tablist"
            aria-label="Transformations"
            className="-mx-5 flex gap-3 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:justify-center lg:overflow-visible lg:px-0"
          >
            {REVEAL_STORIES.map((s, i) => {
              const on = i === active
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  className={`group flex w-auto shrink-0 items-center gap-3 rounded-2xl border p-2 pr-4 text-left transition-all duration-300 lg:w-auto ${
                    on
                      ? 'border-gold-400/60 bg-gold-400/10'
                      : 'border-cream-50/10 hover:border-gold-400/35 hover:bg-cream-50/[0.03]'
                  }`}
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-noir-800">
                    <img
                      src={`/v1/reveal/${s.slug}-after-480.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width="56"
                      height="56"
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.15rem] whitespace-nowrap lg:truncate leading-tight text-cream-50">
                      {s.from} <span className="text-gold-400">→</span> {s.to}
                    </span>
                    <span className="mt-0.5 block text-[11px] tracking-[0.14em] text-cream-300 uppercase">
                      {s.client}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* ---------- Reveal frame ---------- */}
          <div className="flex min-h-0 items-center justify-center">
            <div
              ref={frameRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              className="relative aspect-[4/5] w-full max-w-[460px] cursor-ew-resize touch-pan-y overflow-hidden rounded-[26px] border border-gold-400/30 bg-noir-800 select-none lg:h-full lg:w-auto lg:max-w-full"
            >
              {/* After (base) */}
              <img
                key={`${story.slug}-a`}
                src={`/v1/reveal/${story.slug}-after-800.webp`}
                srcSet={revealSrcSet(story.slug, 'after')}
                sizes={REVEAL_SIZES}
                alt={`${story.client} after ${story.service}`}
                loading="lazy"
                decoding="async"
                draggable="false"
                width="800"
                height="1000"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Before (clipped to the left of the handle) */}
              <img
                key={`${story.slug}-b`}
                src={`/v1/reveal/${story.slug}-before-800.webp`}
                srcSet={revealSrcSet(story.slug, 'before')}
                sizes={REVEAL_SIZES}
                alt={`${story.client} before`}
                loading="lazy"
                decoding="async"
                draggable="false"
                width="800"
                height="1000"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* corner labels */}
              <span
                className="absolute top-4 left-4 rounded-full bg-noir-950/60 px-3 py-1 text-[10px] tracking-[0.3em] text-cream-50 uppercase backdrop-blur-md transition-opacity"
                style={{ opacity: pos > 18 ? 1 : 0 }}
              >
                Before
              </span>
              <span
                className="absolute top-4 right-4 rounded-full bg-gold-400/85 px-3 py-1 text-[10px] font-semibold tracking-[0.3em] text-noir-950 uppercase transition-opacity"
                style={{ opacity: pos < 82 ? 1 : 0 }}
              >
                After
              </span>

              {/* handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Drag to compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={onKey}
                className="group absolute inset-y-0 -ml-px w-0.5 bg-gradient-to-b from-gold-300/0 via-gold-300 to-gold-300/0 outline-none"
                style={{ left: `${pos}%` }}
              >
                <span className="absolute top-1/2 left-1/2 grid size-13 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold-100/70 bg-gradient-to-br from-gold-300 to-gold-600 text-noir-950 shadow-[0_0_0_6px_rgb(217_173_98/0.18),0_10px_30px_-6px_rgb(0_0_0/0.8)] transition-transform group-focus-visible:scale-110 group-active:scale-95">
                  <IconScissors className="size-5 -rotate-90" />
                </span>
              </div>

              {/* hint */}
              <span className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] tracking-[0.32em] text-cream-50/80 uppercase">
                ← Drag to reveal →
              </span>
            </div>
          </div>

          {/* ---------- Details ---------- */}
          <div key={story.slug} className="rise flex flex-col justify-center" style={{ animationDuration: '0.6s' }}>
            <p className="text-[11px] tracking-[0.3em] text-gold-300 uppercase">The look</p>
            <p className="mt-2 font-display text-[2.1rem] leading-[1.05] font-semibold text-cream-50">{story.service}</p>

            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream-50/10 bg-cream-50/10">
              {[
                ['Time', story.time],
                ['Lasts', story.lasts],
              ].map(([k, v]) => (
                <div key={k} className="bg-noir-950 p-3.5">
                  <dt className="text-[10px] tracking-[0.24em] text-cream-300 uppercase">{k}</dt>
                  <dd className="mt-1 font-display text-lg leading-tight text-cream-50">{v}</dd>
                </div>
              ))}
              <div className="col-span-2 bg-noir-950 p-3.5">
                <dt className="text-[10px] tracking-[0.24em] text-cream-300 uppercase">Artist</dt>
                <dd className="mt-1 font-display text-lg leading-tight text-cream-50">{story.artist}</dd>
              </div>
            </dl>

            <blockquote className="mt-5 border-l-2 border-gold-400/60 pl-4">
              <p className="font-display text-xl leading-snug text-cream-50 italic">“{story.quote}”</p>
              <footer className="mt-2 text-[11px] tracking-[0.18em] text-gold-300 uppercase">— {story.client}</footer>
            </blockquote>

            <a
              href={whatsappLink(bookText)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400 px-6 text-sm font-semibold text-noir-950 shadow-[0_10px_40px_-12px_rgb(217_173_98/0.7)] transition-transform hover:-translate-y-0.5"
            >
              <IconWhatsApp className="size-4" />
              Book this look
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RevealStudio
