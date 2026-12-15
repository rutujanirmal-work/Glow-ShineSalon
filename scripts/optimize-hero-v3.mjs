// Version 3 hero (Style Dial) portraits. ChatGPT made them in pairs: each
// pair-N.png holds a woman on the left and a man on the right. This splits
// each pair, crops a square around the face and writes sized WebPs.
// Usage: node scripts/optimize-hero-v3.mjs "<Desktop\Salon\v3\01-hero>"
// Keep widths in step with LandingV3/constants/heroContent.js.
import { existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
const out = path.resolve('public/v3/hero')
await mkdir(out, { recursive: true })
const PAIRS = [
  ['bob', 'fade'],
  ['balayage', 'beard'],
  ['keratin', 'crop'],
  ['bridal', 'groom'],
]

for (const [n, [her, him]] of PAIRS.entries()) {
  const file = path.join(src, `pair-${n + 1}.png`)
  if (!existsSync(file)) {
    console.log('missing', file)
    continue
  }
  const { width: W, height: H } = await sharp(file).metadata()
  const half = Math.floor(W / 2)
  const side = Math.min(half, H)
  for (const [i, slug] of [her, him].entries()) {
    const left = i * half + Math.floor((half - side) / 2)
    const crop = await sharp(file).extract({ left, top: 0, width: side, height: side }).toBuffer()
    for (const w of [400, 640]) {
      await sharp(crop).resize(w, w).webp({ quality: w <= 400 ? 74 : 78, effort: 6 }).toFile(path.join(out, `${slug}-${w}.webp`))
    }
    console.log('ok', slug)
  }
}
