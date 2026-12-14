// Version 2, section 5: "The Chair Schedule". Today's diary for every chair,
// in 30-minute slots from opening to closing. Booked slots are demo data,
// made the same way on every visit for a given date, so the grid looks lived
// in. A real client can swap makeDay() for their booking system.
import { CLOSE_HOUR, OPEN_HOUR } from './heroContent'
import { BARBERS } from './rosterContent'

export const SLOT_MIN = 30
export const SLOTS = ((CLOSE_HOUR - OPEN_HOUR) * 60) / SLOT_MIN
// Quick day chips shown beside the heading; any later date comes from the
// calendar, up to MAX_DAYS_AHEAD. Demo bookings fill only the first
// BOOKED_DAYS days; every later day starts empty.
export const DAYS_AHEAD = 5
export const BOOKED_DAYS = 4
export const MAX_DAYS_AHEAD = 90

export const SCHEDULE_BARBERS = BARBERS.map(({ slug, first }) => ({ slug, first }))
export const barberThumb = (slug) => `/v2/barbers/${slug}-400.webp`

// Services that can be booked here, with how many slots each takes.
export const BOOK_SERVICES = [
  { id: 'fade', name: 'Skin fade', min: 45, price: '₹299' },
  { id: 'cut', name: 'Classic cut', min: 40, price: '₹279' },
  { id: 'beard', name: 'Beard trim', min: 30, price: '₹249' },
  { id: 'combo', name: 'Cut + beard', min: 75, price: '₹449' },
  { id: 'facial', name: 'Detan facial', min: 60, price: '₹399' },
]
export const slotsFor = (service) => Math.ceil(service.min / SLOT_MIN)

const BOOKED_LABELS = ['Skin fade', 'Beard trim', 'Classic cut', 'Cut + beard', 'Hot-towel shave', 'Detan facial']

// Minutes after midnight for a slot index, and its label.
export const slotMinutes = (i) => OPEN_HOUR * 60 + i * SLOT_MIN
export function slotLabel(i, withMeridiem = true) {
  const m = slotMinutes(i)
  const h = Math.floor(m / 60)
  const h12 = ((h + 11) % 12) + 1
  const mm = String(m % 60).padStart(2, '0')
  return withMeridiem ? `${h12}:${mm} ${h < 12 ? 'am' : 'pm'}` : `${h12}:${mm}`
}

// Small seeded random, so a date always shows the same bookings.
function seeded(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

// One day's diary: for each barber, an array of SLOTS entries, each either
// null (free) or { start, len, label } shared by the slots of one booking.
export function makeDay(date, dayOffset) {
  const key = date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate()
  if (dayOffset >= BOOKED_DAYS) return SCHEDULE_BARBERS.map(() => Array(SLOTS).fill(null))
  return SCHEDULE_BARBERS.map((_, b) => {
    const rand = seeded(key * 7 + b * 131)
    // Busier today and tomorrow, lighter further out.
    const busy = dayOffset === 0 ? 0.5 : dayOffset === 1 ? 0.44 : 0.34
    const row = Array(SLOTS).fill(null)
    let i = 0
    while (i < SLOTS) {
      if (rand() < busy) {
        const len = Math.min(SLOTS - i, 1 + Math.floor(rand() * 3))
        const booking = { start: i, len, label: BOOKED_LABELS[Math.floor(rand() * BOOKED_LABELS.length)] }
        for (let k = 0; k < len; k++) row[i + k] = booking
        i += len
      } else i += 1
    }
    return row
  })
}

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

// Today is over for booking once the last hour has started.
export const firstBookableOffset = (now = new Date()) =>
  now.getHours() * 60 + now.getMinutes() > CLOSE_HOUR * 60 - 60 ? 1 : 0

// A date as the schedule shows it: how many days from today, and its labels.
export function dayInfo(date, now = new Date()) {
  const d = startOfDay(date)
  const offset = Math.round((d - startOfDay(now)) / 86_400_000)
  const label =
    offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' })
  return { offset, date: d, label, sub: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) }
}

// The quick chips: the next few days, starting today (or tomorrow once
// today is nearly over).
export function upcomingDays(now = new Date()) {
  const first = firstBookableOffset(now)
  return Array.from({ length: DAYS_AHEAD }, (_, k) =>
    dayInfo(new Date(now.getFullYear(), now.getMonth(), now.getDate() + first + k), now),
  )
}
