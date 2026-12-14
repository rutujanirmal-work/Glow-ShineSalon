// Converts the ChatGPT hero portrait for Version 2 into sized WebP files.
// Usage: node scripts/optimize-hero-v2.mjs "<Desktop\Salon\v2\01-hero>"
// Expects portrait.png (4:5 or taller; it is cropped to 4:5 from the top).
// Output: public/v2/hero (public, so v2.html can preload it before any JS).
// Keep widths in step with LandingV2/constants/heroContent.js.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds portrait.png.')
  process.exit(1)
}
const file = path.join(src, 'portrait.png')
if (!existsSync(file)) {
  console.error(`missing ${file}`)
  process.exit(1)
}
const out = path.resolve('public/v2/hero')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const w of [480, 720, 1024]) {
  await sharp(file)
    .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'top' })
    .webp({ quality: w <= 480 ? 72 : 76, effort: 6, smartSubsample: true })
    .toFile(path.join(out, `portrait-${w}.webp`))
}
console.log('portrait')
