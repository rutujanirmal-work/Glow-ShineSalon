// Version 1 hero: "The Glow Mirror". The same model in four looks; the
// visitor switches looks with the chips under the mirror.
// Images live in public/v1/hero (made by scripts/optimize-hero-v1.mjs).
// Keep WIDTHS/SIZES in step with the preload in index.html.
export const HERO_WIDTHS = [480, 720, 1024]
export const HERO_SIZES = '(max-width: 767px) 68vw, (max-width: 1279px) 36vw, 430px'

export const heroSrcSet = (slug) =>
  HERO_WIDTHS.map((w) => `/v1/hero/${slug}-${w}.webp ${w}w`).join(', ')

export const HERO_LOOKS = [
  {
    slug: 'balayage',
    chip: 'Balayage',
    title: 'Honey Balayage',
    meta: '3 hrs · Senior Colourist',
    alt: 'Woman with long caramel and honey balayage waves',
  },
  {
    slug: 'keratin',
    chip: 'Keratin Smooth',
    title: 'Glass-Shine Keratin',
    meta: '2.5 hrs · Smoothing Expert',
    alt: 'Woman with sleek, glossy, keratin-smoothed straight hair',
  },
  {
    slug: 'bridal',
    chip: 'Bridal Glam',
    title: 'Royal Bridal Look',
    meta: '4 hrs · Bridal Artist',
    alt: 'Indian bride with gajra bun, red dupatta and kundan jewellery',
  },
  {
    slug: 'facial',
    chip: 'Glow Facial',
    title: 'Hydra-Glow Facial',
    meta: '75 min · Skin Therapist',
    alt: 'Woman with dewy, radiant skin after a hydra facial',
  },
]

export const HERO_AUTOPLAY_MS = 5000

export const HERO_TRUST = [
  { value: '4.9★', label: 'Google rating' },
  { value: '25,000+', label: 'Women styled' },
  { value: '12 yrs', label: 'Of artistry' },
]
