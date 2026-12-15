// Version 3 hero, "Photobooth". Words on the left; on the right two
// photobooth strips that never end: hers drifts up, his drifts down. Each
// print has the look's name and price under it. Hovering the strips pauses
// them; clicking a print picks that look, which fills the box on the left
// and the Book / WhatsApp buttons.
//
// Performance: the headline is text and paints first; the first print is
// preloaded in v3.html. The loop is a CSS transform animation, off for
// reduced motion.
import { useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { BOOTH_SIZES, HERO_TRUST, LOOKS, boothSrc, boothSrcSet } from '../constants/heroContent'
import { IconArrow, IconWhatsApp } from './V3Icons'

const HER = LOOKS.filter((l) => l.for === 'Her')
const HIM = LOOKS.filter((l) => l.for === 'Him')

function Strip({ looks, dir, tilt, picked, onPick, first }) {
  // Photos twice, so the loop joins up. The second set is hidden from
  // screen readers and keyboard.
  const prints = [...looks, ...looks]
  return (
    <div className={`booth-fade relative h-full min-w-0 overflow-hidden ${tilt}`}>
      <ul className={`${dir} flex flex-col gap-4 will-change-transform`}>
        {prints.map((l, i) => {
          const copy = i >= looks.length
          const on = picked === l.slug
          const lead = first && i === 0
          return (
            <li key={`${l.slug}-${i}`} aria-hidden={copy || undefined}>
              <button
                type="button"
                tabIndex={copy ? -1 : 0}
                onClick={() => onPick(l.slug)}
                aria-pressed={on}
                aria-label={`${l.name}, for ${l.for.toLowerCase()}, ${l.price}`}
                className={`group block w-full bg-white p-2 pb-0 text-left shadow-[0_14px_30px_-18px_rgb(34_37_27/0.45),0_0_0_1px_rgb(34_37_27/0.06)] transition-shadow ${
                  on ? 'shadow-[0_0_0_2px_var(--color-clay-500),0_14px_30px_-18px_rgb(34_37_27/0.45)]' : ''
                }`}
              >
                <span className="block aspect-square overflow-hidden bg-sand-200">
                  <img
                    src={boothSrc(l.slug)}
                    srcSet={boothSrcSet(l.slug)}
                    sizes={BOOTH_SIZES}
                    alt={copy ? '' : l.alt}
                    width="640"
                    height="640"
                    draggable="false"
                    loading={lead ? 'eager' : 'lazy'}
                    fetchPriority={lead ? 'high' : 'auto'}
                    decoding={lead ? 'sync' : 'async'}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="flex items-baseline justify-between gap-2 px-1 py-2.5">
                  <span className="truncate font-display text-[1.15rem] leading-none text-olive-950 italic">{l.name}</span>
                  <span className={`text-[12px] tabular-nums ${on ? 'text-clay-500' : 'text-olive-600'}`}>{l.price}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function HeroPhotobooth() {
  const [picked, setPicked] = useState(LOOKS[0].slug)
  const look = LOOKS.find((l) => l.slug === picked)
  // Tell the Lookbook Wall below which side this visitor is browsing.
  const pick = (slug) => {
    setPicked(slug)
    const w = LOOKS.find((l) => l.slug === slug).for.toLowerCase()
    sessionStorage.setItem('v3-who', w)
    window.dispatchEvent(new CustomEvent('v3-who', { detail: w }))
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white pt-24 pb-14 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:pt-[88px] lg:pb-8 lg:short:pt-[80px] lg:short:pb-5"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,0.95fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-16">
        {/* Words */}
        <div className="min-w-0 lg:self-center">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-olive-600 uppercase">
            <span className="h-px w-7 bg-clay-500" />
            Unisex studio · Pune
          </p>
          <h1
            id="hero-title"
            className="mt-4 font-display text-[3.2rem] leading-[0.92] font-medium text-olive-950 sm:text-7xl lg:text-[5rem] lg:short:text-[4rem]"
          >
            Her look. <br />
            His look. <br />
            <em className="font-semibold text-clay-500">One</em> chair<span className="text-clay-500">.</span>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-olive-800 lg:short:mt-3">
            Cuts, colour, beard and skin for women and men. Pick a look from the strips, and we'll keep a chair ready for you.
          </p>

          {/* Picked look */}
          <div className="mt-7 flex max-w-md items-end justify-between gap-4 border-y border-sand-300 py-4 lg:short:mt-5 lg:short:py-3" aria-live="polite">
            <div key={look.slug} className="v3-in">
              <p className="text-[10px] tracking-[0.28em] text-clay-500 uppercase">For {look.for}</p>
              <p className="mt-1 font-display text-[2rem] leading-none font-medium text-olive-950">{look.name}</p>
            </div>
            <p className="text-right text-[12px] text-olive-600">
              {look.time}
              <span className="block font-display text-[1.6rem] leading-none text-olive-950">{look.price}</span>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 lg:short:mt-5">
            <a
              href={`#${SECTION_IDS.booking}`}
              className="group inline-flex h-13 items-center gap-3 rounded-full bg-clay-500 px-7 text-[11px] font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-clay-600"
            >
              Book {look.name.toLowerCase()}
              <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink(`Hi ${SALON.name}, I'd like to book a ${look.name.toLowerCase()} (${look.price}).`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center gap-2.5 rounded-full border border-olive-950 px-6 text-[11px] font-bold tracking-[0.2em] text-olive-950 uppercase transition-colors hover:bg-olive-950 hover:text-white"
            >
              <IconWhatsApp className="size-4" />
              WhatsApp
            </a>
          </div>

          <dl className="mt-8 flex gap-8 lg:short:mt-5">
            {HERO_TRUST.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-[1.7rem] leading-none text-olive-950">{n}</dd>
                <dd className="mt-1 text-[10px] tracking-[0.2em] text-olive-600 uppercase">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Strips */}
        <div className="booth flex h-[520px] min-w-0 flex-col sm:h-[600px] lg:h-full">
          <div className="grid grid-cols-2 gap-5 px-1 pb-3 text-[11px] font-semibold tracking-[0.28em] text-olive-950 uppercase sm:gap-8">
            <p className="flex items-center gap-2">
              For her <span aria-hidden="true" className="text-clay-500">↑</span>
            </p>
            <p className="flex items-center gap-2">
              For him <span aria-hidden="true" className="text-clay-500">↓</span>
            </p>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-2 gap-5 rounded-3xl bg-sand-200 px-4 sm:gap-8 sm:px-6">
            <Strip looks={HER} dir="booth-up" tilt="-rotate-1" picked={picked} onPick={pick} first />
            <Strip looks={HIM} dir="booth-down" tilt="rotate-1" picked={picked} onPick={pick} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroPhotobooth
