// Demo salon details shared by every version. The phone shown on screen is
// a placeholder; calls (dial) and WhatsApp actually go to Auto Appy, the
// demo's maker, until a real client's details go in.
export const SALON = {
  name: 'Glow & Shine',
  fullName: 'Glow & Shine Salon',
  phone: '+91 98765 43210',
  dial: '+919307361387',
  whatsapp: '919307361387',
  rating: '4.9',
}

export const whatsappLink = (text) =>
  `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(text)}`

export const telLink = () => `tel:${SALON.dial}`

// Section ids, used by navbar links and the sections themselves.
export const SECTION_IDS = {
  services: 'services',
  transformations: 'transformations',
  artists: 'artists',
  booking: 'book',
  ambience: 'the-salon',
  packages: 'packages',
  standards: 'standards',
  reviews: 'reviews',
  visit: 'visit',
}
