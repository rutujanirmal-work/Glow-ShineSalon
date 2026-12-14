// Version 2 hero, "The Sharp Line". Portrait lives in public/v2/hero (made by
// scripts/optimize-hero-v2.mjs). Keep WIDTHS/SIZES in step with the preload
// in v2.html.
export const HERO_WIDTHS = [480, 720, 1024]
export const HERO_SIZES = '(max-width: 1023px) 88vw, 460px'
export const heroSrcSet = () => HERO_WIDTHS.map((w) => `/v2/hero/portrait-${w}.webp ${w}w`).join(', ')

export const HERO_ALT = 'Man with a fresh skin fade and a sharp, short beard line in a white studio'

// Demo figures: placeholders until a real client's numbers go in.
export const HERO_TRUST = [
  { value: '4.9★', label: 'Google rating' },
  { value: '18,000+', label: 'Cuts delivered' },
  { value: '12 yrs', label: 'Behind the chair' },
]

export const HERO_TAG = { title: 'Skin fade + beard line', meta: '45 min', price: '₹449' }

// Quick picks under the hero; each jumps to booking.
export const QUICK_SERVICES = [
  { name: 'Haircut', price: '₹279' },
  { name: 'Beard sculpt', price: '₹249' },
  { name: 'Detan facial', price: '₹399' },
]

// Demo opening hours (24h clock), shared by the hero's "open now" dot.
export const OPEN_HOUR = 10
export const CLOSE_HOUR = 21
