// Version 3 hero, "Photobooth": hers on one strip, his on the other.
// Photos are square head-and-shoulders portraits in public/v3/hero
// (scripts/optimize-hero-v3.mjs). Prices and times are demo placeholders.
// The first look is preloaded in v3.html: keep its srcset/sizes in step.
export const BOOTH_WIDTHS = [400, 640]
export const BOOTH_SIZES = '(max-width: 1023px) 42vw, 230px'
export const boothSrc = (slug) => `/v3/hero/${slug}-640.webp`
export const boothSrcSet = (slug) => BOOTH_WIDTHS.map((w) => `/v3/hero/${slug}-${w}.webp ${w}w`).join(', ')

export const LOOKS = [
  { slug: 'bob', name: 'Soft bob', for: 'Her', time: '45 min', price: '₹699', alt: 'Woman with a soft, glossy chin-length bob' },
  { slug: 'fade', name: 'Skin fade', for: 'Him', time: '45 min', price: '₹399', alt: 'Man with a clean skin fade and textured top' },
  { slug: 'balayage', name: 'Balayage', for: 'Her', time: '3 hrs', price: '₹1,999', alt: 'Woman with long caramel balayage waves' },
  { slug: 'beard', name: 'Beard sculpt', for: 'Him', time: '30 min', price: '₹299', alt: 'Man with a sharply shaped full beard' },
  { slug: 'keratin', name: 'Keratin smooth', for: 'Her', time: '2 hrs', price: '₹1,799', alt: 'Woman with sleek, straight, shiny hair' },
  { slug: 'crop', name: 'Textured crop', for: 'Him', time: '40 min', price: '₹449', alt: 'Man with a short textured crop' },
  { slug: 'bridal', name: 'Bridal glow', for: 'Her', time: '4 hrs', price: '₹2,499', alt: 'Bride with a soft updo and glowing makeup' },
  { slug: 'groom', name: 'Groom ready', for: 'Him', time: '2 hrs', price: '₹1,499', alt: 'Groom with a neat cut and trimmed beard' },
]

export const HERO_TRUST = [
  ['4.9★', 'Google rating'],
  ['18k+', 'Happy clients'],
  ['12', 'Stylists'],
]
