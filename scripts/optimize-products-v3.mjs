// V3 products: cut the 3x2 product grid (1536x1024, thin white gaps) into
// six square shots at 360 and 560 wide.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const FILE = 'C:/Users/OMKAR/OneDrive/Desktop/Salon/v3/08-products/products.png'
const OUT = 'public/v3/products'
const NAMES = ['shampoo', 'mask', 'serum', 'beard-oil', 'vitc', 'spf']
mkdirSync(OUT, { recursive: true })

const { data, info } = await sharp(FILE).greyscale().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const whiteCol = (x) => { let n = 0; for (let y = 0; y < H; y++) if (data[y * W + x] > 240) n++; return n / H }
const whiteRow = (y) => { let n = 0; for (let x = 0; x < W; x++) if (data[y * W + x] > 240) n++; return n / W }
const best = (from, to, f) => { let p = from, s = -1; for (let i = from; i < to; i++) { const v = f(i); if (v > s) { s = v; p = i } } return p }
const x1 = best(Math.round(W * 0.28), Math.round(W * 0.39), whiteCol)
const x2 = best(Math.round(W * 0.61), Math.round(W * 0.72), whiteCol)
const y1 = best(Math.round(H * 0.42), Math.round(H * 0.58), whiteRow)
const g = 14
const cols = [[0, x1 - g], [x1 + g, x2 - g], [x2 + g, W]]
const rows = [[0, y1 - g], [y1 + g, H]]
let i = 0
for (const [t, b] of rows) for (const [l, r] of cols) {
  const w = r - l, h = b - t, s = Math.min(w, h)
  const box = { left: l + Math.round((w - s) / 2), top: t + Math.round((h - s) / 2), width: s, height: s }
  for (const out of [360, 560]) await sharp(FILE).extract(box).resize(out, out).webp({ quality: 78 }).toFile(`${OUT}/${NAMES[i]}-${out}.webp`)
  i++
}
console.log({ x1, x2, y1 })
