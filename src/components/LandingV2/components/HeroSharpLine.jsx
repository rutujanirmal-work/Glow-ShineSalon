// Version 2 hero, "The Sharp Line". Pure white page, a big condensed
// headline, and a portrait in a hairline frame. On
// desktop a red razor line draws across the portrait and the photo opens
// from it, top and bottom (CSS only, see .razor-line / .razor-open). The
// frame tilts a little with the mouse.
//
// Performance: the headline is text and painted in the first frame; the
// portrait is preloaded in v2.html. On phones the photo shows at once (no
// reveal), so it never holds back the LCP.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import {
  CLOSE_HOUR,
  HERO_ALT,
  HERO_SIZES,
  HERO_TAG,
  HERO_TRUST,
  OPEN_HOUR,
  QUICK_SERVICES,
  heroSrcSet,
} from '../constants/heroContent'
import { IconArrow, IconWhatsApp } from './V2Icons'

const hourLabel = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`

function HeroSharpLine() {
  const [open] = useState(() => {
    const h = new Date().getHours()
    return h >= OPEN_HOUR && h < CLOSE_HOUR
  })
  const tiltRef = useRef(null)

  // Frame tilt follows the pointer (desktop mouse only).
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
        el.style.transform = `perspective(1600px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`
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

  return (
    <section
      aria-label={`${SALON.name} men's grooming`}
      className="relative isolate overflow-hidden bg-white pt-24 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[620px] lg:flex-col lg:pt-[84px]"
    >

      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[1.2fr_0.8fr] lg:grid-rows-[minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-6 lg:short:py-4">
        {/* ---------- Copy (dissolves on phones so the photo can sit mid-way) ---------- */}
        <div className="max-lg:contents">
          <p className="v2-in order-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold tracking-[0.28em] text-ink-500 uppercase">
            <span className="flex items-center gap-3">
              <span className="h-px w-7 bg-ink-950" />
              Est. 2014 · Barbershop
            </span>
            <span className="flex items-center gap-2 border border-ink-100 bg-white px-2.5 py-1 tracking-[0.18em] text-ink-950">
              <span className={`size-1.5 rounded-full ${open ? 'animate-pulse bg-signal-500' : 'bg-ink-300'}`} />
              {open ? `Open now · till ${hourLabel(CLOSE_HOUR)}` : `Opens ${hourLabel(OPEN_HOUR)}`}
            </span>
          </p>

          <h1 className="order-2 mt-5 font-display text-[3.6rem] leading-[0.92] font-medium tracking-[-0.01em] text-ink-950 sm:text-[5.6rem] lg:mt-6 xl:text-[6.4rem] lg:short:mt-4 lg:short:text-[4.6rem]">
            <span className="block">Sharp.</span>
            <span className="block">Clean.</span>
            <span className="relative inline-block pr-2 pb-2 font-semibold italic">
              Every time.
              <span aria-hidden="true" className="underline-draw absolute bottom-0 left-0 h-[4px] w-full bg-signal-500" />
            </span>
          </h1>

          <p className="v2-in order-3 mt-6 max-w-md text-[15px] leading-relaxed text-ink-700 [animation-delay:120ms] sm:text-base lg:short:mt-3">
            Precision fades, beard sculpting and grooming by master barbers, in a calm white studio. Walk in
            rough, walk out sharp.
          </p>

          <div className="v2-in order-4 mt-8 flex flex-col gap-3 [animation-delay:200ms] sm:flex-row lg:short:mt-5">
            <a
              href={`#${SECTION_IDS.booking}`}
              className="group inline-flex h-13 items-center justify-center gap-3 bg-ink-950 px-8 text-[12px] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-signal-500"
            >
              Book a chair
              <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink(`Hi ${SALON.name}, I'd like to book a ${HERO_TAG.title.toLowerCase()}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2.5 border border-ink-950 px-7 text-[12px] font-bold tracking-[0.18em] text-ink-950 uppercase transition-colors hover:bg-ink-950 hover:text-white"
            >
              <IconWhatsApp className="size-4.5 text-[#25d366]" />
              WhatsApp us
            </a>
          </div>

          <dl className="v2-in order-6 mt-10 grid grid-cols-3 divide-x divide-ink-100 border-t border-ink-950 pt-5 [animation-delay:280ms] lg:mt-8 lg:max-w-lg lg:short:mt-4 lg:short:pt-3">
            {HERO_TRUST.map((t) => (
              <div key={t.label} className="px-3 first:pl-0 lg:px-5">
                <dt className="sr-only">{t.label}</dt>
                <dd className="font-display text-[1.9rem] leading-none font-medium text-ink-950 sm:text-[2.2rem]">{t.value}</dd>
                <dd className="mt-1.5 text-[10px] font-semibold tracking-[0.18em] text-ink-500 uppercase">{t.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- Portrait in a print frame ---------- */}
        <div className="order-5 mt-14 flex justify-center px-4 lg:mt-0 lg:h-full lg:min-h-0 lg:items-center lg:px-0 lg:[container-type:size]">
          <figure
            ref={tiltRef}
            className="relative w-full max-w-[460px] transition-transform duration-300 ease-out will-change-transform lg:w-[min(100cqw-40px,calc((100cqh-40px)*0.8))]"
          >

            <div className="razor-open relative aspect-[4/5] overflow-hidden border border-ink-100 bg-ink-50">
              <img
                src="/v2/hero/portrait-720.webp"
                srcSet={heroSrcSet()}
                sizes={HERO_SIZES}
                width="1024"
                height="1280"
                alt={HERO_ALT}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              />
            </div>

            {/* The razor: a red hairline that draws across, then fades */}
            <span aria-hidden="true" className="razor-line absolute top-1/2 -right-[7%] -left-[7%] h-[2px] bg-signal-500" />


            <div className="v2-in absolute -bottom-5 -left-3 border border-ink-100 bg-white px-4 py-3 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.25)] [animation-delay:1.3s] sm:-left-8">
              <p className="text-[13px] font-bold text-ink-950">{HERO_TAG.title}</p>
              <p className="mt-0.5 text-[11px] font-semibold tracking-[0.14em] text-ink-500 uppercase">
                {HERO_TAG.meta} · <span className="text-signal-500">{HERO_TAG.price}</span>
              </p>
            </div>
          </figure>
        </div>
      </div>

      {/* ---------- Quick picks ---------- */}
      <div className="mt-14 border-t border-ink-100 bg-white lg:mt-0">
        <div className="mx-auto flex max-w-7xl items-stretch overflow-x-auto px-5 sm:px-8 [scrollbar-width:none]">
          <p className="hidden shrink-0 items-center pr-8 text-[10px] font-bold tracking-[0.3em] text-ink-500 uppercase md:flex">
            Quick book
          </p>
          {QUICK_SERVICES.map((s) => (
            <a
              key={s.name}
              href={`#${SECTION_IDS.booking}`}
              className="group flex shrink-0 items-center gap-4 border-l border-ink-100 px-6 py-5 transition-colors last:border-r hover:bg-ink-950 lg:flex-1 lg:short:py-4"
            >
              <span className="font-display text-[1.35rem] font-semibold text-ink-950 group-hover:text-white">
                {s.name}
              </span>
              <span className="text-[12px] font-semibold text-ink-500 group-hover:text-ink-300">from {s.price}</span>
              <IconArrow className="ml-auto size-4 text-ink-300 transition-transform group-hover:translate-x-1 group-hover:text-signal-500" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSharpLine
