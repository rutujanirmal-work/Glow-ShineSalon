// Version 1 services: "The Service Atelier". Four categories, five services
// each. Prices are demo values (starting prices in ₹) until a real salon's
// menu goes in. Images: public/v1/services (scripts/optimize-services-v1.mjs).
export const SERVICE_WIDTHS = [480, 800]
export const SERVICE_SIZES = '(max-width: 1023px) 92vw, 22vw'
export const serviceSrcSet = (slug) =>
  SERVICE_WIDTHS.map((w) => `/v1/services/${slug}-${w}.webp ${w}w`).join(', ')

export const SERVICE_CATEGORIES = [
  {
    slug: 'hair',
    label: 'Hair',
    title: 'The Hair Atelier',
    blurb: 'Couture colour, precision cuts and glass-shine smoothing by senior stylists.',
    alt: 'Stylist finishing glossy blow-dried waves on a client in a gold-lit salon',
    services: [
      { id: 'cut', name: 'Signature Cut & Style', note: 'Consultation, wash, precision cut, blow-dry', mins: 60, price: 2500 },
      { id: 'balayage', name: 'Balayage & Global Colour', note: 'Hand-painted, bond-protected colour', mins: 180, price: 9500, tag: 'Most loved' },
      { id: 'keratin', name: 'Keratin & Nanoplastia', note: 'Frizz-free, mirror-shine smoothing', mins: 150, price: 7500 },
      { id: 'bond', name: 'Bond Repair Ritual', note: 'Rebuilds damaged, coloured hair', mins: 75, price: 4500 },
      { id: 'spa', name: 'Luxury Hair Spa', note: 'Scalp massage, steam and deep mask', mins: 60, price: 3000 },
    ],
  },
  {
    slug: 'skin',
    label: 'Skin',
    title: 'The Skin Studio',
    blurb: 'Clinical-grade facials and glow rituals in private, candle-lit suites.',
    alt: 'Therapist applying a golden facial mask to a relaxed client',
    services: [
      { id: 'hydra', name: 'Hydra-Glow Facial', note: 'Deep cleanse, infusion, instant dewiness', mins: 75, price: 5500, tag: 'Signature' },
      { id: 'gold', name: '24K Gold Radiance Facial', note: 'Brightening gold-leaf ritual', mins: 60, price: 4500 },
      { id: 'lift', name: 'Anti-Ageing Lift', note: 'Firming massage and peptide mask', mins: 90, price: 7000 },
      { id: 'peel', name: 'Gentle Chemical Peel', note: 'Evens tone, fades marks', mins: 45, price: 4000 },
      { id: 'detan', name: 'Clean-up & De-tan', note: 'Quick refresh before any event', mins: 45, price: 2000 },
    ],
  },
  {
    slug: 'bridal',
    label: 'Bridal',
    title: 'The Bridal Suite',
    blurb: 'From pre-bridal glow to the final pin: your wedding look, perfected.',
    alt: 'Makeup artist giving final touches to an Indian bride',
    services: [
      { id: 'hd', name: 'HD Bridal Makeup', note: 'Makeup, hair, draping and jewellery setting', mins: 180, price: 25000 },
      { id: 'airbrush', name: 'Airbrush Bridal Makeup', note: 'Weightless, 16-hour flawless finish', mins: 210, price: 35000, tag: 'Premium' },
      { id: 'prebridal', name: 'Pre-Bridal Glow Plan', note: 'Skin, hair, hands and feet over 6 visits', mins: 360, label: '6 sittings', price: 30000 },
      { id: 'reception', name: 'Engagement / Reception Look', note: 'Soft glam with hairstyling', mins: 120, price: 15000 },
      { id: 'party', name: 'Bridesmaid & Family Glam', note: 'Per person, makeup and hair', mins: 90, price: 6000 },
    ],
  },
  {
    slug: 'nails',
    label: 'Nails',
    title: 'The Nail Bar',
    blurb: 'Sculpted extensions, couture nail art and indulgent spa rituals.',
    alt: 'Glossy nude-pink almond nails with delicate gold foil art',
    services: [
      { id: 'gel', name: 'Gel Polish Manicure', note: 'Chip-free shine for three weeks', mins: 45, price: 1500 },
      { id: 'ext', name: 'Extensions & Nail Art', note: 'Gel or acrylic, custom design', mins: 120, price: 3500, tag: 'Trending' },
      { id: 'chrome', name: 'Chrome & Gold-Foil Art', note: 'Mirror chrome, foils and charms', mins: 90, price: 2800 },
      { id: 'pedi', name: 'Signature Spa Pedicure', note: 'Soak, scrub, massage and polish', mins: 60, price: 2000 },
      { id: 'paraffin', name: 'Paraffin Hand Ritual', note: 'Warm wax for silk-soft hands', mins: 40, price: 1200 },
    ],
  },
]

export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`
export const formatMins = (m) => {
  const h = Math.floor(m / 60)
  const r = m % 60
  if (!h) return `${r} min`
  return r ? `${h} hr ${r} min` : `${h} hr${h > 1 ? 's' : ''}`
}
