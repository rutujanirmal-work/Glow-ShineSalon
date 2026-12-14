// Version 2, section 2: "The Menu". Four tabs, four photo cards each, with
// the service details under every photo. Demo prices (placeholders until a
// real client's menu goes in). Photos live in public/v2/services (made by
// scripts/optimize-services-v2.mjs); keep the slugs in step with it.
export const MENU_PHOTO_WIDTHS = [360, 640]
export const MENU_PHOTO_SIZES = '(max-width: 1023px) 46vw, 300px'
export const menuSrcSet = (slug) => MENU_PHOTO_WIDTHS.map((w) => `/v2/services/${slug}-${w}.webp ${w}w`).join(', ')
export const menuPhoto = (slug) => `/v2/services/${slug}-360.webp`

export const MENU_TABS = [
  {
    id: 'hair',
    label: 'Hair',
    from: '₹279',
    items: [
      { name: 'Skin fade', photo: 'fade', note: 'Zero-to-top blend with a razor-sharp line-up.', time: '45 min', price: '₹299', tag: 'Bestseller', alt: 'Back view of a crisp skin fade haircut' },
      { name: 'Classic cut', photo: 'crop', note: 'Scissor and clipper cut, wash and style.', time: '40 min', price: '₹279', alt: 'Short textured crop haircut, front view' },
      { name: 'Hair colour', photo: 'colour', note: 'Ammonia-free, natural shades that last.', time: '60 min', price: '₹449', alt: 'Man with rich dark-brown coloured hair' },
      { name: 'Hair spa', photo: 'spa', note: 'Scalp scrub, nourishing mask and steam.', time: '45 min', price: '₹399', tag: 'New', alt: 'Man relaxing during a hair spa scalp massage' },
    ],
  },
  {
    id: 'beard',
    label: 'Beard',
    from: '₹249',
    items: [
      { name: 'Beard sculpt', photo: 'beard', note: 'Cheek line, fade-in and razor edges.', time: '30 min', price: '₹249', tag: 'Bestseller', alt: 'Side profile of a sharply sculpted beard' },
      { name: 'Hot-towel shave', photo: 'shave', note: 'Pre-oil, straight razor, cold towel finish.', time: '35 min', price: '₹299', alt: 'Man relaxing with a hot towel before a shave' },
      { name: 'Beard colour', photo: 'beardcolour', note: 'Covers greys with a natural, even tone.', time: '30 min', price: '₹349', alt: 'Man with an evenly coloured dark beard' },
      { name: 'Beard spa', photo: 'beardspa', note: 'Softening mask, warm oil and steam.', time: '30 min', price: '₹399', alt: 'Barber applying beard oil to a client' },
    ],
  },
  {
    id: 'skin',
    label: 'Skin',
    from: '₹299',
    items: [
      { name: 'Detan facial', photo: 'facial', note: 'Lifts sun tan and evens out skin tone.', time: '50 min', price: '₹399', tag: 'Bestseller', alt: 'Man relaxing during a detan facial' },
      { name: 'Charcoal clean-up', photo: 'cleanup', note: 'Deep pore cleanse with oil control.', time: '35 min', price: '₹349', alt: 'Man with fresh, clean skin after a clean-up' },
      { name: 'Hydra facial', photo: 'hydra', note: 'Cleanse, extract and deeply hydrate.', time: '60 min', price: '₹499', alt: 'Man receiving a hydra facial treatment' },
      { name: 'Manicure', photo: 'manicure', note: 'Shape, cuticle care and a clean buff.', time: '30 min', price: '₹299', alt: "Close-up of a man's hands during a manicure" },
    ],
  },
  {
    id: 'groom',
    label: 'Groom',
    from: '₹249',
    items: [
      { name: 'Wedding-day look', photo: 'groom', note: 'Cut, beard, facial and final styling.', time: '3 hrs', price: '₹449', tag: 'Bestseller', alt: 'Groom in an ivory sherwani with a neat beard' },
      { name: 'Saafa tying', photo: 'saafa', note: 'Traditional turban, tied at the venue.', time: '30 min', price: '₹249', alt: 'Groom wearing a red saafa turban' },
      { name: 'Sangeet look', photo: 'sangeet', note: 'Evening styling with a sharp beard finish.', time: '90 min', price: '₹399', alt: 'Man in a navy bandhgala styled for a sangeet' },
      { name: 'Groom + 2 friends', photo: 'squad', note: 'Groom look plus two cut and beard.', time: '3 hrs', price: '₹499', alt: 'Groom with two friends in matching kurtas' },
    ],
  },
]
