// Version 3, section 6: "The Floor Plan". Five rooms of the same salon,
// laid out the way the building is: reception on the left, the two wings
// in the middle, wash & spa and the bridal suite at the back. Photos:
// public/v3/rooms/<id>-<960|1536>.webp (3:2, scripts/optimize-rooms-v3.mjs).
// Chair counts and sizes are demo placeholders.
export const roomSrc = (id) => `/v3/rooms/${id}-960.webp`
export const roomSrcSet = (id) => `/v3/rooms/${id}-960.webp 960w, /v3/rooms/${id}-1536.webp 1536w`

// col / row: where the room sits on the plan (reception spans both rows).
export const ROOMS = [
  { id: 'reception', name: 'Reception & lounge', size: '320 sq ft', col: 1, row: 0, line: 'Coffee on the table and a two-minute chat with your stylist before anything starts.', facts: ['Free coffee & tea', 'Wi-Fi', 'Kids welcome'], alt: 'Salon reception with an oak desk, cream sofa and a round brass mirror' },
  { id: 'her-wing', name: 'Her wing', size: '480 sq ft', col: 2, row: 1, line: 'Screened off by frosted glass, so it stays private. Women stylists on request.', facts: ['6 chairs', 'Private', 'Women stylists'], alt: "Women's styling area with round brass mirrors behind a frosted glass partition" },
  { id: 'his-wing', name: 'His wing', size: '360 sq ft', col: 2, row: 2, line: 'Barber chairs, hot towels and a proper straight-razor counter.', facts: ['4 chairs', 'Hot towels', 'Walk-ins welcome'], alt: "Men's barber area with three leather barber chairs and round mirrors" },
  { id: 'wash-spa', name: 'Wash & spa', size: '260 sq ft', col: 3, row: 1, line: 'A dim, quiet room for washes, head massage and hair spa.', facts: ['3 recliners', 'Head massage', 'Fresh towel each time'], alt: 'Quiet wash room with three reclining wash chairs and warm wall lights' },
  { id: 'bridal-suite', name: 'Bridal suite', size: '300 sq ft', col: 3, row: 2, line: 'A closed room for the bride, her mother and one friend. Nobody walks through.', facts: ['Private room', 'Draping help', 'Up to 3 guests'], alt: 'Bridal suite with a lit vanity mirror, a velvet sofa and a bridal saree on a rail' },
]

export const SALON_FACTS = ['1,800 sq ft', '14 chairs', 'Sterilised kits', 'Wheelchair access', 'Free parking']
