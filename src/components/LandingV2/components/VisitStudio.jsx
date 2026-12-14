// Version 2, section 10: "Walk Right In" + footer. Instead of a map, the
// visit section shows how busy the studio gets through today, hour by hour,
// with a "now" marker and the next quiet hour picked out, so people know
// when to drop in from wherever they are. Address, live open/closed status,
// directions, call and WhatsApp sit beside it. The footer is a full-width
// wordmark with links and the "Website by Auto Appy" credit.
// Address and the busy levels are demo placeholders.
import { useEffect, useState } from 'react'
import { SALON, SECTION_IDS, telLink, whatsappLink } from '../../common/constants/siteInfo'
import { IconArrow, IconWhatsApp } from './V2Icons'

const OPEN = 10 // 10 am
const CLOSE = 21 // 9 pm
const ADDRESS = ['Shop 4, Lane 7, Koregaon Park', 'Pune, Maharashtra 411001']
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SALON.fullName}, ${ADDRESS.join(', ')}`)}`
// How full the chairs usually are, per hour from 10 am (0 to 100).
const BUSY = [20, 35, 55, 70, 45, 30, 40, 65, 90, 95, 75]
const busyWord = (b) => (b >= 80 ? 'Packed' : b >= 55 ? 'Busy' : b >= 35 ? 'Steady' : 'Quiet')
const hourLabel = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const NAV = [
  ['Services', SECTION_IDS.services],
  ['Cuts', SECTION_IDS.transformations],
  ['Barbers', SECTION_IDS.artists],
  ['Book', SECTION_IDS.booking],
  ['Memberships', SECTION_IDS.packages],
]

