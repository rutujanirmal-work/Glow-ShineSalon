// Version 2, section 3: "The Cut Timeline". A haircut played like a video:
// the visitor drags a scrubber from 0 to the full time (or presses play) and
// the same client moves through three stages in the photo, with the barber's
// note for each stage. Three looks sit in tabs. The first time the section
// comes into view the timeline plays once on its own.
import { useCallback, useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import {
  LOOKS,
  PLAY_STEP_MS,
  STAGES,
  TIMELINE_SIZES,
  stageSrc,
  stageSrcSet,
} from '../constants/timelineContent'
import { IconArrow, IconWhatsApp } from './V2Icons'

const clock = (min) => `${String(Math.floor(min)).padStart(2, '0')}:${String(Math.round((min % 1) * 60) % 60).padStart(2, '0')}`

// Which stage a moment in the cut belongs to.
const stageAt = (look, min) => {
  let s = 0
  look.stages.forEach((st, i) => {
    if (min >= st.at - 0.01) s = i
  })
  return s
}

function IconPlay({ playing, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.2-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5Z" />}
    </svg>
  )
}

function CutTimeline() {
  const [lookIdx, setLookIdx] = useState(0)
  const [minute, setMinute] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const look = LOOKS[lookIdx]
  const stage = stageAt(look, minute)
  // Press and hold the photo to peek at the walk-in look.
  const [peek, setPeek] = useState(false)
  const shown = peek ? 0 : stage
  const progress = minute / look.total
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const raf = useRef(0)
  const dragging = useRef(false)

  // ---------- Play: runs the clock from where it is to the end ----------
  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current)
    setPlaying(false)
  }, [])

  const play = useCallback(
    (from) => {
      cancelAnimationFrame(raf.current)
      if (reduced) {
        setMinute(look.total)
        return
      }
      const start = from >= look.total ? 0 : from
      const duration = (PLAY_STEP_MS * STAGES.length * (look.total - start)) / look.total
      const t0 = performance.now()
      setPlaying(true)
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / duration)
        setMinute(start + (look.total - start) * k)
        if (k < 1) raf.current = requestAnimationFrame(tick)
        else setPlaying(false)
      }
      raf.current = requestAnimationFrame(tick)
    },
    [look.total, reduced],
  )
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  // Plays once on its own the first time the section is in view.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          setTimeout(() => play(0), 500)
        }
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [play])

  const pickLook = (i) => {
    stop()
    setLookIdx(i)
    setMinute(0)
    // Let the new look's photos swap in, then play it.
    setTimeout(() => play(0), 350)
  }

  const goStage = (i) => {
    stop()
    setMinute(look.stages[i].at)
  }

  // ---------- Scrubbing (mouse, touch, pen) ----------
  const minuteFromX = (clientX) => {
    const r = trackRef.current.getBoundingClientRect()
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * look.total
  }
  const onDown = (e) => {
    stop()
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setMinute(minuteFromX(e.clientX))
  }
  const onMove = (e) => dragging.current && setMinute(minuteFromX(e.clientX))
  const onUp = () => {
    if (!dragging.current) return
    dragging.current = false
    // Settle on the nearest stage, like chapter marks on a video.
    const nearest = look.stages.reduce((best, s, i) =>
      Math.abs(s.at - minute) < Math.abs(look.stages[best].at - minute) ? i : best, 0)
    setMinute(look.stages[nearest].at)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') goStage(Math.min(STAGES.length - 1, stage + 1))
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') goStage(Math.max(0, stage - 1))
    else if (e.key === 'Home') goStage(0)
    else if (e.key === 'End') goStage(STAGES.length - 1)
    else return
    e.preventDefault()
  }

  const current = look.stages[stage]

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.transformations}
      aria-labelledby="timeline-title"
      className="relative bg-ink-50 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-y-9 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto_auto_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-0">
        {/* ---------- The chair (photo) ---------- */}
        <div className="order-2 flex justify-center lg:order-none lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:h-full lg:min-h-0 lg:items-center lg:[container-type:size]">
          <figure className="relative w-full max-w-[520px] lg:w-[min(100cqw,calc(100cqh*0.8))]">
            <div
              onPointerDown={() => stage > 0 && setPeek(true)}
              onPointerUp={() => setPeek(false)}
              onPointerLeave={() => setPeek(false)}
              onPointerCancel={() => setPeek(false)}
              className="relative aspect-[4/5] cursor-pointer overflow-hidden border border-ink-100 bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)] select-none"
            >
              {STAGES.map((st, i) => (
                <img
                  key={`${look.id}-${st}`}
                  src={stageSrc(look.id, st)}
                  srcSet={stageSrcSet(look.id, st)}
                  sizes={TIMELINE_SIZES}
                  alt={i === shown ? look.stages[i].alt : ''}
                  aria-hidden={i !== shown}
                  draggable="false"
                  width="800"
                  height="1000"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-out ${
                    i === shown ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
                  }`}
                />
              ))}

              {/* Running clock */}
              <span className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 px-3 py-1.5 text-[11px] tracking-[0.14em] text-ink-950 tabular-nums backdrop-blur-sm">
                <span className={`size-1.5 rounded-full ${playing ? 'animate-pulse bg-signal-500' : 'bg-ink-300'}`} />
                {clock(minute)} <span className="text-ink-300">/</span> {clock(look.total)}
              </span>

              {/* Stage caption */}
              <span className="absolute right-4 bottom-5 left-4 flex items-end justify-between gap-4">
                <span key={`${look.id}-${stage}`} className="v2-in bg-white/92 px-4 py-2.5 backdrop-blur-sm">
                  <span className="block font-display text-[13px] text-ink-500 italic">
                    Stage {String(stage + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}
                  </span>
                  <span className="block font-display text-[1.45rem] leading-tight font-medium text-ink-950">{current.title}</span>
                </span>
              </span>

              {/* Progress along the bottom edge */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-ink-950/10">
                <span className="block h-full origin-left bg-signal-500" style={{ transform: `scaleX(${progress})` }} />
              </span>
            </div>
          </figure>
        </div>

        {/* ---------- Heading ---------- */}
        <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-2">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
            <span className="h-px w-7 bg-ink-950" />
            03 · Transformations
          </p>
          <h2
            id="timeline-title"
            className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
          >
            Watch the <em className="font-semibold">cut</em> happen<span className="text-signal-500">.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-700 lg:short:hidden">
            Real chairs, real time. Drag the timeline or press play to see a cut come together.
          </p>
        </div>

        {/* ---------- Controls + story ---------- */}
        <div className="order-3 lg:order-none lg:col-start-2 lg:row-start-3">
          {/* Looks */}
          <div role="tablist" aria-label="Transformations" className="flex border-b border-ink-100 lg:mt-7 lg:short:mt-5">
            {LOOKS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={i === lookIdx}
                onClick={() => i !== lookIdx && pickLook(i)}
                className={`relative -mb-px flex-1 border-b-2 px-1 pb-3 text-left font-display text-[1.15rem] whitespace-nowrap transition-colors sm:flex-none sm:px-2 sm:pr-8 sm:text-[1.4rem] ${
                  i === lookIdx ? 'border-signal-500 text-ink-950' : 'border-transparent text-ink-300 hover:text-ink-700'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Scrubber */}
          <div className="mt-8 flex items-center gap-5 lg:short:mt-6">
            <button
              type="button"
              onClick={() => (playing ? stop() : play(minute))}
              aria-label={playing ? 'Pause the timeline' : 'Play the timeline'}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-ink-950 text-white transition-[background-color,scale] hover:scale-105 hover:bg-signal-500"
            >
              <IconPlay playing={playing} className="size-4.5" />
            </button>

            <div className="relative flex-1 pt-1 pb-9">
              <div
                ref={trackRef}
                role="slider"
                tabIndex={0}
                aria-label="Haircut timeline"
                aria-valuemin={0}
                aria-valuemax={look.total}
                aria-valuenow={Math.round(minute)}
                aria-valuetext={`${Math.round(minute)} minutes, ${current.title}`}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onKeyDown={onKey}
                className="relative h-6 cursor-pointer touch-none outline-none focus-visible:ring-2 focus-visible:ring-ink-950/30"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-ink-100" />
                <span
                  className="absolute top-1/2 left-0 h-[2px] w-full origin-left -translate-y-1/2 bg-ink-950"
                  style={{ transform: `translateY(-50%) scaleX(${progress})` }}
                />
                {look.stages.map((s, i) => (
                  <span
                    key={s.at}
                    className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors ${
                      i <= stage ? 'border-ink-950 bg-ink-950' : 'border-ink-300 bg-white'
                    }`}
                    style={{ left: `${(s.at / look.total) * 100}%` }}
                  />
                ))}
                {/* Handle */}
                <span
                  className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-signal-500 shadow-[0_2px_10px_rgb(215_20_30/0.45)]"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>
              {/* Stage marks (also buttons) */}
              {look.stages.map((s, i) => (
                <button
                  key={s.at}
                  type="button"
                  onClick={() => goStage(i)}
                  className={`absolute bottom-0 text-[10px] tracking-[0.16em] whitespace-nowrap uppercase transition-colors ${
                    i === stage ? 'text-ink-950' : 'text-ink-500 hover:text-ink-950'
                  } ${i === 0 ? '' : i === look.stages.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
                  style={{ left: `${(s.at / look.total) * 100}%` }}
                >
                  {s.at} min<span className="hidden sm:inline"> · {s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Barber's note */}
          <blockquote
            key={`${look.id}-${stage}`}
            className="v2-in mt-5 min-h-[5.5rem] border-l-2 border-signal-500 pl-5 lg:short:mt-3 lg:short:min-h-[4.5rem]"
          >
            <p className="font-display text-[1.35rem] leading-snug text-ink-950 italic sm:text-[1.5rem] lg:short:text-[1.3rem]">
              “{current.note}”
            </p>
            <footer className="mt-2 text-[11px] tracking-[0.18em] text-ink-500 uppercase">
              {look.barber} · {look.role}
            </footer>
          </blockquote>

          {/* Cut details + actions */}
          <div className="mt-7 flex flex-col gap-5 border-t border-ink-950 pt-5 sm:flex-row sm:items-center sm:justify-between lg:short:mt-5 lg:short:pt-4">
            <dl className="flex gap-8">
              <div>
                <dt className="text-[10px] tracking-[0.2em] text-ink-500 uppercase">Time</dt>
                <dd className="mt-1 font-display text-[1.6rem] leading-none font-medium text-ink-950">{look.total} min</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.2em] text-ink-500 uppercase">Price</dt>
                <dd className="mt-1 font-display text-[1.6rem] leading-none font-medium text-ink-950">{look.price}</dd>
              </div>
            </dl>
            <div className="flex gap-2">
              <a
                href={`#${SECTION_IDS.booking}`}
                className="group inline-flex h-12 flex-1 items-center justify-center gap-3 bg-ink-950 px-6 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-signal-500 sm:flex-none"
              >
                Get this cut
                <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappLink(`Hi ${SALON.name}, I'd like the ${look.label.toLowerCase()} with ${look.barber}.`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ask about the ${look.label.toLowerCase()} on WhatsApp`}
                className="grid size-12 shrink-0 place-items-center border border-ink-950 text-ink-950 transition-colors hover:bg-ink-950 hover:text-white"
              >
                <IconWhatsApp className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CutTimeline
