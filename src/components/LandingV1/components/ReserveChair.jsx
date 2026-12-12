// Version 1, section 5: "Your seat is ready". A full-bleed photo: an empty
// salon chair and Pooja beside it, smiling, on the left (kept sharp, no text
// over them). Just right of her, a frosted-glass reservation form: name,
// phone, service, artist, occasion, people, a calendar date, time, and
// whether she visits the salon or the team comes to her. Three ways out:
// book on WhatsApp, ask for a quotation, or call. Fits one screen on desktop.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, telLink, whatsappLink } from '../../common/constants/siteInfo'
import { ARTISTS } from '../constants/artistsContent'
import {
  BOOKING_HOURS,
  BOOKING_SERVICES,
  DAYS_AHEAD,
  MAX_PEOPLE,
  OCCASIONS,
  SLOT_GROUPS,
  WHERE_OPTIONS,
  dayIndexOf,
  isBooked,
  isFewLeft,
  longDate,
  monthGrid,
  monthTitle,
  slotLabel,
  startOfDay,
} from '../constants/bookingContent'
import { IconArrow, IconWhatsApp } from './V1Icons'

const ANY = 'any'
const ALL_SLOTS = SLOT_GROUPS.flatMap((g) => g.slots)
const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

const BOX =
  'relative min-w-0 rounded-xl border border-cream-50/15 bg-noir-950/40 px-3 pt-1.5 pb-1 transition-colors hover:border-cream-50/30 focus-within:border-gold-300'
const LABEL = 'block text-[10.5px] tracking-[0.2em] text-cream-300 uppercase'
const CONTROL = 'block h-6 w-full min-w-0 bg-transparent text-[15.5px] text-cream-50 outline-none placeholder:text-cream-300/50'
const SELECT = `${CONTROL} cursor-pointer appearance-none truncate pr-6 [&>option]:bg-noir-900 [&>optgroup]:bg-noir-900`

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="pointer-events-none absolute right-2.5 bottom-2 size-4 text-gold-300">
      <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  )
}

function IconQuote(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M7 3h7l5 5v13H7z" strokeLinejoin="round" />
      <path d="M14 3v5h5M10 13h6M10 17h4" strokeLinecap="round" />
    </svg>
  )
}

