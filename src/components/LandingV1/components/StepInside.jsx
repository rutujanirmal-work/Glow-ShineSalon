// Version 1, section 6: "Step inside". A walk through the salon, one room at
// a time. The room photo sits in an arched "doorway"; the arrows
// (or swiping) opens the new photo from the middle like double doors.
// Fits one screen on desktop.
import { useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { AMBIENCE_SIZES, ROOMS, ambienceSrcSet } from '../constants/ambienceContent'
import { IconArrow } from './V1Icons'

const pad = (n) => String(n + 1).padStart(2, '0')

function RoomPhoto({ room, className, eager }) {
  return (
    <img
      src={`/v1/ambience/${room.slug}-960.webp`}
      srcSet={ambienceSrcSet(room.slug)}
      sizes={AMBIENCE_SIZES}
      alt={room.alt}
      width="1440"
      height="960"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`absolute inset-0 size-full object-cover ${className ?? ''}`}
    />
  )
}

function StepInside() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(null)
  const touchX = useRef(null)
  const room = ROOMS[active]

  const go = (i) => {
    const next = (i + ROOMS.length) % ROOMS.length
    if (next === active) return
    setPrev(active)
    setActive(next)
  }

  const onKey = (e) => {
    if (e.target.closest('input, select, textarea')) return
    if (e.key === 'ArrowRight') go(active + 1)
    if (e.key === 'ArrowLeft') go(active - 1)
  }

  return (
    <section
      id={SECTION_IDS.ambience}
      aria-labelledby="inside-title"
      onKeyDown={onKey}
      className="relative overflow-clip bg-noir-950 py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_65%_45%,rgb(217_173_98/0.12),transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:px-10 xl:grid-cols-[minmax(0,410px)_minmax(0,1fr)]">
        {/* Left: vertical label, heading, the room's story */}
        <div className="relative lg:pl-10">
          <p
            aria-hidden="true"
            className="absolute top-1 left-0 hidden text-[11px] tracking-[0.42em] text-gold-300 uppercase [writing-mode:vertical-rl] rotate-180 lg:block"
          >
            06 · Step inside
          </p>
          <p className="text-[11px] tracking-[0.42em] text-gold-300 uppercase lg:hidden">06 · Step inside</p>
          <h2 id="inside-title" className="mt-3 font-display text-[2.6rem] leading-[0.95] font-medium sm:text-6xl lg:mt-0 lg:text-[2.9rem] xl:text-[3rem] short:lg:text-[2.6rem]">
            Where every visit <em className="text-foil block font-semibold">feels like an escape</em>
          </h2>

          <div key={room.slug} className="rise mt-7 border-l border-gold-300/40 pl-5 short:lg:mt-5" aria-live="polite">
            <p className="font-display text-sm text-cream-300 italic">
              Room {pad(active)} <span className="text-cream-300/50">/ {pad(ROOMS.length - 1)}</span>
            </p>
            <h3 className="mt-1 font-display text-[1.7rem] leading-tight short:lg:text-2xl">{room.name}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-cream-300 short:lg:text-[15px]">{room.line}</p>
            <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="How it feels">
              {room.feel.map((f) => (
                <li key={f} className="rounded-full border border-cream-50/15 px-2.5 py-1 text-[11px] tracking-[0.14em] text-cream-50 uppercase">
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center gap-3 short:lg:mt-5">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous room" className="grid size-11 place-items-center rounded-full border border-cream-50/20 transition-colors hover:border-gold-300 hover:text-gold-300">
              <IconArrow className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next room" className="grid size-11 place-items-center rounded-full border border-cream-50/20 transition-colors hover:border-gold-300 hover:text-gold-300">
              <IconArrow className="size-4" />
            </button>
          </div>
        </div>

        {/* Right: the doorway */}
        <div className="flex min-h-0 flex-col gap-4 lg:h-full lg:py-2 short:lg:gap-3">
          <div className="relative min-h-0 lg:flex-1 lg:[container-type:size]">
            <div
              className="relative mx-auto aspect-[3/2] w-full overflow-hidden rounded-t-[50%_32%] rounded-b-2xl border border-gold-300/30 bg-noir-900 shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)] lg:absolute lg:inset-x-0 lg:top-1/2 lg:w-[min(100cqw,calc((100cqh-84px)*1.5))] lg:-translate-y-1/2"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current == null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1))
                touchX.current = null
              }}
            >
              {prev != null && <RoomPhoto room={ROOMS[prev]} />}
              <RoomPhoto key={room.slug} room={room} eager={active === 0} className={prev != null ? 'doors' : ''} />
              {prev != null && <span key={`seam-${room.slug}`} aria-hidden="true" className="door-seam pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gold-100 shadow-[0_0_24px_6px_rgb(240_215_160/0.7)]" />}
              {/* Inner arch line, like a door frame */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-t-[50%_32%] rounded-b-xl border border-cream-50/25" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-noir-950/50 to-transparent" />

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default StepInside
