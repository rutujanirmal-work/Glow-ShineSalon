// Version 2, section 4: "The Roster". The barbers shown like a team sheet:
// big names, one portrait, and each barber's "player stats". Photos live in
// public/v2/barbers (made by scripts/optimize-barbers-v2.mjs).
// Names, numbers and stats are demo placeholders; the first three match the
// barbers named in the Cut Timeline.
export const BARBER_WIDTHS = [400, 720]
export const BARBER_SIZES = '(max-width: 1023px) 80vw, 380px'
export const barberSrcSet = (slug) =>
  BARBER_WIDTHS.map((w) => `/v2/barbers/${slug}-${w}.webp ${w}w`).join(', ')
export const barberSrc = (slug) => `/v2/barbers/${slug}-720.webp`

// How long each barber stays up before the roster moves on by itself.
export const ROSTER_STEP_MS = 5500

// Weekday slots each chair still has free, as "HH:MM" in 24 h.
const SLOTS = {
  arjun: ['12:30', '16:30', '19:00'],
  kabir: ['11:00', '15:00', '18:30'],
  rehan: ['13:00', '17:30', '20:00'],
  vikram: ['14:00', '18:00'],
}

// The next slot that has not passed yet, or tomorrow's first one.
export function nextSlot(slug, now = new Date()) {
  const mins = now.getHours() * 60 + now.getMinutes()
  const fmt = (s) => {
    const [h, m] = s.split(':').map(Number)
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
  }
  const today = SLOTS[slug].find((s) => {
    const [h, m] = s.split(':').map(Number)
    return h * 60 + m > mins + 30
  })
  return today ? `Today, ${fmt(today)}` : `Tomorrow, ${fmt(SLOTS[slug][0])}`
}

export const BARBERS = [
  {
    slug: 'arjun',
    first: 'Arjun',
    last: 'Mehra',
    role: 'Fade specialist',
    years: 9,
    cuts: '9,800+',
    rating: '4.9',
    quote: 'A good fade should look like it grew that way.',
    stats: [
      { label: 'Fades', value: 98 },
      { label: 'Beards', value: 84 },
      { label: 'Styling', value: 90 },
    ],
    alt: 'Arjun, fade specialist, holding clippers in a black apron',
  },
  {
    slug: 'kabir',
    first: 'Kabir',
    last: 'Sethi',
    role: 'Beard artist',
    years: 7,
    cuts: '6,400+',
    rating: '4.9',
    quote: 'A beard should fit the jaw, not the trend.',
    stats: [
      { label: 'Fades', value: 86 },
      { label: 'Beards', value: 97 },
      { label: 'Styling', value: 88 },
    ],
    alt: 'Kabir, beard artist, with a neat full beard and a black apron',
  },
  {
    slug: 'rehan',
    first: 'Rehan',
    last: 'Khan',
    role: 'Senior stylist',
    years: 11,
    cuts: '11,200+',
    rating: '4.8',
    quote: 'Texture first. The cut should move when you do.',
    stats: [
      { label: 'Fades', value: 90 },
      { label: 'Beards', value: 85 },
      { label: 'Styling', value: 96 },
    ],
    alt: 'Rehan, senior stylist, holding a comb and scissors',
  },
  {
    slug: 'vikram',
    first: 'Vikram',
    last: 'Rao',
    role: 'Master barber · Founder',
    years: 15,
    cuts: '18,000+',
    rating: '5.0',
    quote: 'Every chair here gets the same hour I would want.',
    stats: [
      { label: 'Fades', value: 95 },
      { label: 'Beards', value: 94 },
      { label: 'Styling', value: 95 },
    ],
    alt: 'Vikram, master barber and founder, with salt-and-pepper beard',
  },
]
