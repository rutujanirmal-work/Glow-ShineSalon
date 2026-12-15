// Version 3, section 8: "What touches you". Six products on the right
// (photos in public/v3/products/<id>-<w>.webp); the left side shows the
// hovered one, plus the hygiene rules.
export const PRODUCT_WIDTHS = [360, 560]
export const productSrc = (id, w = 560) => `/v3/products/${id}-${w}.webp`
export const productSrcSet = (id) => PRODUCT_WIDTHS.map((w) => `${productSrc(id, w)} ${w}w`).join(', ')

// Brand names are text only; the photos are unbranded stand-ins.
export const PRODUCTS = [
  { id: 'shampoo', brand: "L'Oréal Professionnel", name: 'Sulphate-free shampoo', for: 'Every wash, for her and him', used: 'All hair services' },
  { id: 'mask', brand: 'Olaplex', name: 'Bond repair mask', for: 'Coloured, smoothed or dry hair', used: 'Keratin, hair spa' },
  { id: 'serum', brand: 'Moroccanoil', name: 'Argan oil treatment', for: 'Frizz and shine after a blow-dry', used: 'Blow-dry, styling' },
  { id: 'beard-oil', brand: 'Beardo', name: 'Beard oil', for: 'A soft beard that does not itch', used: 'Beard sculpt, groom' },
  { id: 'vitc', brand: 'O3+', name: 'Vitamin C serum', for: 'Dull or tired skin', used: 'Facials, clean-up' },
  { id: 'spf', brand: "Cheryl's", name: 'Cleanser & SPF 50', for: 'Every skin service ends with it', used: 'Facials, bridal' },
]

export const HYGIENE = [
  'Tools autoclaved at 134°C after every guest',
  'Single-use blade, towel and gloves for you',
  'Patch test before any colour or chemical',
  'Brushes and combs washed and UV-boxed',
]

// The strip under the grid: every brand on the salon's shelf (demo list).
export const BRANDS = ["L'Oréal Professionnel", 'Olaplex', 'Moroccanoil', 'Kérastase', 'Beardo', 'O3+', "Cheryl's"]
