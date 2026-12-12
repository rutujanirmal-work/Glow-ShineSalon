// Section 8, "The Clean Promise": what happens between every two guests,
// plus what is (and isn't) on the product shelf. The numbers in STATS are
// demo placeholders until a real salon confirms them.
export const STANDARD_SIZES = '(max-width: 1023px) 100vw, 640px'
export const standardSrcSet = (slug) => `/v1/standards/${slug}-480.webp 480w, /v1/standards/${slug}-960.webp 960w`

export const RESET_STEPS = [
  {
    slug: 'sterilise',
    title: 'Tools sterilised at 134°C',
    line: 'Every scissor, comb and nail tool goes through a hospital-grade autoclave after each guest.',
    alt: 'A steel autoclave open on a marble counter with sterilised salon tools inside',
  },
  {
    slug: 'sealed-kit',
    title: 'Sealed kit, opened at your seat',
    line: 'Your tools arrive in a sealed pouch with a colour strip that proves they are sterile.',
    alt: 'A gloved hand tearing open a sealed pouch of manicure tools in front of a client',
  },
  {
    slug: 'fresh-linen',
    title: 'Fresh towels and cape',
    line: 'Towels and capes are hot-washed and used once. They are never shared between guests.',
    alt: 'Fresh folded towels and a black cape tied with ribbon on a brass trolley',
  },
  {
    slug: 'station',
    title: 'Chair and station wiped down',
    line: 'Chair, counter, mirror and handles are sanitised before you sit down.',
    alt: 'A gloved hand wiping a cognac leather salon chair beside a bulb-lit mirror',
  },
  {
    slug: 'patch-test',
    title: 'Patch test before colour or facials',
    line: 'New to a product? We try it on a small patch of your skin first, so there are no surprises.',
    alt: 'An artist dabbing a little cream on a client’s inner forearm for a patch test',
  },
  {
    slug: 'single-use',
    title: 'Single-use files and liners',
    line: 'Nail files, buffers and pedicure liners are new for every guest, then thrown away.',
    alt: 'A copper pedicure basin with a fresh liner and a wrapped single-use nail kit',
  },
]

export const SHELF = [
  { label: 'Cruelty-free', note: 'Nothing on our shelf is tested on animals.' },
  { label: 'Vegan colour', note: 'Hair colour and nail shades made without animal ingredients.' },
  { label: 'Sulphate-free', note: 'Gentle shampoos that keep colour and keratin lasting longer.' },
  { label: 'Dermatologist tested', note: 'Skin products checked for sensitive Indian skin.' },
]

export const STATS = [
  { value: '0', label: 'reused files or liners' },
  { value: '100%', label: 'tools from a sealed kit' },
  { value: '134°C', label: 'every autoclave cycle' },
]
