// Section 9, "Sent from the chair". DEMO PLACEHOLDERS: every message, name,
// number and rating here is sample copy for the pitch. Before the site goes
// live, replace them with the salon's real guest messages or Google reviews
// (shared with each guest's permission). Never publish these as real reviews.

export const REVIEW_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'bridal', label: 'Bridal' },
  { key: 'hair', label: 'Hair' },
  { key: 'skin', label: 'Skin' },
  { key: 'nails', label: 'Nails' },
]

// highlight: [before, emphasised, after] shown big beside the phone.
// photo: an image sent with the message. voice: a voice note with its length
// and what was said (shown under it, so it reads without sound).
export const MESSAGES = [
  {
    id: 'riya',
    cat: 'bridal',
    name: 'Riya',
    service: 'Signature Bride',
    time: '10:42',
    text: 'Di thank you so much!! Sab ne poochha makeup kisne kiya 😍 Photos mein bhi bilkul natural lag raha tha.',
    photo: '/v1/packages/signature-bride-320.webp',
    highlight: ['Everyone asked ', 'who did my makeup', '.'],
  },
  {
    id: 'ananya',
    cat: 'hair',
    name: 'Ananya',
    service: 'Keratin Smooth',
    time: '11:05',
    voice: { length: '0:14', said: '3 weeks ho gaye, still zero frizz. Monsoon mein bhi!' },
    highlight: ['Three weeks later, ', 'still zero frizz', '.'],
  },
  {
    id: 'meher',
    cat: 'skin',
    name: 'Meher',
    service: 'Glow Club',
    time: '12:18',
    text: 'Office mein sab pooch rahe hain kaunsi cream use karti hoon 🙈 Glow Club best decision tha.',
    photo: '/v1/packages/glow-club-320.webp',
    highlight: ['Everyone at work asks ', 'what cream I use', '.'],
  },
  {
    id: 'sana',
    cat: 'bridal',
    name: 'Sana',
    service: 'Engagement Look',
    time: '13:30',
    text: 'Exactly what I showed in my reference pic ✨ Aur poora time itna calm feel hua.',
    photo: '/v1/packages/engagement-320.webp',
    highlight: ['It was ', 'exactly my reference picture', '.'],
  },
  {
    id: 'ishita',
    cat: 'nails',
    name: 'Ishita',
    service: 'Nail Club',
    time: '15:02',
    text: 'Gel nails 3 hafte baad bhi perfect 💅 Aur tools mere saamne pack se khole, loved that.',
    photo: '/v1/packages/nails-club-320.webp',
    highlight: ['They opened the tools ', 'right in front of me', '.'],
  },
  {
    id: 'kavita',
    cat: 'bridal',
    name: 'Kavita',
    service: 'Royal Bride · mother of the bride',
    time: '16:47',
    voice: { length: '0:21', said: 'Team ghar pe aayi, mehendi se reception tak sab time pe. Beti bahut khush thi.' },
    highlight: ['From mehendi to reception, ', 'always on time', '.'],
  },
  {
    id: 'nidhi',
    cat: 'hair',
    name: 'Nidhi',
    service: 'Honey Balayage',
    time: '18:10',
    text: 'Balayage is everything 🍯 3 friends already aapka number le chuke hain!',
    photo: '/v1/hero/balayage-480.webp',
    highlight: ['Three friends have ', 'already taken your number', '.'],
  },
  {
    id: 'pooja',
    cat: 'bridal',
    name: 'Pooja',
    service: 'Festive & Sangeet',
    time: '19:26',
    text: 'Sangeet ke liye 5 cousins ka makeup ek saath, sab ready on time. Superb team 🙌',
    photo: '/v1/packages/festive-320.webp',
    highlight: ['Five cousins, ', 'all ready on time', '.'],
  },
]

export const REVIEW_STATS = [
  { value: '4.9 ★', label: 'on Google · 1,200+ reviews' },
  { value: '78%', label: 'guests come back' },
  { value: '140+', label: 'brides this season' },
]
