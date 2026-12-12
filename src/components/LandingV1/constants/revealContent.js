// Version 1, section 3: "The Reveal Studio" (before / after).
// Client names, quotes and artists are demo content.
// Images: public/v1/reveal (scripts/optimize-reveal-v1.mjs).
export const REVEAL_WIDTHS = [480, 800]
export const REVEAL_SIZES = '(max-width: 1023px) 88vw, 34vw'
export const revealSrcSet = (slug, side) =>
  REVEAL_WIDTHS.map((w) => `/v1/reveal/${slug}-${side}-${w}.webp ${w}w`).join(', ')

export const REVEAL_STORIES = [
  {
    slug: 'keratin',
    from: 'Frizz',
    to: 'Glass Hair',
    client: 'Ananya, 31',
    service: 'Keratin Smoothing',
    time: '2.5 hrs',
    artist: 'Neha · Smoothing Expert',
    lasts: 'Up to 5 months',
    quote: 'I wake up and my hair is already done. Every single day.',
  },
  {
    slug: 'balayage',
    from: 'Dull',
    to: 'Honey Balayage',
    client: 'Ritika, 28',
    service: 'Hand-painted Balayage',
    time: '3 hrs',
    artist: 'Simran · Senior Colourist',
    lasts: '4–6 months',
    quote: 'Strangers stop me to ask where I get my hair done.',
  },
  {
    slug: 'glow',
    from: 'Tired',
    to: 'Glowing Skin',
    client: 'Meera, 35',
    service: 'Hydra-Glow Facial × 3',
    time: '75 min each',
    artist: 'Kavya · Skin Therapist',
    lasts: 'From session one',
    quote: "My skin hasn't looked this calm in years.",
  },
  {
    slug: 'bridal',
    from: 'Bare',
    to: 'Bride',
    client: 'Lakshmi, 27',
    service: 'South Indian Bridal',
    time: '3 hrs',
    artist: 'Pooja · Bridal Artist',
    lasts: '16+ hrs, flawless',
    quote: "My Kanjivaram, my jasmine, my glow. I felt like me, only more.",
  },
]
