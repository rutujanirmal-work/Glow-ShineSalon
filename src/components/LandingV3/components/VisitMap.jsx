// Version 3, section 10: "Full map" + footer. A live Google map fills the
// section with the red pin on Auto Appy; a card floats on its right with the
// address, today's open/closed status, the week's hours with today
// picked out, parking and access notes, and the three actions research
// says matter: Get directions, Call and WhatsApp. Phones: the map sits on
// top and the card follows. The footer closes the page with the wordmark,
// links and the "Website by Auto Appy" credit. The map pin and
// directions are Auto Appy's own office in Hinjawadi, Pune.
import { useEffect, useState } from 'react'
import { SALON, SECTION_IDS, telLink, whatsappLink } from '../../common/constants/siteInfo'

// The address on screen is a demo placeholder in Hinjawadi; the map pin
// and directions go to Auto Appy's office (the demo's maker).
const ADDRESS = ['Shop 12, Blossom Arcade', 'Near Shivaji Chowk, Hinjawadi Phase 1', 'Pune, Maharashtra 411057']
const QUERY = encodeURIComponent("Auto Appy, Gera's Imperium Rise, Hinjawadi Phase 2 Rd, Pune 411057")
const MAP_EMBED = `https://maps.google.com/maps?q=${QUERY}&z=16&output=embed`
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`
const OPEN = 10
const CLOSE = 20
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const NOTES = ['Free parking', 'Wheelchair access', 'Walk-ins welcome']
const NAV = [
  ['Services', SECTION_IDS.services],
  ['Looks', SECTION_IDS.transformations],
  ['Stylists', SECTION_IDS.artists],
  ['Packages', SECTION_IDS.packages],
  ['Book', SECTION_IDS.booking],
]

const hour12 = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`

function VisitMap() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  const today = (now.getDay() + 6) % 7
  const h = now.getHours() + now.getMinutes() / 60
  const open = h >= OPEN && h < CLOSE
  const status = open ? `Open now · till ${hour12(CLOSE)}` : `Closed · opens ${hour12(OPEN)}${h >= CLOSE ? ' tomorrow' : ''}`

  return (
    <>
      <section
        id={SECTION_IDS.visit}
        aria-labelledby="visit-title"
        className="relative bg-white lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:pt-[72px]"
      >
        {/* The map */}
        <div className="relative h-72 w-full overflow-hidden bg-sand-200 sm:h-96 lg:absolute lg:inset-0 lg:top-[72px] lg:h-auto">
          <iframe
            title="Map to Glow & Shine, Hinjawadi, Pune"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0"
          />
        </div>

        {/* The card */}
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:flex lg:h-full lg:items-center lg:justify-end lg:pointer-events-none">
          <div className="relative -mt-10 rounded-br-[2.5rem] bg-white p-6 shadow-[0_24px_60px_-28px_rgb(34_37_27/0.55)] ring-1 ring-sand-300 sm:p-8 lg:pointer-events-auto lg:mt-0 lg:w-[400px] lg:short:p-6">
            <h2 id="visit-title" className="font-display text-[2.6rem] leading-[0.92] font-medium text-olive-950 lg:short:text-[2.2rem]">
              Come <em className="font-semibold text-clay-500">say hi</em>.
            </h2>
            <address className="mt-3 text-[15px] leading-relaxed text-olive-800 not-italic">
              {SALON.fullName}
              {ADDRESS.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>

            <p className={`mt-4 inline-flex items-center gap-2 text-[14px] font-semibold ${open ? 'text-emerald-700' : 'text-clay-600'}`}>
              <span className={`size-2 rounded-full ${open ? 'bg-emerald-600' : 'bg-clay-500'}`} aria-hidden="true" />
              {status}
            </p>

            <ul className="mt-3 grid grid-cols-7 gap-1 text-center text-[12px]" aria-label="Opening hours">
              {DAYS.map((d, i) => (
                <li
                  key={d}
                  className={`rounded-md py-1.5 ${i === today ? 'bg-olive-950 font-semibold text-white' : 'bg-sand-200 text-olive-600'}`}
                  aria-current={i === today ? 'date' : undefined}
                >
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-[13px] text-olive-600">
              {hour12(OPEN)} – {hour12(CLOSE)}, all 7 days
            </p>

            <p className="mt-4 text-[13px] text-olive-800 lg:short:mt-3">{NOTES.join(' · ')}</p>

            <div className="mt-5 flex flex-wrap gap-2.5 lg:short:mt-4">
              <a
                href={DIRECTIONS}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-lg bg-clay-500 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-clay-600"
              >
                Get directions
              </a>
              <a
                href={telLink()}
                className="inline-flex h-12 items-center rounded-lg border border-olive-950/25 px-4 text-[15px] font-medium text-olive-950 transition-colors hover:border-olive-950"
              >
                Call us
              </a>
              <a
                href={whatsappLink("Hi Glow & Shine, I'd like to visit the salon.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-lg border border-olive-950/25 px-4 text-[15px] font-medium text-olive-950 transition-colors hover:border-olive-950"
              >
                WhatsApp
              </a>
            </div>
            <p className="mt-3 text-[13px] text-olive-600">{SALON.phone}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-olive-950 pt-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-white/65">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <p aria-hidden="true" className="mt-8 font-display text-[clamp(3.4rem,14vw,12rem)] leading-[0.85] font-medium tracking-tight whitespace-nowrap">
            Glow <em className="font-semibold text-clay-500">&amp;</em> Shine
          </p>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {now.getFullYear()} {SALON.fullName}. Unisex hair, beard and skin, Pune.
            </p>
            <p>
              Website by{' '}
              <a href="https://autoappy.com" target="_blank" rel="noreferrer" className="text-white underline-offset-4 hover:underline">
                Auto Appy
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default VisitMap
