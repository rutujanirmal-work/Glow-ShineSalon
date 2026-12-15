// Version 3, section 5: "The Receipt". Left: a booking form in the order
// research says converts best: who, then a month calendar (any date up to
// 60 days ahead) beside that day's free times. Right: the shared bill
// (filled in the Wall, Before/After and Stylists) printed as a salon
// receipt that fills itself in, works out when the visit ends from the
// services' durations, and prints the guest's name and phone. Name and
// phone sit under the receipt; "Send on WhatsApp" sends it all in one
// message. No account, no advance. Taken slots are demo placeholders.
import { useEffect, useState } from 'react'
import { SECTION_IDS, SALON, whatsappLink } from '../../common/constants/siteInfo'
import { LOOKS } from '../constants/lookbookContent'
import { TRANSFORMS, rupees } from '../constants/beforeAfterContent'
import { STYLISTS } from '../constants/stylistsContent'
import { bill, useBill } from '../billStore'
import { IconArrow, IconWhatsApp } from './V3Icons'

const OPEN = 10 * 60
const CLOSE = 20 * 60
const SLOTS = Array.from({ length: (CLOSE - OPEN) / 30 + 1 }, (_, i) => OPEN + i * 30)
const AHEAD = 60
const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// Torn paper on both ends.
const ZIGZAG =
  'conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg) 50% 0 / 16px 51% repeat-x, conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% 100% / 16px 51% repeat-x'

