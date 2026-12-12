// Section 5, "Your seat is ready". Availability here is demo data: a few
// slots read "Booked" so the calendar feels real. A live salon would read
// slots from its booking system instead.
export const BOOKING_HOURS = 'Open 10 am – 8 pm · All 7 days'

export const BOOKING_SERVICES = [
  { key: 'hair', label: 'Hair', artists: ['neha', 'simran'] },
  { key: 'colour', label: 'Colour', artists: ['simran'] },
  { key: 'skin', label: 'Skin', artists: ['kavya'] },
  { key: 'makeup', label: 'Makeup', artists: ['pooja'] },
  { key: 'bridal', label: 'Bridal', artists: ['pooja', 'kavya'] },
  { key: 'prewedding', label: 'Pre-wedding', artists: ['kavya', 'pooja'] },
  { key: 'nails', label: 'Nails', artists: ['tanvi'] },
]

export const OCCASIONS = ['Wedding', 'Engagement', 'Reception', 'Mehendi / Haldi', 'Party', 'Festive', 'Photoshoot', 'Just for me']

export const MAX_PEOPLE = 20

export const WHERE_OPTIONS = [
  { key: 'salon', title: 'I’ll visit the salon', note: 'At our studio' },
  { key: 'home', title: 'Send the team to me', note: 'Home or wedding venue' },
]

export const SLOT_GROUPS = [
  { label: 'Morning', slots: ['10:00', '10:30', '11:00', '11:30'] },
  { label: 'Afternoon', slots: ['12:30', '1:30', '2:30', '3:30'] },
  { label: 'Evening', slots: ['4:30', '5:30', '6:30', '7:00'] },
]

export const slotLabel = (slot) => {
  const g = SLOT_GROUPS.find((x) => x.slots.includes(slot))
  return g ? `${slot} ${g.label === 'Morning' ? 'am' : 'pm'}` : slot
}

// Deterministic "booked" pattern so the same slot stays booked on re-render.
export const isBooked = (dayIndex, slotIndex) => (dayIndex * 7 + slotIndex * 3) % 5 === 0

// Bookings open this many days ahead.
export const DAYS_AHEAD = 60

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const dayIndexOf = (date, today) => Math.round((startOfDay(date) - startOfDay(today)) / 86400000)
export const longDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
export const monthTitle = (d) => d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
export const isFewLeft = (d) => d.getDay() === 0 || d.getDay() === 6

// 6 weeks × 7 days for a month, Monday first; days outside the month are null.
export function monthGrid(year, month) {
  const first = new Date(year, month, 1)
  const lead = (first.getDay() + 6) % 7
  const total = new Date(year, month + 1, 0).getDate()
  return Array.from({ length: 42 }, (_, i) => {
    const day = i - lead + 1
    return day >= 1 && day <= total ? new Date(year, month, day) : null
  })
}
