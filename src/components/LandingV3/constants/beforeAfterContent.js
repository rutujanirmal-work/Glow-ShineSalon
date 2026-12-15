// Version 3, section 3: "Before / After". The same person before and after
// one visit. Photos: public/v3/ba/<id>-<before|after>-<400|640>.webp, all
// cut to one 4:5 frame (scripts/optimize-ba-v3.mjs) so the split line joins
// the halves. Stylists, counts and prices are demo placeholders; bridal
// tops out at ₹2,499.
export const BA_WIDTHS = [400, 640]
export const BA_SIZES = '(max-width: 1023px) 80vw, 420px'
export const baSrc = (id, side) => `/v3/ba/${id}-${side}-640.webp`
export const baSrcSet = (id, side) => BA_WIDTHS.map((w) => `/v3/ba/${id}-${side}-${w}.webp ${w}w`).join(', ')

export const TRANSFORMS = [
  // For her
  { id: 'keratin', who: 'her', name: 'Glass keratin', before: 'Frizzy, puffy hair that never sat flat.', steps: ['Clarifying wash', 'Keratin', 'Heat seal', 'Trim'], time: '2 hrs', stylist: 'Pooja', price: 1799, done: 640 },
  { id: 'balayage', who: 'her', name: 'Caramel balayage', before: 'Flat, one-tone hair with faded red ends.', steps: ['Strand test', 'Hand-painted lights', 'Gloss', 'Blow-dry'], time: '3 hrs', stylist: 'Neha', price: 1999, done: 410 },
  { id: 'lob', who: 'her', name: 'Glossy lob', before: 'Long, dry ends with no real shape.', steps: ['Wash', 'Lob cut', 'Chestnut gloss', 'Blow-dry'], time: '75 min', stylist: 'Simran', price: 1299, done: 520 },
  { id: 'bridal', who: 'her', name: 'The big day', before: 'Bare face, an everyday look.', steps: ['Skin prep', 'HD make-up', 'Flower bun', 'Saree draping'], time: '4 hrs', stylist: 'Kavya', price: 2499, done: 230 },
  // For him
  { id: 'fade', who: 'him', name: 'Sunday fade', before: 'Overgrown curls, heavy on the sides.', steps: ['Consult', 'Skin fade', 'Texture on top', 'Style'], time: '45 min', stylist: 'Arjun', price: 399, done: 1900 },
  { id: 'groom', who: 'him', name: 'Groom ready', before: 'Overgrown hair, patchy beard, tired skin.', steps: ['Taper cut', 'Beard line-up', 'Clean-up', 'Styling'], time: '2 hrs', stylist: 'Vikram', price: 1499, done: 310 },
  { id: 'crop', who: 'him', name: 'Textured crop', before: 'A long, messy fringe in the eyes.', steps: ['Wash', 'Crop cut', 'Taper', 'Matte finish'], time: '40 min', stylist: 'Kabir', price: 449, done: 1250 },
  { id: 'beard', who: 'him', name: 'Beard sculpt', before: 'A bushy beard with no shape.', steps: ['Hot towel', 'Bulk trim', 'Line-up', 'Beard oil'], time: '30 min', stylist: 'Rehan', price: 299, done: 1600 },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