const hrs = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`)

function status(now) {
  const mins = now.getHours() * 60 + now.getMinutes()
  const open = OPEN * 60
  const close = CLOSE * 60
  if (mins < open) return { open: false, text: `Opens at ${OPEN} am`, sub: `in ${hrs(open - mins)}` }
  if (mins >= close) return { open: false, text: 'Closed for today', sub: `Opens tomorrow, ${OPEN} am` }
  return { open: true, text: 'Open now', sub: `Closes in ${hrs(close - mins)}` }
}

function VisitStudio() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])

  const nowHour = now.getHours()
  const hourIdx = nowHour - OPEN
  // Next quiet hour from now (or from opening, before 10 am), today only.
  const startIdx = Math.max(0, hourIdx + (now.getMinutes() > 30 ? 1 : 0))
  const quiet = BUSY.map((b, i) => ({ b, i })).slice(startIdx).sort((a, b) => a.b - b.b)[0]
  const st = status(now)
  const today = (now.getDay() + 6) % 7

  return (
    <>
      <section
        id={SECTION_IDS.visit}
        aria-labelledby="visit-title"
        className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
            <span className="h-px w-7 bg-ink-950" />
            10 · Visit
          </p>
          <h2
            id="visit-title"
            className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
          >
            Walk right <em className="font-semibold">in</em>
            <span className="text-signal-500">.</span>
          </h2>

          <div className="mt-10 grid gap-10 lg:my-auto lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pb-[4vh] lg:short:pb-0">
            {/* Busy hours today */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <p className="text-[11px] tracking-[0.24em] text-ink-500 uppercase">How busy, today</p>
                {hourIdx >= 0 && hourIdx < BUSY.length && (
                  <p className="text-[12px] text-ink-700">
                    Right now: <b className="font-medium text-ink-950">{busyWord(BUSY[hourIdx])}</b>
                  </p>
                )}
              </div>
              <ul className="mt-5 flex h-44 items-end gap-1.5 border-b border-ink-950 sm:gap-2.5 lg:h-[clamp(120px,22vh,200px)]" aria-label="Usual busy level by hour">
                {BUSY.map((b, i) => {
                  const isNow = i === hourIdx
                  const isQuiet = quiet && i === quiet.i
                  return (
                    <li key={i} className="relative flex h-full flex-1 flex-col justify-end" aria-label={`${hourLabel(OPEN + i)}: ${busyWord(b)}`}>
                      {(isNow || isQuiet) && (
                        <span
                          className={`absolute left-1/2 -translate-x-1/2 text-[9px] tracking-[0.12em] whitespace-nowrap uppercase ${isQuiet ? 'text-signal-500' : 'text-ink-950'}`}
                          style={{ bottom: `calc(${b}% + 6px)` }}
                        >
                          {isQuiet ? 'Quiet' : 'Now'}
                        </span>
                      )}
                      <span
                        className={`block w-full origin-bottom transition-colors ${isQuiet ? 'bg-signal-500' : isNow ? 'bg-ink-950' : i < hourIdx ? 'bg-ink-100' : 'bg-ink-300'}`}
                        style={{ height: `${b}%` }}
                      />
                    </li>
                  )
                })}
              </ul>
              <ul className="mt-2 flex gap-1.5 text-center text-[10px] text-ink-500 sm:gap-2.5">
                {BUSY.map((_, i) => (
                  <li key={i} className="flex-1">
                    <span className={i % 2 ? 'max-sm:invisible' : ''}>{hourLabel(OPEN + i).replace(' ', '')}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] text-ink-700 lg:short:mt-3">
                {quiet ? (
                  <>
                    Least wait today around <b className="font-medium text-ink-950">{hourLabel(OPEN + quiet.i)}</b>. Walk-ins welcome, or book and skip the wait.
                  </>
                ) : (
                  <>We're closed for today. Book tomorrow's slot and your chair is waiting.</>
                )}
              </p>
            </div>

            {/* Address card */}
            <div className="flex flex-col border-t border-ink-950 pt-6 lg:short:pt-4">
              <p className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase">
                <span className={`size-2 rounded-full ${st.open ? 'bg-emerald-500' : 'bg-signal-500'}`} />
                <span className="font-medium text-ink-950">{st.text}</span>
                <span className="text-ink-500">· {st.sub}</span>
              </p>
              <address className="mt-4 font-display text-[1.6rem] leading-snug text-ink-950 not-italic lg:short:text-[1.4rem]">
                {ADDRESS[0]}
                <br />
                <span className="text-ink-500">{ADDRESS[1]}</span>
              </address>
              <ul className="mt-4 grid grid-cols-7 border-y border-ink-100 text-center text-[11px] lg:short:mt-3">
                {WEEK.map((d, i) => (
                  <li key={d} className={`py-2 ${i === today ? 'bg-ink-950 text-white' : 'text-ink-500'}`}>
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[12px] text-ink-500">Every day, {OPEN} am to {CLOSE - 12} pm · Parking in the lane</p>

              <div className="mt-6 grid grid-cols-2 gap-2 lg:mt-auto lg:short:pt-4">
                <a
                  href={MAPS}
                  target="_blank"
                  rel="noreferrer"
                  className="group col-span-2 inline-flex h-12 items-center justify-center gap-3 bg-ink-950 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-signal-500 lg:short:h-11"
                >
                  Get directions
                  <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={telLink()}
                  className="inline-flex h-11 items-center justify-center border border-ink-950 text-[11px] font-medium tracking-[0.2em] text-ink-950 uppercase transition-colors hover:bg-ink-950 hover:text-white"
                >
                  Call
                </a>
                <a
                  href={whatsappLink(`Hi ${SALON.name}, I'm on my way. Can you hold a chair?`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-ink-950 text-[11px] font-medium tracking-[0.2em] text-ink-950 uppercase transition-colors hover:bg-ink-950 hover:text-white"
                >
                  <IconWhatsApp className="size-4" />
                  Hold a chair
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-ink-950 text-white">
        <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] tracking-[0.24em] text-white/60 uppercase">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <p
            aria-hidden="true"
            className="mt-8 font-display text-[clamp(3.6rem,15vw,13rem)] leading-[0.8] font-medium tracking-tight whitespace-nowrap"
          >
            Glow <em className="font-semibold text-signal-500">&amp;</em> Shine
          </p>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 py-6 text-[12px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {now.getFullYear()} {SALON.fullName}. Men's grooming, Pune.</p>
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

export default VisitStudio
