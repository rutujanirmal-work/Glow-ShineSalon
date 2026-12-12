// Converts the ChatGPT service-category images for Version 1 into WebP.
// Usage: node scripts/optimize-services-v1.mjs "<Desktop\Salon\v1\02-services>"
// Output: public/v1/services/<slug>-<width>.webp (4:5 crop).
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/services')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const slug of ['hair', 'skin', 'bridal', 'nails']) {
  const file = path.join(src, `cat-${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [480, 800]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'attention' })
      .webp({ quality: 74, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log('category', slug)
}
