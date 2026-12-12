// Section 4, "The Hands Behind the Glow". Demo artists: names match the
// Before/After stories so the page tells one story. Stats are placeholders.
export const ARTIST_WIDTHS = [400, 640]
export const ARTIST_SIZES = '(max-width: 1023px) 58vw, 300px'

export const artistSrcSet = (slug) =>
  ARTIST_WIDTHS.map((w) => `/v1/artists/${slug}-${w}.webp ${w}w`).join(', ')

export const ARTISTS = [
  {
    slug: 'pooja',
    name: 'Pooja',
    role: 'Bridal Artist',
    years: 12,
    clients: '1,400+',
    trained: 'MAC Pro & airbrush certified',
    mantra: 'A bride should look like herself on her best day, not like someone else.',
    skills: ['HD & airbrush bridal', 'Saree & dupatta draping', 'Engagement & reception'],
    work: { src: '/v1/reveal/bridal-after-480.webp', label: 'South Indian bride' },
    occasions: ['wedding', 'party'],
    concerns: [],
  },
  {
    slug: 'simran',
    name: 'Simran',
    role: 'Senior Colourist',
    years: 9,
    clients: '2,100+',
    trained: "L'Oréal Professionnel colour expert",
    mantra: 'Colour should catch the light when you move, not shout when you stand still.',
    skills: ['Balayage & highlights', 'Global colour', 'Olaplex bond care'],
    work: { src: '/v1/reveal/balayage-after-480.webp', label: 'Honey balayage' },
    occasions: ['makeover', 'party'],
    concerns: ['colour'],
  },
  {
    slug: 'neha',
    name: 'Neha',
    role: 'Smoothing Expert',
    years: 8,
    clients: '1,800+',
    trained: 'Keratin, nanoplastia & hair botox',
    mantra: 'Good hair days should be the default, not a lucky accident.',
    skills: ['Keratin & nanoplastia', 'Hair botox', 'Precision cuts'],
    work: { src: '/v1/reveal/keratin-after-480.webp', label: 'Glass hair' },
    occasions: ['makeover', 'everyday'],
    concerns: ['frizz'],
  },
  {
    slug: 'kavya',
    name: 'Kavya',
    role: 'Skin Therapist',
    years: 7,
    clients: '1,200+',
    trained: 'HydraFacial & Dermalogica certified',
    mantra: 'Makeup is optional when your skin is happy.',
    skills: ['HydraFacial', 'Pre-bridal skin plans', 'De-tan & brightening'],
    work: { src: '/v1/reveal/glow-after-480.webp', label: 'Glass skin' },
    occasions: ['everyday', 'wedding'],
    concerns: ['skin'],
  },
  {
    slug: 'tanvi',
    name: 'Tanvi',
    role: 'Nail Artist',
    years: 5,
    clients: '900+',
    trained: 'Gel & acrylic extension specialist',
    mantra: 'Ten tiny canvases, and every one gets my full attention.',
    skills: ['Gel extensions', 'Bridal nail art', 'Spa manicure'],
    work: { src: '/v1/services/nails-480.webp', label: 'Gel nail art' },
    occasions: ['party', 'wedding'],
    concerns: ['nails'],
  },
]

export const QUIZ = [
  {
    key: 'occasion',
    question: "What's the occasion?",
    options: [
      { value: 'wedding', label: 'My wedding' },
      { value: 'party', label: 'A party' },
      { value: 'everyday', label: 'Everyday glow' },
      { value: 'makeover', label: 'Hair makeover' },
    ],
  },
  {
    key: 'concern',
    question: 'What bothers you most?',
    options: [
      { value: 'frizz', label: 'Frizz' },
      { value: 'skin', label: 'Dull skin' },
      { value: 'colour', label: 'Hair colour' },
      { value: 'nails', label: 'Nails' },
    ],
  },
]

// Concern counts double: it says more about the right hands than the occasion.
export function matchArtist({ occasion, concern }) {
  let best = 0
  let bestScore = -1
  ARTISTS.forEach((a, i) => {
    const score = (a.concerns.includes(concern) ? 2 : 0) + (a.occasions.includes(occasion) ? 1 : 0)
    if (score > bestScore) {
      best = i
      bestScore = score
    }
  })
  return best
}
