// Converts the package card photos for Version 1 into WebP (4:5, faces kept).
// Usage: node scripts/optimize-packages-v1.mjs "<Desktop\Salon\v1\07-packages>"
// Output: public/v1/packages/<slug>-<320|560>.webp
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/packages')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

const slugs = ['prewedding', 'signature-bride', 'royal-bride', 'engagement', 'party', 'festive', 'glow-club', 'hair-ritual', 'nails-club']
for (const slug of slugs) {
  const file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [320, 560]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'north' })
      .webp({ quality: 72, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
