// Version 1 hero, "The Glow Mirror": a gold vanity mirror with glowing bulbs.
// The same model appears in four looks; chips under the mirror switch the
// look (with a gold shimmer sweep), and the looks also play on their own
// until the visitor takes over. On desktop the mirror tilts with the mouse.
//
// Performance: the first look is preloaded in index.html and painted in the
// first frame; the other three only download after the page has loaded.
// Animations are CSS (no animation library in the hero).
import { useCallback, useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import {
  HERO_AUTOPLAY_MS,
  HERO_LOOKS,
  HERO_SIZES,
  HERO_TRUST,
  heroSrcSet,
} from '../constants/heroContent'
import { IconArrow, IconWhatsApp } from './V1Icons'

// Bulb positions (percent of the frame box, which is about 2:3). The top is a
// half circle whose radius is half the width, i.e. a third of the height, so
// arc bulbs follow that curve and side bulbs run down the straight edges.
const ARC_R = 1 / 3 // arc radius as a share of the height
const BULBS = [
  ...[168, 140, 115, 90, 65, 40, 12].map((deg) => {
    const a = (deg * Math.PI) / 180
    return {
      left: `${50 + 53 * Math.cos(a)}%`,
      top: `${(ARC_R - ARC_R * 1.06 * Math.sin(a)) * 100}%`,
    }
  }),
  ...[46, 60, 74, 88].flatMap((top) => [
    { left: '-3%', top: `${top}%` },
    { left: '103%', top: `${top}%` },
  ]),
]

// True once the visitor moves, scrolls, taps or types (or after 8s), so the
// looks don't start cycling while the page is still settling.
function useEngaged() {
  const [engaged, setEngaged] = useState(false)
  useEffect(() => {
    const events = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart']
    const go = () => setEngaged(true)
    const t = setTimeout(go, 8000)
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
    return () => {
      clearTimeout(t)
      events.forEach((e) => window.removeEventListener(e, go))
    }
  }, [])
  return engaged
}

function useAfterLoad() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const go = () => setTimeout(() => setReady(true), 300)
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => window.removeEventListener('load', go)
  }, [])
  return ready
}

