// Version 3, section 7: "Who's coming?". Three packages each for her, for
// him, and for the two of them. `top` marks the most picked one. Prices
// are demo placeholders, kept low: no package goes above ₹2,499.
export const PACKAGES = {
  her: [
    { id: 'glow-ritual', name: 'Glow ritual', note: 'Skin that photographs well', items: [['Gold facial', 1299], ['Clean-up', 599], ['Blow-dry', 599]], price: 1799 },
    { id: 'party-ready', name: 'Party ready', note: 'Out the door in 2 hours', top: true, items: [['Clean-up', 599], ['Party waves', 899], ['Mani', 549]], price: 1499 },
    { id: 'pre-bridal', name: 'Pre-bridal', note: 'Four sittings before the day', items: [['Gold facial', 1299], ['Hair spa', 599], ['Clean-up', 599], ['Mani-pedi', 549]], price: 2299 },
  ],
  him: [
    { id: 'weekend-fix', name: 'Weekend fix', note: 'In and out in 45 minutes', items: [['Sunday fade', 399], ['Beard sculpt', 299]], price: 549 },
    { id: 'sharp-clean', name: 'Sharp & clean', note: 'Hair, beard and skin in one go', top: true, items: [['Textured crop', 449], ['Beard sculpt', 299], ['Clean-up', 599]], price: 999 },
    { id: 'groom-ready', name: 'Groom ready', note: 'Two sittings before the day', items: [['Hydra facial', 1299], ['Scalp spa', 599], ['Fade', 399], ['Beard line-up', 299]], price: 1999 },
  ],
  duo: [
    { id: 'date-night', name: 'Date night', note: 'Side by side, same time', items: [['Her · Blow-dry', 599], ['Him · Fade', 399], ['Him · Beard sculpt', 299]], price: 999 },
    { id: 'festive-pair', name: 'Festive pair', note: 'Matching for the photos', top: true, items: [['Her · Party waves', 899], ['Her · Clean-up', 599], ['Him · Textured crop', 449], ['Him · Clean-up', 599]], price: 1999 },
    { id: 'bride-groom', name: 'Bride & groom', note: 'Skin and hair prep for both', items: [['Her · Gold facial', 1299], ['Her · Hair spa', 599], ['Him · Hydra facial', 1299], ['Him · Scalp spa', 599]], price: 2499 },
  ],
}

export const separately = (p) => p.items.reduce((s, [, v]) => s + v, 0)
