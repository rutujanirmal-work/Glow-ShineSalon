// Version 2, section 3: "The Cut Timeline". Three transformations, each in
// three stages of the same chair. Photos live in public/v2/timeline (made by
// scripts/optimize-timeline-v2.mjs): <look>-<stage>-<width>.webp.
// Barbers, times and prices are demo placeholders.
export const TIMELINE_WIDTHS = [480, 800]
export const TIMELINE_SIZES = '(max-width: 1023px) 92vw, 520px'
export const stageSrcSet = (look, stage) =>
  TIMELINE_WIDTHS.map((w) => `/v2/timeline/${look}-${stage}-${w}.webp ${w}w`).join(', ')
export const stageSrc = (look, stage) => `/v2/timeline/${look}-${stage}-800.webp`

export const STAGES = ['before', 'mid', 'final']

// How long each stage holds when the timeline plays on its own.
export const PLAY_STEP_MS = 2600

export const LOOKS = [
  {
    id: 'fade',
    label: 'Skin fade',
    barber: 'Arjun',
    role: 'Fade specialist',
    total: 45,
    price: '₹299',
    stages: [
      { at: 0, title: 'Walk-in', note: 'Six weeks of growth, heavy sides and no shape at the neckline.', alt: 'Man with overgrown hair before his skin fade' },
      { at: 20, title: 'Clipper work', note: 'Sides taken down from zero to two and blended up into the top.', alt: 'Man halfway through a skin fade, sides clipped' },
      { at: 45, title: 'The finish', note: 'Foil-shaver at the base, textured top and a razor line-up.', alt: 'Man with a finished crisp mid skin fade' },
    ],
  },
  {
    id: 'beard',
    label: 'Beard sculpt',
    barber: 'Kabir',
    role: 'Beard artist',
    total: 35,
    price: '₹249',
    stages: [
      { at: 0, title: 'Walk-in', note: 'Untamed growth, uneven cheeks and a lost neckline.', alt: 'Man with an untrimmed, uneven beard' },
      { at: 15, title: 'Shaping', note: 'Bulk removed and the beard squared to suit his jaw.', alt: 'Man halfway through a beard sculpt' },
      { at: 35, title: 'The finish', note: 'Hot towel, razor cheek line and a sharp, clean neckline.', alt: 'Man with a finished, sharply sculpted beard' },
    ],
  },
  {
    id: 'crop',
    label: 'Textured crop',
    barber: 'Rehan',
    role: 'Senior stylist',
    total: 50,
    price: '₹349',
    stages: [
      { at: 0, title: 'Walk-in', note: 'Long, flat and heavy on top with no movement.', alt: 'Man with long, flat hair before his textured crop' },
      { at: 25, title: 'Point cutting', note: 'Length off the top, point-cut for texture, low taper on the sides.', alt: 'Man halfway through a textured crop haircut' },
      { at: 50, title: 'The finish', note: 'Matte clay worked through for a choppy, natural fringe.', alt: 'Man with a finished textured crop haircut' },
    ],
  },
]
