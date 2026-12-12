// Converts the artist portraits for Version 1 into WebP (4:5 crop, top-weighted).
// Usage: node scripts/optimize-artists-v1.mjs "<Desktop\Salon\v1\04-artists>"
// Output: public/v1/artists/<slug>-<width>.webp
import { existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/artists')
await mkdir(out, { recursive: true })

for (const slug of ['pooja', 'simran', 'neha', 'kavya', 'tanvi']) {
  const file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [400, 640]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'north' })
      .webp({ quality: 74, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