const toMins = (t = '') => {
  const n = parseFloat(t)
  return Number.isNaN(n) ? 45 : /hr/.test(t) ? Math.round(n * 60) : n
}
const clock = (m) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}`
const ampm = (m) => (Math.floor(m / 60) % 24 >= 12 ? 'pm' : 'am')
const durationOf = (id) => {
  const ba = TRANSFORMS.find((t) => `ba-${t.id}` === id)
  return toMins(ba ? ba.time : LOOKS.find((l) => l.id === id)?.time)
}
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString()
// Demo: a steady pattern of taken slots, different per date and stylist.
const taken = (date, slot, who) => (date.getDate() * 7 + date.getMonth() * 3 + slot * 2 + who * 3) % 5 === 0
const label = 'text-[11px] font-semibold tracking-[0.24em] text-olive-600 uppercase'
const Req = () => (
  <span className="text-red-600" aria-hidden="true">
    {' '}*
  </span>
)
// Red note shown above a required field the visitor left empty.
function Tip({ show, children, className = '' }) {
  if (!show) return null
  return (
    <span role="alert" className={`v3-in absolute z-10 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-medium tracking-normal whitespace-nowrap text-white normal-case shadow-md ${className}`}>
      {children}
      <span className="absolute top-full left-4 border-x-[5px] border-t-[5px] border-x-transparent border-t-red-600" />
    </span>
  )
}

function BookingReceipt() {
  const [who, setWho] = useState(() => sessionStorage.getItem('v3-who') || 'her')
  const [stylist, setStylist] = useState('any')
  const [now] = useState(() => new Date())
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() + AHEAD)
  // Open on today; after closing time, on tomorrow.
  const [date, setDate] = useState(() =>
    now.getHours() * 60 + now.getMinutes() + 30 <= CLOSE ? today : new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
  )
  const [view, setView] = useState(() => (date.getMonth() === today.getMonth() ? 0 : 1))
  const [time, setTime] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [tried, setTried] = useState(false)
  const items = useBill()

  useEffect(() => {
    const on = (e) => setWho(e.detail)
    window.addEventListener('v3-who', on)
    return () => window.removeEventListener('v3-who', on)
  }, [])

  // Calendar for the month on view, weeks starting Monday.
  const first = new Date(today.getFullYear(), today.getMonth() + view, 1)
  const lead = (first.getDay() + 6) % 7
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(first.getFullYear(), first.getMonth(), i + 1))]
  const lastView = (last.getFullYear() - today.getFullYear()) * 12 + last.getMonth() - today.getMonth()

  const nowMins = now.getHours() * 60 + now.getMinutes() + 30
  const sIdx = STYLISTS.findIndex((x) => x.id === stylist) + 1
  const team = [...STYLISTS].sort((a, b) => (a.who === who ? 0 : 1) - (b.who === who ? 0 : 1))
  const quick = LOOKS.filter((l) => l.who === who && !items.some((x) => x.id === l.id)).slice(0, items.length ? 0 : 2)

  const total = items.reduce((s, x) => s + x.price, 0)
  const mins = Math.max(30, items.reduce((s, x) => s + durationOf(x.id), 0))
  const end = time != null ? time + mins : null
  const st = STYLISTS.find((x) => x.id === stylist)
  const dateLabel = date ? `${sameDay(date, today) ? 'Today' : DAY[date.getDay()]}, ${date.getDate()} ${MON[date.getMonth()]}` : null
  const phoneOk = /^[6-9]\d{9}$/.test(phone)
  const ready = items.length > 0 && date != null && time != null
  const err = {
    service: tried && !items.length,
    date: tried && !date,
    time: tried && !!date && time == null,
    name: tried && !name.trim(),
    phone: tried && !phoneOk,
  }
  const red = 'border-red-500 ring-2 ring-red-500/20'

  const missing = !items.length
    ? 'Add a service'
    : !date
      ? 'Pick a date'
      : time == null
        ? 'Pick a time'
        : !name.trim()
          ? 'Add your name'
          : !phoneOk
            ? 'Add your phone'
            : null
  const msg = `Hi ${SALON.name}, I'd like to book: ${items.map((x) => `${x.name} (${rupees(x.price)})`).join(', ')}. Total ${rupees(total)}. ${
    st ? `With ${st.name}` : 'Any stylist'
  }, ${dateLabel}, ${time != null ? `${clock(time)} ${ampm(time)} to ${clock(end)} ${ampm(end)}` : ''}. Name: ${name.trim()}. Phone: +91 ${phone}.`

  const pickDate = (d) => {
    setDate(d)
    setTime(null)
  }
  const pickStylist = (id) => {
    setStylist(id)
    setTime(null)
  }

  return (
    <section
      id={SECTION_IDS.booking}
      aria-labelledby="book-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-12">
        {/* The form */}
        <div className="flex min-w-0 flex-col">
          <h2 id="book-title" className="font-display text-[2.8rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.2rem] lg:short:text-[2.6rem]">
            Your visit, <em className="font-semibold text-clay-500">on paper</em>.
          </h2>

          {/* 1 · Who */}
          <p className={`${label} mt-6 lg:short:mt-4`}>1 · Who</p>
          <div className="-mx-1 mt-1.5 flex gap-2.5 overflow-x-auto px-1 pt-1.5 pb-1 [scrollbar-width:none]" role="radiogroup" aria-label="Stylist">
            {[{ id: 'any', name: 'Any' }, ...team].map((x) => {
              const on = stylist === x.id
              return (
                <button key={x.id} type="button" role="radio" aria-checked={on} onClick={() => pickStylist(x.id)} className="flex shrink-0 flex-col items-center gap-1">
                  <span className={`relative grid size-11 place-items-center overflow-hidden rounded-full ring-2 ring-offset-2 transition ${on ? 'ring-clay-500' : 'ring-transparent hover:ring-sand-300'}`}>
                    {x.id === 'any' ? (
                      <span className="grid size-full place-items-center bg-sand-200 font-display text-[1rem] text-olive-950 italic">Any</span>
                    ) : (
                      <img src={`/v3/team/${x.id}-360.webp`} alt="" width="360" height="540" loading="lazy" className="absolute top-0 left-1/2 w-[260%] max-w-none -translate-x-1/2 -translate-y-[6%]" />
                    )}
                  </span>
                  <span className={`text-[11px] ${on ? 'font-semibold text-olive-950' : 'text-olive-600'}`}>{x.name}</span>
                </button>
              )
            })}
          </div>

          {/* 2 · Date and 3 · Time */}
          <div className="mt-5 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:min-h-0 lg:flex-1 lg:short:mt-3">
            <div className={`relative self-start rounded-lg transition-shadow ${err.date ? 'ring-2 ring-red-500 ring-offset-4' : ''}`} title="Required: pick a date">
              <Tip show={err.date} className="-top-9 left-0">Please pick a date</Tip>
              <div className="flex items-center justify-between">
                <p className={label}>
                  2 · Date
                  <Req />
                </p>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setView((v) => v - 1)} disabled={view === 0} aria-label="Previous month" className="grid size-7 place-items-center rounded-md text-olive-950 hover:bg-sand-200 disabled:opacity-25">
                    <IconArrow className="size-3.5 rotate-180" />
                  </button>
                  <span className="w-28 text-center font-display text-[1.15rem] text-olive-950">
                    {MONTH[first.getMonth()]} {first.getFullYear()}
                  </span>
                  <button type="button" onClick={() => setView((v) => v + 1)} disabled={view >= lastView} aria-label="Next month" className="grid size-7 place-items-center rounded-md text-olive-950 hover:bg-sand-200 disabled:opacity-25">
                    <IconArrow className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-7 text-center text-[10px] font-semibold tracking-[0.1em] text-olive-600 uppercase">
                {WEEK.map((w) => (
                  <span key={w} className="py-1">
                    {w}
                  </span>
                ))}
              </div>
              <div key={view} className="v3-in grid grid-cols-7 gap-0.5" role="radiogroup" aria-label="Date">
                {cells.map((d, i) => {
                  if (!d) return <span key={`x${i}`} />
                  const off = d < today || d > last
                  const on = sameDay(d, date)
                  const isToday = sameDay(d, today)
                  return (
                    <button
                      key={d.getDate()}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      aria-label={`${DAY[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`}
                      disabled={off}
                      onClick={() => pickDate(d)}
                      className={`relative h-8 rounded-md text-[13px] tabular-nums transition-colors lg:short:h-7 ${
                        on ? 'bg-clay-500 font-semibold text-white' : off ? 'text-olive-600/30' : 'text-olive-950 hover:bg-sand-200'
                      }`}
                    >
                      {d.getDate()}
                      {isToday && !on && <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-clay-500" />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className={`relative flex min-h-0 flex-col rounded-lg ${date ? 'self-start' : ''} ${err.time ? 'ring-2 ring-red-500 ring-offset-4' : ''}`} title="Required: pick a start time">
              <Tip show={err.time} className="-top-9 left-0">Please pick a time</Tip>
              <p className={label}>
                3 · Time
                <Req /> {date && <span className="tracking-[0.1em] normal-case">· {dateLabel}</span>}
              </p>
              {!date ? (
                <p className={`mt-2.5 grid flex-1 place-items-center rounded-lg border border-dashed px-4 py-8 text-center text-[13px] text-olive-600 ${err.date ? 'border-red-400' : 'border-sand-300'}`}>
                  Pick a date to see the free times.
                </p>
              ) : (
                <div key={`${date.toDateString()}-${stylist}`} className="v3-in mt-2.5 grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Start time">
                  {SLOTS.map((m, i) => {
                    const off = (sameDay(date, today) && m < nowMins) || taken(date, i, sIdx)
                    const on = time === m
                    return (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        disabled={off}
                        onClick={() => setTime(m)}
                        className={`rounded-md py-1.5 text-[12px] transition-colors lg:short:py-1 ${
                          on ? 'bg-olive-950 font-semibold text-white' : off ? 'cursor-not-allowed text-olive-600/35 line-through' : 'bg-sand-200 text-olive-950 hover:bg-sand-300'
                        }`}
                      >
                        {clock(m)}
                        <span className="text-[10px]"> {ampm(m)}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* The counter: printed receipt, then name, phone and send */}
        <div className="flex min-h-0 flex-col rounded-3xl bg-sand-200 p-5 sm:p-6 lg:short:p-4">
          <div className="flex min-h-0 flex-1 drop-shadow-[0_14px_18px_rgb(34_37_27/0.16)]">
            <div
              className="relative flex min-h-0 flex-1 -rotate-[1.2deg] flex-col bg-white px-6 pt-7 pb-7 font-mono text-[12px] text-olive-950 uppercase transition-transform duration-500 hover:rotate-0 lg:short:pt-6 lg:short:pb-6"
              style={{ mask: ZIGZAG, WebkitMask: ZIGZAG }}
            >
              <div className="text-center normal-case">
                <p className="font-display text-[1.6rem] leading-none">
                  Glow <span className="text-clay-500">&amp;</span> Shine
                </p>
                <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-olive-600 uppercase">
                  {SALON.phone} · No. 0247 · {now.getDate()} {MON[now.getMonth()]}
                </p>
              </div>
              <div className="my-3 border-t border-dashed border-olive-950/40" />

              {/* Items */}
              <div className="min-h-[3.8rem] flex-1 overflow-y-auto [scrollbar-width:none]">
                {items.length ? (
                  <ul className="space-y-1.5">
                    {items.map((x) => (
                      <li key={x.id} className="v3-in flex items-baseline gap-2">
                        <span className="truncate">{x.name}</span>
                        <span className="flex-1 border-b border-dotted border-olive-950/30" />
                        <span className="tabular-nums">{rupees(x.price)}</span>
                        <button type="button" onClick={() => bill.remove(x.id)} aria-label={`Remove ${x.name}`} className="text-olive-600 hover:text-clay-500">
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={err.service ? 'font-semibold text-red-600' : 'text-olive-600'}>{err.service ? 'Add at least one service *' : 'Nothing printed yet'}</p>
                )}
                {quick.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 normal-case">
                    {quick.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => bill.toggle({ id: l.id, name: l.name, price: l.price })}
                        className={`rounded border border-dashed px-2 py-0.5 font-sans ${err.service ? 'border-red-400' : 'border-olive-950/30'} text-[11px] text-olive-600 hover:border-clay-500 hover:text-clay-500`}
                      >
                        + {l.name} · {rupees(l.price)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="my-3 border-t border-dashed border-olive-950/40" />
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="text-olive-600">Chair</dt>
                <dd className="truncate text-right">{st ? `${st.name} · ${st.level}` : 'Any free'}</dd>
                <dt className="text-olive-600">Date</dt>
                <dd className={`text-right ${date ? '' : 'text-olive-600/50'}`}>{dateLabel ?? '— — —'}</dd>
                <dt className="text-olive-600">Time</dt>
                <dd className={`text-right ${time != null ? '' : 'text-olive-600/50'}`}>{time != null ? `${clock(time)} ${ampm(time)} → ${clock(end)} ${ampm(end)}` : '— — —'}</dd>
                <dt className="text-olive-600">Guest</dt>
                <dd className={`truncate text-right ${name.trim() ? '' : 'text-olive-600/50'}`}>
                  {name.trim() || '— — —'}
                  {phoneOk && ` · ${phone.slice(0, 5)} ${phone.slice(5)}`}
                </dd>
              </dl>
              <div className="my-3 border-t border-dashed border-olive-950/40" />
              <div className="flex items-baseline justify-between">
                <span className="font-bold tracking-[0.2em]">Total</span>
                <span key={total} className="v3-in text-[1.5rem] leading-none font-bold tabular-nums">
                  {rupees(total)}
                </span>
              </div>
              <p className="mt-1 text-[10px] text-olive-600">Pay at the salon · No advance</p>
              <div className="relative mt-3">
                <div
                  aria-hidden="true"
                  className="h-7 w-3/5 opacity-80 lg:short:h-5"
                  style={{ background: 'repeating-linear-gradient(90deg,#22251b 0 2px,transparent 2px 4px,#22251b 4px 5px,transparent 5px 8px,#22251b 8px 11px,transparent 11px 13px)' }}
                />
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-2 grid size-[4.2rem] rotate-[-14deg] bg-white/80 place-items-center rounded-full border-2 border-clay-500 text-center text-[9px] leading-tight font-bold tracking-[0.12em] text-clay-500 transition-opacity duration-500 ${
                    ready ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <span className="rounded-full border border-clay-500/60 px-1 py-2.5">
                    Ready
                    <br />
                    to book
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Name, phone, send */}
          <div className="mt-4 grid grid-cols-2 gap-2 lg:short:mt-3">
            <label className="relative" title="Required: your name">
              <Tip show={err.name} className="-top-8 left-0">Please enter your name</Tip>
              <span className="sr-only">Your name (required)</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                required
                aria-required="true"
                aria-invalid={err.name}
                autoComplete="name"
                className={`h-11 w-full rounded-lg border bg-white px-3.5 ${err.name ? red : 'border-sand-300'} text-[14px] text-olive-950 outline-none placeholder:text-olive-600/70 focus:border-clay-500`}
              />
            </label>
            <label className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:border-clay-500 ${err.phone ? red : 'border-sand-300'}`} title="Required: 10-digit mobile number">
              <Tip show={err.phone} className="-top-8 left-0">{phone ? 'Enter a valid 10-digit mobile' : 'Please enter your phone'}</Tip>
              <span className="pl-3.5 text-[14px] text-olive-600">+91</span>
              <span className="sr-only">Phone number (required)</span>
              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Mobile number *"
                required
                aria-required="true"
                autoComplete="tel-national"
                aria-invalid={err.phone}
                className="h-full w-full min-w-0 bg-transparent px-2 text-[14px] text-olive-950 outline-none placeholder:text-olive-600/70"
              />
            </label>
          </div>
          {missing ? (
            <button
              type="button"
              onClick={() => setTried(true)}
              title={`Still needed: ${missing.replace('Add ', '').replace('Pick ', '')}`}
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-clay-500/45 text-[11px] font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-clay-500/60"
            >
              <IconWhatsApp className="size-4" /> {tried ? missing : 'Send on WhatsApp'}
            </button>
          ) : (
            <a
              href={whatsappLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-clay-500 text-[11px] font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-clay-600"
            >
              <IconWhatsApp className="size-4" /> Send on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default BookingReceipt
