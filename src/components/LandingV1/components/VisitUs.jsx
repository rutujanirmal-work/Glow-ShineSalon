// Version 1, section 10: "The Neon Sign". A hand-lettered neon "Open" sign
// on a dark brick wall, lit or dark by the salon's real hours (it flickers on
// the first time the section comes into view). Beside it the address in big
// editorial lines and ways to get in touch.
// A slow marquee of visit perks runs underneath; the site footer follows.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, telLink, whatsappLink } from '../../common/constants/siteInfo'
import { ADDRESS_LINES, CLOSE_HOUR, DAYS, MAPS_LINK, MARQUEE, OPEN_HOUR, SITE_LINK } from '../constants/visitContent'
import V1Footer from './V1Footer'
import { IconWhatsApp } from './V1Icons'

const hourLabel = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`
const isOpenAt = (d) => d.getHours() >= OPEN_HOUR && d.getHours() < CLOSE_HOUR

function NeonSign({ open, lit }) {
  const on = open && lit
  return (
    <div className="brick-wall relative flex aspect-square w-full sm:aspect-[5/4] items-center justify-center overflow-hidden rounded-[28px] ring-1 ring-cream-50/10 lg:w-[min(100cqw,calc(100cqh*1.25))]">
      {/* Wall light falling from the sign */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_48%,rgb(255_120_170/0.28),rgb(217_173_98/0.08)_55%,transparent_75%)] transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="relative flex flex-col items-center gap-5 short:lg:gap-3">
      {/* Brass name plate above the sign, with engraved letters */}
      <div className="brass-plate relative rounded-md px-7 py-2.5 text-center sm:px-9 short:lg:py-2">
        {['top-1.5 left-1.5', 'top-1.5 right-1.5', 'bottom-1.5 left-1.5', 'bottom-1.5 right-1.5'].map((p) => (
          <span key={p} aria-hidden="true" className={`absolute ${p} size-1.5 rounded-full bg-[#6e5226] shadow-[inset_0_1px_1px_rgb(0_0_0/0.5)]`} />
        ))}
        <p className="engraved font-display text-[1.7rem] leading-none font-semibold tracking-[0.04em] sm:text-[2rem] short:lg:text-[1.6rem]">{SALON.name}</p>
        <p className="engraved mt-1 text-[9.5px] font-semibold tracking-[0.42em] uppercase sm:text-[10.5px]">Salon · Hair · Skin · Bridal</p>
      </div>
      <div className="group relative px-8 py-6 text-center">
        {/* Clear acrylic backplate with four screws */}
        <span aria-hidden="true" className="absolute inset-0 rounded-3xl border border-cream-50/10 bg-cream-50/[0.03]" />
        {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((p) => (
          <span key={p} aria-hidden="true" className={`absolute ${p} size-1.5 rounded-full bg-cream-50/25`} />
        ))}
        <p
          className={`neon-word relative font-display text-[5.5rem] leading-none font-medium italic sm:text-[7.5rem] lg:text-[8.5rem] short:lg:text-[6.5rem] ${on ? 'neon-on' : 'neon-off'}`}
        >
          Open
        </p>
        <p className={`relative mt-2 text-[13px] tracking-[0.45em] uppercase sm:text-[15px] ${open ? (lit ? 'neon-small-on' : 'neon-small-off') : 'neon-small-on'}`}>
          {open ? `until ${hourLabel(CLOSE_HOUR)}` : `Closed · see you at ${hourLabel(OPEN_HOUR)}`}
        </p>
      </div>
      </div>
      <p className="absolute bottom-4 left-5 text-[11px] tracking-[0.42em] text-gold-300 uppercase">10 · Visit us</p>
    </div>
  )
}

function VisitUs() {
  const [now, setNow] = useState(() => new Date())
  const [lit, setLit] = useState(false)
  const signRef = useRef(null)
  const open = isOpenAt(now)

  // Re-check the hours every minute so the sign switches on/off by itself.
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  // Switch the sign on the first time it is properly in view.
  useEffect(() => {
    const el = signRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true)
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <section
        id={SECTION_IDS.visit}
        aria-labelledby="visit-title"
        className="relative overflow-clip bg-noir-950 pt-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px]"
      >
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-5 pb-12 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-10 lg:pb-6">
          <div ref={signRef} className="flex items-center justify-center lg:h-full lg:min-h-0 lg:py-2 lg:[container-type:size]">
            <NeonSign open={open} lit={lit} />
          </div>

          <div className="flex flex-col">
            <p className="mb-4 flex w-fit flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-gold-400/35 bg-noir-900 px-4 py-2 text-[13.5px] short:lg:mb-3">
              <span className={`size-2 rounded-full ${open ? 'bg-[#25d366] shadow-[0_0_8px_#25d366]' : 'bg-[#f5b942] shadow-[0_0_8px_#f5b942]'}`} />
              <span className="font-medium text-cream-50">{DAYS}</span>
              <span className="text-gold-300">
                {hourLabel(OPEN_HOUR)} – {hourLabel(CLOSE_HOUR)}
              </span>
              <span className="text-cream-300">· {open ? 'open now' : 'closed now'}</span>
            </p>
            <h2 id="visit-title" className="font-display text-[2.4rem] leading-none font-medium text-cream-300 sm:text-5xl lg:text-[2.6rem] short:lg:text-[2.2rem]">
              Come say <em className="text-foil font-semibold">hello</em>
            </h2>

            <address className="mt-5 not-italic short:lg:mt-3">
              {ADDRESS_LINES.map((l) => (
                <a key={l.text} href={SITE_LINK} target="_blank" rel="noopener" className="group block border-b border-cream-50/10 py-2 last:border-0 short:lg:py-1.5">
                  <span
                    className={`block font-display text-[2.6rem] leading-[1.05] transition-colors sm:text-[3.4rem] lg:text-[3.6rem] short:lg:text-[3rem] ${
                      l.em ? 'text-gold-300 italic' : 'text-cream-50'
                    } group-hover:text-gold-100 group-focus-visible:text-gold-100`}
                  >
                    {l.text}
                  </span>
                </a>
              ))}
            </address>

            <div className="mt-6 flex flex-wrap items-center gap-2 short:lg:mt-4">
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center rounded-full bg-gold-400 px-6 text-[13.5px] font-semibold text-noir-950 transition-colors hover:bg-gold-300"
              >
                Directions
              </a>
              <a
                href={whatsappLink(`Hi ${SALON.fullName}, I'd like to visit. Could you share the location?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-cream-50/25 px-5 text-[13.5px] text-cream-50 transition-colors hover:border-cream-50/60"
              >
                <IconWhatsApp className="size-4" />
                WhatsApp
              </a>
              <a href={telLink()} className="flex h-11 items-center justify-center rounded-full border border-cream-50/25 px-5 text-[13.5px] text-cream-50 transition-colors hover:border-cream-50/60">
                Call {SALON.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Slow marquee of visit perks */}
        <div className="relative overflow-hidden border-y border-gold-400/25 bg-noir-900 py-3.5">
          <ul className="marquee flex w-max" aria-label="Good to know">
            {[0, 1].map((copy) =>
              MARQUEE.map((m) => (
                <li key={`${copy}-${m}`} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-6 pr-6 font-display text-[1.35rem] text-gold-100 italic">
                  {m}
                  <span aria-hidden="true" className="text-[0.9rem] text-gold-400 not-italic">
                    ✦
                  </span>
                </li>
              )),
            )}
          </ul>
        </div>
      </section>
      <V1Footer />
    </>
  )
}

export default VisitUs
