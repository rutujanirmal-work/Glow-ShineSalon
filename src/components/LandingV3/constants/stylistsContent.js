// Version 3, section 4: "One Bench". Eight stylists photographed on the same
// chair in front of the same salon wall, so their portraits join into one
// team photo. Photos: public/v3/team/<id>-<360|560>.webp (2:3, cut by
// scripts/optimize-team-v3.mjs). Each stylist's signature service is one of
// the Before/After transformations, so the card can show their own work.
// Levels, ratings and free slots are demo placeholders.
export const TEAM_WIDTHS = [360, 560]
export const teamSrc = (id) => `/v3/team/${id}-560.webp`
export const teamSrcSet = (id) => TEAM_WIDTHS.map((w) => `/v3/team/${id}-${w}.webp ${w}w`).join(', ')

export const SKILLS = ['Haircut', 'Colour', 'Smoothing', 'Beard', 'Skin', 'Wedding']

export const STYLISTS = [
  { id: 'pooja', who: 'her', name: 'Pooja', level: 'Senior stylist', years: 9, skills: ['Smoothing', 'Haircut'], line: 'Frizz to glass, without the flat look.', rating: 4.9, reviews: 312, free: 'Today, 4:30 pm', work: 'keratin' },
  { id: 'neha', who: 'her', name: 'Neha', level: 'Colour director', years: 12, skills: ['Colour'], line: 'Hand-painted colour that grows out soft.', rating: 4.9, reviews: 428, free: 'Tomorrow, 11 am', work: 'balayage' },
  { id: 'simran', who: 'her', name: 'Simran', level: 'Senior stylist', years: 7, skills: ['Haircut', 'Colour'], line: 'Cuts that sit right on day one and day forty.', rating: 4.8, reviews: 265, free: 'Today, 6 pm', work: 'lob' },
  { id: 'kavya', who: 'her', name: 'Kavya', level: 'Bridal artist', years: 11, skills: ['Wedding', 'Skin'], line: 'Brides who still look like themselves.', rating: 5.0, reviews: 190, free: 'Sat, 10 am', work: 'bridal' },
  { id: 'arjun', who: 'him', name: 'Arjun', level: 'Master barber', years: 10, skills: ['Haircut', 'Beard'], line: 'Clean fades, sharp lines, no rush.', rating: 4.9, reviews: 540, free: 'Today, 3:15 pm', work: 'fade' },
  { id: 'vikram', who: 'him', name: 'Vikram', level: 'Groom specialist', years: 8, skills: ['Wedding', 'Skin', 'Beard'], line: 'Head-to-toe groom prep, start to finish.', rating: 4.9, reviews: 176, free: 'Tomorrow, 5 pm', work: 'groom' },
  { id: 'kabir', who: 'him', name: 'Kabir', level: 'Senior barber', years: 14, skills: ['Haircut', 'Colour'], line: 'Grey blending and textured crops.', rating: 4.8, reviews: 301, free: 'Today, 7 pm', work: 'crop' },
  { id: 'rehan', who: 'him', name: 'Rehan', level: 'Beard specialist', years: 6, skills: ['Beard', 'Skin'], line: 'Beards shaped to the face, not a template.', rating: 4.9, reviews: 244, free: 'Today, 5:45 pm', work: 'beard' },
]
