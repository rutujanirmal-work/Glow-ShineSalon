// Version 2, section 6: "The Five Senses". The studio told through what a
// guest sees, hears, smells, tastes and feels. Photos live in
// public/v2/senses (made by scripts/optimize-senses-v2.mjs).
// Playlist, scent and drinks are demo placeholders for the client to edit.
export const SENSE_WIDTHS = [360, 640]
export const SENSE_SIZES = '(max-width: 1023px) 78vw, 260px'
export const senseSrcSet = (slug) =>
  SENSE_WIDTHS.map((w) => `/v2/senses/${slug}-${w}.webp ${w}w`).join(', ')
export const senseSrc = (slug) => `/v2/senses/${slug}-640.webp`

// Tracks the "Hear" card cycles through.
export const PLAYLIST = [
  { title: 'Slow Sunday', artist: 'Studio playlist' },
  { title: 'Late Night Lo-fi', artist: 'Studio playlist' },
  { title: 'Monsoon Jazz', artist: 'Studio playlist' },
  { title: 'Sitar & Soft Keys', artist: 'Studio playlist' },
]
export const TRACK_MS = 6000

export const SENSES = [
  {
    id: 'see',
    word: 'See',
    photo: 'see',
    photoAlt: 'see-2',
    title: 'Clean lines, warm light',
    note: 'Matte black chairs, white oak and big mirrors. Nothing loud, nothing cluttered.',
    alt: 'The studio floor with black barber chairs and white oak shelves',
  },
  {
    id: 'hear',
    word: 'Hear',
    photo: 'hear',
    title: 'A playlist, not a radio',
    note: 'Soft music at talking volume. No TV, no shouting over clippers.',
    alt: 'A record player and speaker on a white oak shelf in the studio',
  },
  {
    id: 'smell',
    word: 'Smell',
    photo: 'smell',
    title: 'Cedarwood & vetiver',
    note: 'Our signature scent in the air, never harsh disinfectant.',
    alt: 'A diffuser and cedarwood candle on the studio counter',
  },
  {
    id: 'taste',
    word: 'Taste',
    photo: 'taste',
    title: 'On the house',
    note: 'Something to sip while you wait, or while we work.',
    drinks: ['Filter coffee', 'Cold brew', 'Mint lime water'],
    alt: 'A cup of filter coffee on the barber counter',
  },
  {
    id: 'touch',
    word: 'Touch',
    photo: 'touch',
    title: 'The hot towel',
    note: 'Steamed fresh for every guest, folded once, used once.',
    temp: 42,
    alt: 'A steaming rolled hot towel on a black tray',
  },
]
