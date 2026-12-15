// Version 3, section 2: "Lookbook Wall". Real work, hers and his. Photos
// are reused from V1/V2/V3 and cut to two shapes in public/v3/wall
// (scripts/optimize-wall-v3.mjs): tall 3:4 and square, so the wall reads
// like a pinboard. src is the source the script cuts from. Prices are demo
// placeholders; bridal tops out at ₹2,499.
export const CATS = {
  her: ['Hair', 'Colour', 'Smoothing', 'Skin', 'Nails', 'Bridal'],
  him: ['Hair', 'Beard', 'Colour', 'Skin', 'Groom'],
}

export const LOOKS = [
  // For her
  { id: 'soft-bob', who: 'her', cat: 'Hair', name: 'Soft bob', what: 'Precision cut and blow-dry', time: '45 min', price: 699, shape: 'tall', src: 'v3/hero/bob-640', alt: 'Woman with a glossy chin-length bob' },
  { id: 'caramel', who: 'her', cat: 'Colour', name: 'Caramel balayage', what: 'Hand-painted lightening', time: '3 hrs', price: 1999, shape: 'square', src: 'v3/hero/balayage-640', alt: 'Woman with long caramel balayage waves' },
  { id: 'party-waves', who: 'her', cat: 'Hair', name: 'Party waves', what: 'Soft curls that hold all night', time: '40 min', price: 899, shape: 'square', src: 'v1/packages/party-560', alt: 'Woman with soft glossy waves' },
  { id: 'glass-keratin', who: 'her', cat: 'Smoothing', name: 'Glass keratin', what: 'Smooth and shiny for 3–4 months', time: '2 hrs', price: 1799, shape: 'tall', src: 'v3/hero/keratin-640', alt: 'Woman with sleek straight hair' },
  { id: 'gold-facial', who: 'her', cat: 'Skin', name: 'Gold glow facial', what: 'Deep cleanse and glow mask', time: '60 min', price: 1299, shape: 'tall', src: 'v1/services/skin-800', alt: 'Client during a gold facial' },
  { id: 'clean-hands', who: 'her', cat: 'Nails', name: 'Clean hands', what: 'Classic manicure', time: '40 min', price: 549, shape: 'square', src: 'v1/services/nails-800', alt: 'Manicure in progress' },
  { id: 'blow-dry', who: 'her', cat: 'Hair', name: 'Bouncy blow-dry', what: 'Wash, blow-dry and curls', time: '40 min', price: 599, shape: 'tall', src: 'v1/services/hair-800', alt: 'Stylist finishing a bouncy blow-dry' },
  { id: 'festive', who: 'her', cat: 'Bridal', name: 'Festive look', what: 'Hair, make-up and draping', time: '90 min', price: 1499, shape: 'tall', src: 'v1/packages/festive-560', alt: 'Woman in a festive look with a bun and flowers' },
  { id: 'clean-glow', who: 'her', cat: 'Skin', name: 'Lunch-break clean-up', what: 'Quick clean-up and mask', time: '30 min', price: 599, shape: 'square', src: 'v1/reveal/glow-after-800', alt: 'Woman with fresh, clear skin' },
  { id: 'engagement', who: 'her', cat: 'Bridal', name: 'Engagement look', what: 'Soft glam and waves', time: '2 hrs', price: 1999, shape: 'square', src: 'v1/packages/engagement-560', alt: 'Woman in an engagement look' },
  { id: 'the-big-day', who: 'her', cat: 'Bridal', name: 'The big day', what: 'Bridal hair, make-up and draping', time: '4 hrs', price: 2499, shape: 'tall', src: 'v3/hero/bridal-640', alt: 'Bride with a soft updo' },
  { id: 'reception', who: 'her', cat: 'Bridal', name: 'Reception look', what: 'Evening glam for the reception', time: '3 hrs', price: 2299, shape: 'square', src: 'v1/packages/royal-bride-560', alt: 'Woman in a reception look' },
  // For him
  { id: 'sunday-fade', who: 'him', cat: 'Hair', name: 'Sunday fade', what: 'Skin fade, wash and style', time: '45 min', price: 399, shape: 'tall', src: 'v3/hero/fade-640', alt: 'Man with a clean skin fade' },
  { id: 'beard-sculpt', who: 'him', cat: 'Beard', name: 'Beard sculpt', what: 'Shape, fade and oil', time: '30 min', price: 299, shape: 'square', src: 'v3/hero/beard-640', alt: 'Man with a sharply shaped beard' },
  { id: 'old-school-shave', who: 'him', cat: 'Beard', name: 'Old-school shave', what: 'Hot towel and straight razor', time: '30 min', price: 349, shape: 'square', src: 'v2/services/shave-640', alt: 'Man under a hot towel before a shave' },
  { id: 'textured-crop', who: 'him', cat: 'Hair', name: 'Textured crop', what: 'Short crop with a matte finish', time: '40 min', price: 449, shape: 'tall', src: 'v3/hero/crop-640', alt: 'Man with a short textured crop' },
  { id: 'grey-blend', who: 'him', cat: 'Colour', name: 'Brown blend', what: 'Natural-looking men’s colour', time: '45 min', price: 699, shape: 'tall', src: 'v2/services/colour-640', alt: 'Man with soft brown hair colour' },
  { id: 'charcoal', who: 'him', cat: 'Skin', name: 'Hydra facial', what: 'Deep cleanse for oily skin', time: '45 min', price: 1299, shape: 'square', src: 'v2/services/hydra-640', alt: 'Man during a hydra facial' },
  { id: 'scalp-spa', who: 'him', cat: 'Hair', name: 'Scalp spa', what: 'Hair spa with head massage', time: '40 min', price: 599, shape: 'square', src: 'v2/services/spa-640', alt: 'Man getting a head massage' },
  { id: 'salt-pepper', who: 'him', cat: 'Beard', name: 'Beard colour', what: 'Even, natural beard colour', time: '30 min', price: 399, shape: 'tall', src: 'v2/services/beardcolour-640', alt: 'Man with a dark, even beard' },
  { id: 'clean-up', who: 'him', cat: 'Skin', name: 'Quick clean-up', what: 'Cleanse, scrub and mask', time: '30 min', price: 599, shape: 'tall', src: 'v2/services/cleanup-640', alt: 'Man with fresh, clean skin' },
  { id: 'groom-ready', who: 'him', cat: 'Groom', name: 'Groom ready', what: 'Cut, beard and facial', time: '2 hrs', price: 1499, shape: 'square', src: 'v3/hero/groom-640', alt: 'Groom with a neat cut and beard' },
  { id: 'safa', who: 'him', cat: 'Groom', name: 'Safa & styling', what: 'Turban tying and final touch', time: '45 min', price: 799, shape: 'tall', src: 'v2/services/saafa-640', alt: 'Groom in a red safa and sherwani' },
]

export const wallSrc = (id) => `/v3/wall/${id}.webp`
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
