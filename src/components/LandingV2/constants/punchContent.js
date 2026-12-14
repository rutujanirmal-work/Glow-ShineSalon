// Version 2, section 7: "The Punch Card". Memberships as barbershop loyalty
// cards: pay for five visits, the sixth is free. Per-visit prices match the
// V2 menu; card prices and validity are demo placeholders.
export const PUNCH_HOLES = 6

export const PUNCH_CARDS = [
  {
    id: 'cut',
    name: 'Cut Club',
    number: '0118',
    visit: 'Haircut',
    each: 279,
    price: 1199,
    perks: ['Any haircut, any barber', 'Wash and style included', 'Valid for 6 months'],
  },
  {
    id: 'groom',
    name: 'Full Groom',
    number: '0042',
    visit: 'Cut + beard',
    each: 449,
    price: 1899,
    featured: true,
    perks: ['Haircut and beard sculpt', 'Hot towel and filter coffee', 'Priority chair booking'],
  },
  {
    id: 'beard',
    name: 'Beard Club',
    number: '0207',
    visit: 'Beard sculpt',
    each: 249,
    price: 1099,
    perks: ['Sculpt, line-up or hot-towel shave', 'Beard oil finish', 'Valid for 6 months'],
  },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
// Six visits' worth, minus what the card costs.
export const savingOf = (c) => c.each * PUNCH_HOLES - c.price
export const perVisitOf = (c) => Math.round(c.price / PUNCH_HOLES)
