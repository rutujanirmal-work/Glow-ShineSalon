// Version 2, section 6: "The Five Senses". The studio shown through what a
// guest sees, hears, smells, tastes and feels: five tall columns, each a
// photo, most with one small live detail on it (a second view, a playing
// track, the drinks on offer, the towel's warmth). On a phone the
// columns become a swipeable row.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { PLAYLIST, SENSES, SENSE_SIZES, TRACK_MS, senseSrc, senseSrcSet } from '../constants/sensesContent'
import { IconArrow } from './V2Icons'

const pad = (n) => String(n + 1).padStart(2, '0')

function Photo({ slug, alt, className = '' }) {
  return (
    <img
      src={senseSrc(slug)}
      srcSet={senseSrcSet(slug)}
      sizes={SENSE_SIZES}
      alt={alt}
      width="640"
      height="800"
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  )
}

// ---------- The live detail on each photo ----------
function NowPlaying({ track }) {
  const t = PLAYLIST[track]
  return (
    <div className="absolute inset-x-3 bottom-3 bg-white/95 p-3 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[9px] tracking-[0.18em] text-ink-500 uppercase">
          <span className="size-1.5 animate-pulse rounded-full bg-signal-500" />
          Now playing
        </span>
        <span aria-hidden="true" className="flex h-3.5 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="senses-eq w-[3px] bg-ink-950" style={{ animationDelay: `${i * -0.27}s` }} />
          ))}
        </span>
      </div>
      <p key={track} className="v2-in mt-1.5 truncate font-display text-[1.1rem] leading-tight text-ink-950 italic">
        {t.title}
      </p>
      <p className="text-[10px] text-ink-500">{t.artist}</p>
      <span aria-hidden="true" className="mt-2 block h-[2px] bg-ink-100">
        <span key={track} className="roster-fill block h-full origin-left bg-ink-950" style={{ animationDuration: `${TRACK_MS}ms` }} />
      </span>
    </div>
  )
}

function Drinks({ drinks, on }) {
  return (
    <div className="absolute inset-x-3 bottom-3 bg-white/95 p-3 backdrop-blur-sm">
      <p className="text-[9px] tracking-[0.18em] text-signal-500 uppercase">On the house</p>
      <ul className="mt-1.5 space-y-0.5">
        {drinks.map((d, i) => (
          <li
            key={d}
            className={`flex items-center gap-2 font-display text-[1.05rem] leading-snug transition-colors duration-500 ${
              i === on ? 'text-ink-950 italic' : 'text-ink-300'
            }`}
          >
            <span className={`h-px transition-[width,background-color] duration-500 ${i === on ? 'w-4 bg-ink-950' : 'w-2 bg-ink-300'}`} />
            {d}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Warmth({ temp }) {
  return (
    <>
      <span aria-hidden="true" className="senses-glow absolute inset-0 bg-[radial-gradient(circle_at_50%_75%,rgb(255_120_60/0.45),transparent_60%)]" />
      <span className="absolute bottom-3 left-3 bg-white/95 px-3 py-2 backdrop-blur-sm">
        <span className="block text-[9px] tracking-[0.18em] text-ink-500 uppercase">Towel temp</span>
        <span className="font-display text-[1.8rem] leading-none text-ink-950 tabular-nums">
          {temp}
          <span className="text-signal-500">°</span>C
        </span>
      </span>
    </>
  )
}

function FiveSenses() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [seen, setSeen] = useState(false)
  const [track, setTrack] = useState(0)
  const [drink, setDrink] = useState(0)
  const touch = SENSES.find((s) => s.id === 'touch')
  const taste = SENSES.find((s) => s.id === 'taste')
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [temp, setTemp] = useState(() => (reduced ? touch.temp : 24))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Track and drink cycle only while the section is on screen.
  useEffect(() => {
    if (!inView) return
    const a = setInterval(() => setTrack((t) => (t + 1) % PLAYLIST.length), TRACK_MS)
    const b = setInterval(() => setDrink((d) => (d + 1) % taste.drinks.length), 2200)
    return () => {
      clearInterval(a)
      clearInterval(b)
    }
  }, [inView, taste.drinks.length])

  // The towel warms up once, the first time the section shows.
  useEffect(() => {
    if (!seen || reduced) return
    const t = setInterval(() => {
      setTemp((v) => {
        if (v >= touch.temp) {
          clearInterval(t)
          return v
        }
        return v + 1
      })
    }, 70)
    return () => clearInterval(t)
  }, [seen, reduced, touch.temp])

  const live = (s) => {
    if (s.id === 'hear') return <NowPlaying track={track} />
    if (s.id === 'taste') return <Drinks drinks={s.drinks} on={drink} />
    if (s.id === 'touch') return <Warmth temp={temp} />
    return null
  }

  return (
    <section
      ref={ref}
      id={SECTION_IDS.ambience}
      aria-labelledby="senses-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
              <span className="h-px w-7 bg-ink-950" />
              06 · The studio
            </p>
            <h2
              id="senses-title"
              className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
            >
              Every visit, <em className="font-semibold">all five</em>
              <span className="text-signal-500">.</span>
            </h2>
          </div>
          <a
            href={`#${SECTION_IDS.booking}`}
            className="group inline-flex items-center gap-3 border-b border-ink-950 pb-1 text-[11px] font-medium tracking-[0.2em] text-ink-950 uppercase"
          >
            Come feel it
            <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-7 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 lg:short:mt-5">
          {SENSES.map((s, i) => (
            <li key={s.id} className="group flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col lg:w-auto lg:max-w-none lg:min-h-0">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-50 lg:aspect-auto lg:min-h-0 lg:flex-1">
                <Photo slug={s.photo} alt={s.alt} className="transition-transform duration-700 group-hover:scale-[1.04]" />
                {s.photoAlt && (
                  <Photo slug={s.photoAlt} alt="" className="opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                )}
                {live(s)}
              </div>
              <div className="pt-4 lg:short:pt-3">
                <p className="flex items-baseline gap-2.5">
                  <span className="text-[10px] tracking-[0.16em] text-signal-500 tabular-nums">{pad(i)}</span>
                  <span className="font-display text-[2rem] leading-none font-medium text-ink-950 italic lg:short:text-[1.7rem]">
                    {s.word}
                  </span>
                </p>
                <p className="mt-2 font-display text-[1.1rem] leading-snug text-ink-950">{s.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-500 lg:short:hidden">{s.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FiveSenses