// Month calendar that covers the form while open.
function Calendar({ today, value, onPick, onClose }) {
  const [view, setView] = useState(() => new Date(value.getFullYear(), value.getMonth(), 1))
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() + DAYS_AHEAD - 1)
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= last
  const panelRef = useRef(null)

  useEffect(() => {
    panelRef.current?.querySelector('[aria-selected="true"]')?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const shift = (n) => setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1))

  return (
    <div ref={panelRef} role="dialog" aria-label="Choose a date" className="absolute inset-x-4 top-1/2 z-20 -translate-y-1/2 rounded-2xl border border-gold-300/30 bg-noir-900/95 p-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:inset-x-6">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month" className="grid size-8 place-items-center rounded-full border border-cream-50/15 disabled:opacity-25">
          <IconArrow className="size-3.5 rotate-180" />
        </button>
        <p className="font-display text-xl">{monthTitle(view)}</p>
        <button type="button" onClick={() => shift(1)} disabled={!canNext} aria-label="Next month" className="grid size-8 place-items-center rounded-full border border-cream-50/15 disabled:opacity-25">
          <IconArrow className="size-3.5" />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {WEEK.map((w) => (
          <span key={w} className="text-[10px] tracking-[0.14em] text-cream-300 uppercase">
            {w}
          </span>
        ))}
        {monthGrid(view.getFullYear(), view.getMonth()).map((d, i) => {
          if (!d) return <span key={i} />
          const out = d < today || d > last
          const on = d.getTime() === value.getTime()
          const isToday = d.getTime() === today.getTime()
          return (
            <button
              key={i}
              type="button"
              disabled={out}
              aria-selected={on}
              aria-label={`${longDate(d)}${isFewLeft(d) ? ', few seats left' : ''}`}
              onClick={() => onPick(d)}
              className={`relative mx-auto grid size-9 place-items-center rounded-full text-[13px] transition-colors ${
                on ? 'bg-gold-400 font-semibold text-noir-950' : out ? 'text-cream-50/20' : 'text-cream-50 hover:bg-cream-50/10'
              } ${isToday && !on ? 'ring-1 ring-gold-300/70' : ''}`}
            >
              {d.getDate()}
              {!out && isFewLeft(d) && <span aria-hidden="true" className={`absolute bottom-1 size-1 rounded-full ${on ? 'bg-noir-950' : 'bg-blush-400'}`} />}
            </button>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-cream-300">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-blush-400" /> Few seats left
        </span>
        <button type="button" onClick={onClose} className="tracking-[0.16em] uppercase hover:text-gold-300">
          Close
        </button>
      </div>
    </div>
  )
}

function ReserveChair() {
  const [today] = useState(() => startOfDay(new Date()))
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [artist, setArtist] = useState(ANY)
  const [occasion, setOccasion] = useState('')
  const [people, setPeople] = useState(1)
  const [date, setDate] = useState(today)
  const [calOpen, setCalOpen] = useState(false)
  const [slot, setSlot] = useState('')
  const [where, setWhere] = useState('salon')
  const [quoteTried, setQuoteTried] = useState(false)

  const svc = BOOKING_SERVICES.find((s) => s.key === service)
  const who = ARTISTS.find((a) => a.slug === artist)
  const dayIdx = dayIndexOf(date, today)
  const ready = Boolean(svc && slot)
  const whereText = where === 'home' ? 'Your team at my home / venue' : 'I’ll visit the salon'

  // Specialists for the chosen service come first in the artist list.
  const specialists = svc ? ARTISTS.filter((a) => svc.artists.includes(a.slug)) : []
  const others = svc ? ARTISTS.filter((a) => !svc.artists.includes(a.slug)) : ARTISTS

  const onService = (key) => {
    setService(key)
    const s = BOOKING_SERVICES.find((x) => x.key === key)
    if (s && artist !== ANY && !s.artists.includes(artist)) setArtist(s.artists[0])
  }

  const onDate = (d) => {
    setDate(d)
    setCalOpen(false)
    if (slot && isBooked(dayIndexOf(d, today), ALL_SLOTS.indexOf(slot))) setSlot('')
  }

  const details = [
    name && `• Name: ${name}`,
    phone && `• Phone: ${phone}`,
    `• Service: ${svc ? svc.label : 'Not sure yet'}`,
    occasion && `• Occasion: ${occasion}`,
    `• People: ${people}`,
    `• Artist: ${who ? who.name : 'Any expert'}`,
    `• Date: ${longDate(date)}`,
    slot && `• Time: ${slotLabel(slot)}`,
    `• Where: ${whereText}`,
  ]
    .filter(Boolean)
    .join('\n')

  // A quotation needs to know who is asking and for what.
  const QUOTE_FIELDS = [
    { key: 'name', label: 'Name', ok: name.trim() },
    { key: 'phone', label: 'Phone', ok: phone.trim() },
    { key: 'service', label: 'Service', ok: svc },
    { key: 'occasion', label: 'Occasion', ok: occasion },
    { key: 'time', label: 'Time', ok: slot },
  ]
  const quoteMissing = QUOTE_FIELDS.filter((f) => !f.ok).map((f) => f.key)
  const missingLabels = QUOTE_FIELDS.filter((f) => !f.ok).map((f) => f.label)
  const quoteReady = quoteMissing.length === 0
  const boxFor = (field) => (quoteTried && quoteMissing.includes(field) ? BOX.replace('border-cream-50/15', 'border-blush-400 ring-1 ring-blush-400/70 bg-blush-400/10') : BOX)

  const bookMsg = `Hi ${SALON.fullName}, please keep a seat for me.\n${details}\nPlease confirm. Thank you!`
  const quoteMsg = `Hi ${SALON.fullName}, could you send me a quotation?\n${details}\nThank you!`

  return (
    <section
      id={SECTION_IDS.booking}
      aria-labelledby="seat-title"
      className="relative overflow-clip bg-noir-950 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[560px] lg:flex-col"
    >
      {/* Desktop backdrop: the same photo, cover-fitted from the right, so the
          warm lamp-lit room fills the space behind the form */}
      <img
        src="/v1/booking/seat-1280.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width="1280"
        height="720"
        className="pointer-events-none absolute inset-x-0 top-[72px] bottom-0 hidden h-[calc(100%-72px)] w-full object-cover object-[right_center] blur-[2px] lg:block"
      />
      {/* Photo: height-fitted on desktop (whole artist + chair), a 4:5 crop on mobile */}
      <picture>
        <source media="(min-width: 1024px)" srcSet="/v1/booking/seat-1280.webp 1280w, /v1/booking/seat-1920.webp 1920w" sizes="100vw" />
        <img
          src="/v1/booking/seat-mobile-800.webp"
          srcSet="/v1/booking/seat-mobile-480.webp 480w, /v1/booking/seat-mobile-800.webp 800w"
          sizes="100vw"
          alt="An empty salon chair, with our bridal artist Pooja beside it smiling and holding a makeup brush"
          loading="lazy"
          decoding="async"
          width="800"
          height="1000"
          className="block aspect-[4/5] w-full object-cover lg:absolute lg:top-[72px] lg:left-0 lg:aspect-[16/9] lg:h-[calc(100%-72px)] lg:w-auto lg:max-w-none lg:object-[left_top] lg:[mask-image:linear-gradient(90deg,#000_62%,transparent_96%)]"
        />
      </picture>
      {/* Shade only behind the form, so the chair and artist stay clear */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,transparent_0%,transparent_45%,rgb(12_10_9/0.22)_65%,rgb(12_10_9/0.32)_100%)] lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-noir-950/80 to-transparent lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(125vw-6rem)] h-24 bg-gradient-to-b from-transparent to-noir-950 lg:hidden" />

      <div className="relative w-full px-5 pb-16 sm:px-8 lg:flex lg:min-h-0 lg:flex-1 lg:items-center lg:px-0 lg:pt-[80px] lg:pb-5">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="seat-form relative mx-auto -mt-10 w-full max-w-[560px] rounded-[28px] border border-cream-50/20 bg-noir-950/60 p-5 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.85)] backdrop-blur-xl sm:p-6 lg:mx-0 lg:mt-0 lg:w-[540px] short:lg:p-4"
        >
          <p className="text-[10px] tracking-[0.34em] text-gold-300 uppercase short:lg:hidden">Book an appointment</p>
          <h2 id="seat-title" className="mt-1 font-display text-[2.3rem] leading-none font-medium sm:text-5xl lg:text-[2.5rem] short:lg:mt-0 short:lg:text-[2rem]">
            Your seat <em className="text-foil font-semibold">is ready</em>
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-2.5 short:lg:mt-3 short:lg:gap-2">
            <div className={boxFor('name')}>
              <label htmlFor="seat-name" className={LABEL}>Your name<span aria-hidden="true" className="text-gold-300"> *</span></label>
              <input id="seat-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={CONTROL} />
            </div>
            <div className={boxFor('phone')}>
              <label htmlFor="seat-phone" className={LABEL}>Phone<span aria-hidden="true" className="text-gold-300"> *</span></label>
              <input id="seat-phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" className={CONTROL} />
            </div>

            <div className={boxFor('service')}>
              <label htmlFor="seat-service" className={LABEL}>Service<span aria-hidden="true" className="text-gold-300"> *</span></label>
              <select id="seat-service" value={service} onChange={(e) => onService(e.target.value)} className={`${SELECT} ${service ? '' : 'text-cream-300/70'}`}>
                <option value="" disabled>
                  Choose…
                </option>
                {BOOKING_SERVICES.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
            <div className={BOX}>
              <label htmlFor="seat-artist" className={LABEL}>Artist</label>
              <div className="flex items-center gap-2">
                {who && <img src={`/v1/artists/${who.slug}-400.webp`} alt="" width="20" height="20" className="size-5 shrink-0 rounded-full object-cover object-top" />}
                <select id="seat-artist" value={artist} onChange={(e) => setArtist(e.target.value)} className={SELECT}>
                  <option value={ANY}>Any expert</option>
                  {specialists.length > 0 && (
                    <optgroup label={`${svc.label} specialists`}>
                      {specialists.map((a) => (
                        <option key={a.slug} value={a.slug}>
                          {a.name} · {a.role}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label={specialists.length ? 'Also available' : 'Our artists'}>
                    {others.map((a) => (
                      <option key={a.slug} value={a.slug}>
                        {a.name} · {a.role}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
              <Chevron />
            </div>

            <div className={boxFor('occasion')}>
              <label htmlFor="seat-occasion" className={LABEL}>Occasion<span aria-hidden="true" className="text-gold-300"> *</span></label>
              <select id="seat-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} className={`${SELECT} ${occasion ? '' : 'text-cream-300/70'}`}>
                <option value="" disabled>
                  Choose…
                </option>
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
            <div className={BOX}>
              <span id="seat-people-label" className={LABEL}>Total people<span aria-hidden="true" className="text-gold-300"> *</span></span>
              <div role="group" aria-labelledby="seat-people-label" className="flex h-6 items-center justify-between">
                <button type="button" aria-label="One less person" disabled={people <= 1} onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid size-6 place-items-center rounded-full border border-cream-50/20 text-[15px] leading-none disabled:opacity-30">
                  −
                </button>
                <span aria-live="polite" className="text-[14px]">
                  {people} {people === 1 ? 'person' : 'people'}
                </span>
                <button type="button" aria-label="One more person" disabled={people >= MAX_PEOPLE} onClick={() => setPeople((p) => Math.min(MAX_PEOPLE, p + 1))} className="grid size-6 place-items-center rounded-full border border-cream-50/20 text-[15px] leading-none disabled:opacity-30">
                  +
                </button>
              </div>
            </div>

            <div className={BOX}>
              <span id="seat-date-label" className={LABEL}>Date<span aria-hidden="true" className="text-gold-300"> *</span></span>
              <button type="button" aria-labelledby="seat-date-label seat-date-value" aria-haspopup="dialog" aria-expanded={calOpen} onClick={() => setCalOpen(true)} className={`${CONTROL} pr-6 text-left`}>
                <span id="seat-date-value">{dayIdx === 0 ? `Today, ${date.getDate()} ${date.toLocaleDateString('en-IN', { month: 'short' })}` : longDate(date)}</span>
              </button>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="pointer-events-none absolute right-2.5 bottom-2 size-4 text-gold-300">
                <rect x="3" y="4.5" width="14" height="12" rx="2" />
                <path d="M3 8.5h14M7 2.5v4M13 2.5v4" strokeLinecap="round" />
              </svg>
            </div>
            <div className={boxFor('time')}>
              <label htmlFor="seat-time" className={LABEL}>Time<span aria-hidden="true" className="text-gold-300"> *</span></label>
              <select id="seat-time" value={slot} onChange={(e) => setSlot(e.target.value)} className={`${SELECT} ${slot ? '' : 'text-cream-300/70'}`}>
                <option value="" disabled>
                  Choose…
                </option>
                {SLOT_GROUPS.map((g) => (
                  <optgroup key={g.label} label={g.label}>
                    {g.slots.map((s) => {
                      const booked = isBooked(dayIdx, ALL_SLOTS.indexOf(s))
                      return (
                        <option key={s} value={s} disabled={booked}>
                          {slotLabel(s)}
                          {booked ? ' · booked' : ''}
                        </option>
                      )
                    })}
                  </optgroup>
                ))}
              </select>
              <Chevron />
            </div>
          </div>

          {/* Where: visit the salon, or the team comes over */}
          <fieldset className="mt-2.5 short:lg:mt-2">
            <legend className="sr-only">Where should we do it?</legend>
            <div className="grid grid-cols-2 gap-2.5 short:lg:gap-2">
              {WHERE_OPTIONS.map((o) => {
                const on = where === o.key
                return (
                  <label
                    key={o.key}
                    className={`cursor-pointer rounded-xl border px-3 py-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-300 short:lg:py-1.5 ${
                      on ? 'border-gold-300 bg-gold-400/15' : 'border-cream-50/15 bg-noir-950/40 hover:border-cream-50/30'
                    }`}
                  >
                    <input type="radio" name="seat-where" value={o.key} checked={on} onChange={() => setWhere(o.key)} className="sr-only" />
                    <span className="flex items-center gap-2 text-[13px] leading-tight font-medium">
                      <span aria-hidden="true" className={`grid size-3.5 shrink-0 place-items-center rounded-full border ${on ? 'border-gold-300' : 'border-cream-50/40'}`}>
                        {on && <span className="size-1.5 rounded-full bg-gold-300" />}
                      </span>
                      {o.title}
                    </span>
                    <span className="mt-0.5 block pl-[22px] text-[11px] text-cream-300">{o.note}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {ready ? (
            <a
              href={whatsappLink(bookMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400 text-sm font-semibold text-noir-950 shadow-[0_10px_30px_-10px_rgb(217_173_98/0.8)] transition-transform hover:-translate-y-0.5 short:lg:mt-3 short:lg:h-11"
            >
              <IconWhatsApp className="size-[18px]" />
              Book my seat on WhatsApp
            </a>
          ) : (
            <p aria-live="polite" className="mt-3.5 flex h-12 w-full items-center justify-center rounded-full border border-dashed border-cream-50/25 text-sm text-cream-300 short:lg:mt-3 short:lg:h-11">
              {svc ? 'Now choose a time to book' : 'Choose a service and time to book'}
            </p>
          )}
          <div className="mt-2 grid grid-cols-2 gap-2.5 short:lg:gap-2">
            <a
              href={quoteReady ? whatsappLink(quoteMsg) : undefined}
              target={quoteReady ? '_blank' : undefined}
              rel="noopener noreferrer"
              role={quoteReady ? undefined : 'button'}
              tabIndex={0}
              aria-describedby={quoteTried && !quoteReady ? 'seat-quote-hint' : undefined}
              onClick={() => {
                if (quoteReady) return
                setQuoteTried(true)
                document.getElementById(`seat-${quoteMissing[0]}`)?.focus()
              }}
              onKeyDown={(e) => {
                if (!quoteReady && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  e.currentTarget.click()
                }
              }}
              className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-gold-300/50 text-[13px] text-gold-100 transition-colors hover:bg-gold-400/10"
            >
              <IconQuote className="size-4 text-gold-300" />
              Get a quotation
            </a>
            <a href={telLink()} className="flex h-10 items-center justify-center gap-2 rounded-full border border-cream-50/20 text-[13px] text-cream-50 transition-colors hover:border-cream-50/40">
              <IconPhone className="size-4 text-gold-300" />
              Call {SALON.phone}
            </a>
          </div>
          {quoteTried && !quoteReady ? (
            <p id="seat-quote-hint" role="alert" className="mt-2 text-center text-[12px] text-blush-200">
              Please fill these for a quotation: {missingLabels.join(', ')}
            </p>
          ) : (
            <p className="mt-2 text-center text-[11px] text-cream-300">
              <span className="text-gold-300">*</span> Needed for a quotation · {BOOKING_HOURS}
            </p>
          )}

          {calOpen && <Calendar today={today} value={date} onPick={onDate} onClose={() => setCalOpen(false)} />}
        </form>
      </div>
    </section>
  )
}

export default ReserveChair