function HeroGlowMirror() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [sweep, setSweep] = useState(0) // bumps to replay the shimmer
  const restLoaded = useAfterLoad()
  const engaged = useEngaged()
  const tiltRef = useRef(null)
  const look = HERO_LOOKS[active]

  const show = useCallback((i) => {
    setActive(i)
    setSweep((s) => s + 1)
  }, [])

  // Auto-play the looks until the visitor picks one; resume 12s later.
  useEffect(() => {
    if (!restLoaded || !engaged) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!auto) {
      const t = setTimeout(() => setAuto(true), 12000)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => show((active + 1) % HERO_LOOKS.length), HERO_AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [active, auto, restLoaded, engaged, show])

  const pick = (i) => {
    setAuto(false)
    if (i !== active) show(i)
  }

  // Mirror tilt follows the pointer (desktop mouse only).
  useEffect(() => {
    const el = tiltRef.current
    const fine = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!el || !fine.matches) return
    const section = el.closest('section')
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(1400px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      el.style.transform = ''
    }
    section.addEventListener('pointermove', move)
    section.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
    }
  }, [])

  // Arrow keys move between the look chips (they act as a tab list).
  const onChipKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + HERO_LOOKS.length) % HERO_LOOKS.length
    pick(next)
    e.currentTarget.parentElement.children[next]?.focus()
  }

  return (
    <section
      aria-label="Glow & Shine Salon"
      className="relative isolate overflow-hidden bg-noir-950 pt-24 pb-14 lg:flex lg:min-h-svh lg:items-center lg:pt-24 lg:pb-10"
    >
      {/* Background: blurred salon interior + warm vignette */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {restLoaded && (
          <img
            src="/v1/hero/interior-1600.webp"
            srcSet="/v1/hero/interior-960.webp 960w, /v1/hero/interior-1600.webp 1600w"
            sizes="100vw"
            alt=""
            decoding="async"
            className="h-full w-full scale-105 object-cover opacity-0 transition-opacity duration-700 [&.in]:opacity-45"
            onLoad={(e) => e.currentTarget.classList.add('in')}
            onError={(e) => e.currentTarget.remove()}
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgb(217_173_98/0.22),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgb(217_154_140/0.14),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir-950/70 via-noir-950/30 to-noir-950" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* ---------- Copy ---------- */}
        {/* On phones this column "dissolves" (contents) so the headline sits
            above the mirror and the rest of the copy below it. */}
        <div className="text-center max-lg:contents lg:order-1 lg:text-left">
          <p className="rise flex items-center justify-center gap-3 max-lg:order-1 text-[11px] font-medium tracking-[0.38em] text-gold-300 uppercase lg:justify-start">
            <span className="h-px w-8 bg-gold-400/70" />
            Luxury salon for her
          </p>

          <h1 className="rise mt-4 max-lg:order-2 lg:mt-5 font-display text-[3.1rem] leading-[0.95] font-medium text-cream-50 [animation-delay:80ms] sm:text-7xl xl:text-[5.6rem] lg:short:mt-3 lg:short:text-[4.2rem]">
            Where every
            <br />
            woman <em className="text-foil pr-2 font-semibold">glows.</em>
          </h1>

          <p className="rise mx-auto mt-6 max-lg:order-4 lg:short:mt-4 max-w-md text-[15px] leading-relaxed text-cream-300 [animation-delay:160ms] sm:text-base lg:mx-0">
            Couture colour, glass-shine smoothing, bridal artistry and skin rituals, crafted by
            master artists at {SALON.fullName}.
          </p>

          <div className="rise mt-8 max-lg:order-5 lg:short:mt-6 flex flex-col items-center gap-3 [animation-delay:240ms] sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={`#${SECTION_IDS.booking}`}
              className="group inline-flex h-13 items-center gap-3 rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400 px-8 text-sm font-semibold tracking-wide text-noir-950 shadow-[0_10px_40px_-10px_rgb(217_173_98/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Book your glow
              <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink(`Hi ${SALON.fullName}, I'd like to book the ${look.title}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center gap-2.5 rounded-full border border-cream-50/20 px-7 text-sm font-medium text-cream-50 bg-noir-950/30 transition-colors hover:border-gold-400/70 hover:text-gold-100"
            >
              <IconWhatsApp className="size-4.5 text-[#5ad37c]" />
              Ask on WhatsApp
            </a>
          </div>

          <dl className="rise mt-11 max-lg:order-6 lg:short:mt-7 lg:short:pt-4 grid grid-cols-3 divide-x divide-cream-50/10 border-t border-cream-50/10 pt-6 [animation-delay:320ms] lg:max-w-lg">
            {HERO_TRUST.map((t) => (
              <div key={t.label} className="px-2 first:pl-0 lg:px-5">
                <dt className="sr-only">{t.label}</dt>
                <dd className="font-display text-3xl font-semibold text-gold-300 sm:text-4xl">{t.value}</dd>
                <dd className="mt-1 text-[11px] tracking-[0.18em] text-cream-300 uppercase">{t.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- The mirror ---------- */}
        <div className="mt-10 flex flex-col items-center max-lg:order-3 lg:order-2 lg:mt-0">
          <div
            ref={tiltRef}
            className="relative w-[min(68vw,430px)] transition-transform duration-500 ease-out md:w-[min(36vw,430px)] lg:w-[min(36vw,430px,calc((100svh-13rem)*0.64))]"
          >
            {/* glow behind the mirror */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(236_201_138/0.24),rgb(236_201_138/0.08)_60%,transparent)]"
            />

            {/* frame */}
            <div className="relative rounded-t-[999px] rounded-b-[28px] bg-gradient-to-br from-gold-300 via-gold-600 to-gold-300 p-[7px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
              <div className="rounded-t-[999px] rounded-b-[22px] bg-noir-950 p-[5px]">
                <div className="relative aspect-[2/3] overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-noir-900">
                  {HERO_LOOKS.map((l, i) => {
                    const first = i === 0
                    if (!first && !(restLoaded && (engaged || !auto))) return null
                    return (
                      <img
                        key={l.slug}
                        src={`/v1/hero/${l.slug}-720.webp`}
                        srcSet={heroSrcSet(l.slug)}
                        sizes={HERO_SIZES}
                        alt={i === active ? l.alt : ''}
                        aria-hidden={i !== active}
                        width="1024"
                        height="1536"
                        fetchPriority={first ? 'high' : 'low'}
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out ${
                          i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                        }`}
                      />
                    )
                  })}

                  {/* glass reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.10)_0%,transparent_32%,transparent_70%,rgb(255_235_200/0.06)_100%)]"
                  />
                  {/* gold shimmer on change */}
                  {sweep > 0 && (
                    <div
                      key={sweep}
                      aria-hidden="true"
                      className="shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-gold-100/45 to-transparent mix-blend-screen"
                    />
                  )}

                  {/* look tag */}
                  <div className="@container absolute inset-x-2.5 bottom-2.5 rounded-2xl border border-cream-50/15 bg-noir-950/75">
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 @[300px]:px-4 @[300px]:py-3">
                    <div aria-live="polite" className="min-w-0">
                      <p className="truncate font-display text-lg leading-tight font-semibold text-cream-50 @[300px]:text-xl">
                        {look.title}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] tracking-[0.12em] text-gold-300 uppercase @[300px]:text-[11px]">
                        {look.meta}
                      </p>
                    </div>
                    <p className="hidden shrink-0 font-display text-sm text-cream-300 tabular-nums @[300px]:block">
                      <span className="text-lg text-gold-300">0{active + 1}</span> / 0{HERO_LOOKS.length}
                    </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* vanity bulbs */}
            {BULBS.map((b, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="bulb absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff3d6] sm:size-3"
                style={{ left: b.left, top: b.top, animationDelay: `${(i * 0.37) % 3.2}s` }}
              />
            ))}
          </div>

          {/* look chips */}
          <div
            role="tablist"
            aria-label="Choose a look"
            className="mt-8 flex max-w-full flex-wrap justify-center gap-2 lg:mt-6"
          >
            {HERO_LOOKS.map((l, i) => {
              const on = i === active
              return (
                <button
                  key={l.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  onKeyDown={onChipKey}
                  className={`relative overflow-hidden rounded-full border px-4 py-2 text-[12.5px] font-medium tracking-wide transition-colors sm:px-5 ${
                    on
                      ? 'border-gold-400 bg-gold-400/15 text-gold-100'
                      : 'border-cream-50/15 text-cream-300 hover:border-gold-400/50 hover:text-cream-50'
                  }`}
                >
                  {l.chip}
                  {on && auto && restLoaded && (
                    <span
                      key={`p-${active}-${sweep}`}
                      aria-hidden="true"
                      className="chip-progress absolute inset-x-0 bottom-0 h-[2px] bg-gold-300"
                      style={{ '--dur': `${HERO_AUTOPLAY_MS}ms` }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroGlowMirror
