// Converts the before/after pairs for Version 1 into WebP (4:5 crop).
// Usage: node scripts/optimize-reveal-v1.mjs "<Desktop\Salon\v1\03-before-after>"
// Output: public/v1/reveal/<slug>-<before|after>-<width>.webp
// Both sides use the same crop so they line up in the drag frame.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/reveal')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const slug of ['keratin', 'balayage', 'glow', 'bridal']) {
  for (const side of ['before', 'after']) {
    const file = path.join(src, `${slug}-${side}.png`)
    if (!existsSync(file)) {
      console.warn(`missing ${file}`)
      continue
    }
    for (const w of [480, 800]) {
      await sharp(file)
        .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'centre' })
        .webp({ quality: 74, effort: 6, smartSubsample: true })
        .toFile(path.join(out, `${slug}-${side}-${w}.webp`))
    }
    console.log(slug, side)
  }
}
