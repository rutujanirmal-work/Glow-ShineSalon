// Converts the hygiene step photos for Version 1 into WebP (3:2).
// Usage: node scripts/optimize-packages-v1.mjs "<Desktop\Salon\v1\08-products-hygiene>"
// Output: public/v1/standards/<slug>-<480|960>.webp
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/standards')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

const slugs = ['sterilise', 'sealed-kit', 'fresh-linen', 'station', 'patch-test', 'single-use']
for (const slug of slugs) {
  const file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [480, 960]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w / 1.5), fit: 'cover' })
      .webp({ quality: 72, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
