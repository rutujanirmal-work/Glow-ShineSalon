// Version 2, section 5: "The Chair Schedule". The studio's live diary, like
// a calendar day view: one column per barber, 30-minute rows from opening to
// closing. Booked slots are grey, open ones can be picked, and a red line
// marks the time right now. Picking an open slot fills the confirm panel,
// which books it on WhatsApp. On a phone one barber shows at a time.
import { useEffect, useMemo, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { CLOSE_HOUR, OPEN_HOUR } from '../constants/heroContent'
import {
  BOOK_SERVICES,
  SCHEDULE_BARBERS,
  SLOTS,
  barberThumb,
  makeDay,
  slotLabel,
  slotMinutes,
  slotsFor,
  MAX_DAYS_AHEAD,
  dayInfo,
  firstBookableOffset,
  upcomingDays,
} from '../constants/scheduleContent'
import MonthPicker from './MonthPicker'
import { IconArrow, IconWhatsApp } from './V2Icons'

const ROW = 'minmax(26px, 1fr)'

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return now
}

function ChairSchedule() {
  const now = useNow()
  const days = useMemo(() => upcomingDays(now), [now])
  const [chosen, setChosen] = useState(null) // a Date, or null for the first chip
  const day = useMemo(() => (chosen ? dayInfo(chosen, now) : days[0]), [chosen, now, days])
  const diary = useMemo(() => makeDay(day.date, day.offset), [day])
  const onChip = days.some((d) => d.offset === day.offset)
  const minDate = days[0].date
  const maxDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + firstBookableOffset(now) + MAX_DAYS_AHEAD)
  const [pick, setPick] = useState(null) // { barber, slot }
  const [serviceId, setServiceId] = useState(null)
  const [phoneBarber, setPhoneBarber] = useState(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [tried, setTried] = useState(false)
  const scrollRef = useRef(null)
  const panelRef = useRef(null)

  const nowMin = now.getHours() * 60 + now.getMinutes()
  const isToday = day.offset === 0
  const isPast = (i) => isToday && slotMinutes(i) < nowMin + 15
  const isFree = (b, i) => i < SLOTS && !diary[b][i] && !isPast(i)
  const fits = (b, start, len) => Array.from({ length: len }, (_, k) => isFree(b, start + k)).every(Boolean)

  const service = BOOK_SERVICES.find((s) => s.id === serviceId) || null
  const pickLen = service ? slotsFor(service) : 1

  const openCount = diary.reduce((n, row) => n + row.filter((x, i) => !x && !isPast(i)).length, 0)
  const bookedCount = diary.reduce((n, row) => n + row.filter((x, i) => x && x.start === i).length, 0)

  // Start the diary near the current time today.
  useEffect(() => {
    const el = scrollRef.current
    if (!el || !isToday) {
      if (el) el.scrollTop = 0
      return
    }
    const first = Math.max(0, Math.floor((nowMin - OPEN_HOUR * 60) / 30) - 1)
    el.scrollTop = (first / SLOTS) * el.scrollHeight
    // Only when the day changes, not every minute.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day.offset])

  const choose = (b, i) => {
    setPick({ barber: b, slot: i })
    if (service && !fits(b, i, slotsFor(service))) setServiceId(null)
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    }
  }
  const changeDay = (date) => {
    setChosen(date)
    setPick(null)
  }

  const phoneOk = /^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))
  const ready = pick && service && name.trim().length > 1 && phoneOk
  const barber = pick ? SCHEDULE_BARBERS[pick.barber] : null
  const message =
    pick && service
      ? `Hi ${SALON.name}, I'd like to book ${service.name} (${service.price}) with ${barber.first} on ${day.label === 'Today' || day.label === 'Tomorrow' ? day.label.toLowerCase() : day.label}, ${day.sub} at ${slotLabel(pick.slot)}. Name: ${name.trim()}. Phone: ${phone.trim()}.`
      : ''

  // "Now" line position inside the diary, today only.
  const nowFrac = (nowMin - OPEN_HOUR * 60) / ((CLOSE_HOUR - OPEN_HOUR) * 60)
  const showNow = isToday && nowFrac > 0 && nowFrac < 1

  return (
    <section
      id={SECTION_IDS.booking}
      aria-labelledby="schedule-title"
      className="relative bg-ink-50 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* ---------- Heading + days ---------- */}
        <div className="relative z-30 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
              <span className="h-px w-7 bg-ink-950" />
              05 · Book a chair
            </p>
            <h2
              id="schedule-title"
              className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
            >
              Grab an <em className="font-semibold">open</em> chair<span className="text-signal-500">.</span>
            </h2>
          </div>
          <div className="flex w-full items-stretch gap-1.5 sm:w-auto">
          <div className="-ml-5 min-w-0 flex-1 overflow-x-auto pl-5 [scrollbar-width:none] sm:ml-0 sm:pl-0">
            <div role="tablist" aria-label="Day" className="flex gap-1.5">
              {days.map((d) => (
                <button
                  key={d.offset}
                  type="button"
                  role="tab"
                  aria-selected={d.offset === day.offset}
                  onClick={() => changeDay(d.date)}
                  className={`flex shrink-0 flex-col items-start border px-3.5 py-2 text-left transition-colors ${
                    d.offset === day.offset
                      ? 'border-ink-950 bg-ink-950 text-white'
                      : 'border-ink-100 bg-white text-ink-950 hover:border-ink-950'
                  }`}
                >
                  <span className="font-display text-[1.15rem] leading-tight">{d.label}</span>
                  <span className={`text-[10px] tracking-[0.16em] uppercase ${d.offset === day.offset ? 'text-white/60' : 'text-ink-500'}`}>
                    {d.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <MonthPicker value={day.date} active={!onChip} min={minDate} max={maxDate} onPick={changeDay} />
          </div>
        </div>

        <div className="mt-7 grid gap-6 lg:mt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[minmax(0,1fr)] lg:short:mt-4">
          {/* ---------- Diary ---------- */}
          <div className="flex min-h-0 flex-col border border-ink-100 bg-white">
            {/* Barbers (tabs on a phone) */}
            <div className="grid grid-cols-4 border-b border-ink-100 lg:grid-cols-[3.6rem_repeat(4,minmax(0,1fr))]">
              <div className="hidden items-end p-2 text-[9px] tracking-[0.16em] text-ink-500 uppercase lg:flex">
                {bookedCount} booked
              </div>
              {SCHEDULE_BARBERS.map((b, i) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setPhoneBarber(i)}
                  aria-pressed={i === phoneBarber}
                  className={`flex flex-col items-center gap-1.5 border-l border-ink-100 px-1 py-2.5 first:border-l-0 lg:pointer-events-none lg:flex-row lg:justify-center lg:gap-2.5 lg:first:border-l ${
                    i === phoneBarber ? 'bg-ink-950 text-white lg:bg-transparent lg:text-ink-950' : 'text-ink-950'
                  }`}
                >
                  <img
                    src={barberThumb(b.slug)}
                    alt=""
                    width="32"
                    height="32"
                    loading="lazy"
                    decoding="async"
                    className="size-8 rounded-full bg-ink-50 object-cover object-top"
                  />
                  <span className="font-display text-[1.05rem] leading-none sm:text-[1.2rem]">{b.first}</span>
                </button>
              ))}
            </div>

            {/* Rows */}
            <div ref={scrollRef} className="relative lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:[scrollbar-width:thin]">
              <div
                className="relative grid grid-cols-[3.6rem_minmax(0,1fr)] lg:grid-cols-[3.6rem_repeat(4,minmax(0,1fr))]"
                style={{ gridTemplateRows: `repeat(${SLOTS}, ${ROW})` }}
              >
                {/* Time axis */}
                {Array.from({ length: SLOTS }, (_, i) => (
                  <div
                    key={`t${i}`}
                    style={{ gridColumn: 1, gridRow: i + 1 }}
                    className={`pt-1 pr-2 text-right text-[10px] text-ink-500 tabular-nums ${i % 2 ? '' : 'border-t border-ink-100'}`}
                  >
                    {i % 2 ? '' : slotLabel(i).replace(':00', '')}
                  </div>
                ))}

                {/* Columns */}
                {SCHEDULE_BARBERS.map((b, bi) => {
                  const cells = []
                  const sel = pick && pick.barber === bi ? pick : null
                  // Slots under the picked block (after its first one) are skipped.
                  const covered = (i) => sel && i > sel.slot && i < sel.slot + pickLen
                  Array.from({ length: SLOTS }, (_, k) => k).forEach((i) => {
                    if (covered(i)) return
                    const booking = diary[bi][i]
                    const col = { '--c': bi + 2, gridRow: `${i + 1} / span 1` }
                    // One column on a phone, the barber's own column on desktop.
                    const colClass = `[grid-column:2] lg:[grid-column:var(--c)] ${bi === phoneBarber ? '' : 'hidden lg:block'}`
                    if (sel && i === sel.slot) {
                      cells.push(
                        <div
                          key={`s${i}`}
                          style={{ '--c': bi + 2, gridRow: `${i + 1} / span ${pickLen}` }}
                          className={`v2-in relative z-10 m-[2px] flex flex-col justify-between bg-ink-950 px-2.5 py-1.5 text-white ${colClass}`}
                        >
                          <span className="text-[10px] tracking-[0.14em] uppercase">Your chair</span>
                          {pickLen > 1 && <span className="font-display text-[0.95rem] leading-none italic">{service?.name}</span>}
                        </div>,
                      )
                      return
                    }
                    if (booking) {
                      if (booking.start !== i) return
                      cells.push(
                        <div
                          key={`b${i}`}
                          style={{ '--c': bi + 2, gridRow: `${i + 1} / span ${booking.len}` }}
                          className={`m-[2px] overflow-hidden bg-ink-100/70 px-2.5 py-1 ${isPast(i) ? 'opacity-50' : ''} ${colClass}`}
                        >
                          <span className="block truncate text-[10px] text-ink-500">
                            {booking.label} <span className="text-ink-300">· booked</span>
                          </span>
                        </div>,
                      )
                      return
                    }
                    if (isPast(i)) {
                      cells.push(<div key={`p${i}`} style={col} className={`m-[2px] ${colClass}`} />)
                      return
                    }
                    cells.push(
                      <button
                        key={`f${i}`}
                        type="button"
                        style={col}
                        onClick={() => choose(bi, i)}
                        aria-label={`Book ${b.first} at ${slotLabel(i)}`}
                        className={`group m-[2px] flex items-center border border-dashed border-ink-100 px-2.5 text-left text-[10px] text-ink-300 transition-colors hover:border-solid hover:border-ink-950 hover:bg-ink-950 hover:text-white focus-visible:bg-ink-950 focus-visible:text-white ${colClass}`}
                      >
                        <span className="group-hover:hidden">+ Open</span>
                        <span className="hidden tracking-[0.12em] uppercase group-hover:inline">Book {slotLabel(i, false)} →</span>
                      </button>,
                    )
                  })
                  return cells
                })}

                {/* Now */}
                {showNow && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 left-[3.1rem] z-20 flex items-center"
                    style={{ top: `${nowFrac * 100}%` }}
                  >
                    <span className="size-2 -translate-x-1 rounded-full bg-signal-500" />
                    <span className="h-px flex-1 bg-signal-500" />
                    <span className="absolute -top-2 right-1 bg-signal-500 px-1.5 text-[9px] tracking-[0.14em] text-white uppercase">
                      Now
                    </span>
                  </div>
                )}
              </div>
            </div>
            <p className="flex items-center justify-between border-t border-ink-100 px-3 py-2 text-[10px] tracking-[0.14em] text-ink-500 uppercase">
              <span>
                <span className="text-ink-950">{openCount}</span> open slots {day.label === 'Today' ? 'left today' : `on ${day.label}`}
              </span>
              <span className="hidden sm:inline">Tap an open slot to book</span>
            </p>
          </div>

          {/* ---------- Confirm ---------- */}
          <div ref={panelRef} className="scroll-mt-24 flex flex-col border border-ink-950 bg-white p-5 lg:min-h-0 lg:overflow-y-auto lg:[scrollbar-width:none] lg:short:p-4">
            <p className="text-[10px] tracking-[0.2em] text-ink-500 uppercase">Your booking</p>
            {pick ? (
              <p key={`${pick.barber}-${pick.slot}-${day.offset}`} className="v2-in mt-2 font-display text-[1.7rem] leading-tight text-ink-950 lg:short:text-[1.45rem]">
                {barber.first} <span className="text-ink-300">·</span> <em>{slotLabel(pick.slot)}</em>
                <span className="block text-[1.05rem] text-ink-500">
                  {day.label}, {day.sub}
                </span>
              </p>
            ) : (
              <p className="mt-2 font-display text-[1.45rem] leading-tight text-ink-300 italic">Pick an open slot in the diary.</p>
            )}

            <p className="mt-4 text-[10px] tracking-[0.2em] text-ink-500 uppercase lg:short:mt-3">Service</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {BOOK_SERVICES.map((s) => {
                const ok = !pick || fits(pick.barber, pick.slot, slotsFor(s))
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={!ok}
                    onClick={() => setServiceId(s.id)}
                    aria-pressed={s.id === serviceId}
                    title={ok ? `${s.min} min` : 'Not enough time in this slot'}
                    className={`border px-2.5 py-1.5 text-[12px] transition-colors lg:short:py-1 lg:short:text-[11.5px] disabled:cursor-not-allowed disabled:opacity-35 ${
                      s.id === serviceId
                        ? 'border-ink-950 bg-ink-950 text-white'
                        : 'border-ink-100 text-ink-950 enabled:hover:border-ink-950'
                    }`}
                  >
                    {s.name} <span className={s.id === serviceId ? 'text-white/60' : 'text-ink-500'}>{s.price}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 grid gap-1 lg:short:mt-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                  className={`h-11 w-full border-b lg:short:h-9 bg-transparent text-[15px] text-ink-950 outline-none placeholder:text-ink-300 focus:border-ink-950 ${
                    tried && name.trim().length < 2 ? 'border-signal-500' : 'border-ink-100'
                  }`}
                />
              </label>
              <label className="block">
                <span className="sr-only">Phone number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Phone (10 digits)"
                  className={`h-11 w-full border-b lg:short:h-9 bg-transparent text-[15px] text-ink-950 outline-none placeholder:text-ink-300 focus:border-ink-950 ${
                    tried && !phoneOk ? 'border-signal-500' : 'border-ink-100'
                  }`}
                />
              </label>
            </div>

            <div className="mt-auto pt-5 lg:short:pt-3">
              {ready ? (
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-12 items-center justify-center gap-3 bg-ink-950 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-signal-500"
                >
                  <IconWhatsApp className="size-4.5" />
                  Confirm on WhatsApp
                  <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setTried(true)}
                  className="flex h-12 w-full items-center justify-center gap-3 bg-ink-950/90 text-[11px] font-medium tracking-[0.2em] text-white uppercase"
                >
                  <IconWhatsApp className="size-4.5" />
                  Confirm on WhatsApp
                </button>
              )}
              <p className="mt-2 min-h-[1rem] text-[11px] text-ink-500">
                {tried && !ready
                  ? !pick
                    ? 'Pick an open slot first.'
                    : !service
                      ? 'Choose a service.'
                      : 'Add your name and a 10-digit phone number.'
                  : 'No advance payment. Free to reschedule.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChairSchedule
