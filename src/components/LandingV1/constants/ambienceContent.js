// Section 6, "Step inside": a walk through the salon, one room at a time.
export const AMBIENCE_WIDTHS = [480, 960, 1440]
export const AMBIENCE_SIZES = '(max-width: 1023px) 100vw, 900px'
export const ambienceSrcSet = (slug) => AMBIENCE_WIDTHS.map((w) => `/v1/ambience/${slug}-${w}.webp ${w}w`).join(', ')

export const ROOMS = [
  {
    slug: 'reception',
    name: 'Reception & Tea Lounge',
    short: 'Lounge',
    line: 'Sip a cup of kesar-tulsi tea while your artist talks through your look. Family can wait in comfort, with tea and Wi-Fi on us.',
    feel: ['Welcoming', 'Warm', 'Unhurried'],
    alt: 'The reception of Glow & Shine Salon: a curved marble desk, velvet sofas, a brass tea trolley and fresh white flowers in warm light',
  },
  {
    slug: 'styling',
    name: 'Styling Floor',
    short: 'Styling',
    line: 'Bulb-lit mirrors, cognac chairs and space between every station. Each chair is cleaned and every cape changed for the next guest.',
    feel: ['Bright', 'Spacious', 'Calm'],
    alt: 'The styling floor: cognac leather chairs facing mirrors framed with warm bulbs, with a client having her hair blow-dried at the far end',
  },
  {
    slug: 'bridal-suite',
    name: 'Private Bridal Suite',
    short: 'Bridal suite',
    line: 'A private room for your big day. We steam your outfit, lock away your jewellery, and serve chai to everyone who comes along.',
    feel: ['Private', 'Romantic', 'Roomy'],
    alt: 'The private bridal suite: a gold-framed vanity mirror, an ivory makeup chair, a red embroidered lehenga on a stand and a cream sofa under a chandelier',
  },
  {
    slug: 'spa',
    name: 'Spa & Facial Room',
    short: 'Spa',
    line: 'Low light, soft music and warm towels. We patch-test your skin first, and every guest gets fresh, hot-washed linen.',
    feel: ['Quiet', 'Soothing', 'Dim'],
    alt: 'The spa room: a facial bed with white towels and rose petals, candles, an aroma diffuser and amber serum bottles on a wooden tray',
  },
  {
    slug: 'nails',
    name: 'Nail & Pedicure Lounge',
    short: 'Nails',
    line: 'Velvet pedicure chairs and 120+ vegan shades. Tools are sterilised and opened in front of you, with a fresh liner every time.',
    feel: ['Chic', 'Cheerful', 'Spotless'],
    alt: 'The nail lounge: blush velvet pedicure chairs with copper basins, a manicure bar and a wall of nail polish shades',
  },
]
