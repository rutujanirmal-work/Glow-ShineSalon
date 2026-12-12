// Converts the ChatGPT hero images for Version 1 into sized WebP files.
// Usage: node scripts/optimize-hero-v1.mjs "<Desktop\Salon\v1\01-hero>"
// Output: public/v1/hero (public, so index.html can preload the first look
// before any JS runs). Keep widths in step with constants/heroContent.js.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/hero')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

const LOOKS = ['balayage', 'keratin', 'bridal', 'facial']
const LOOK_WIDTHS = [480, 720, 1024]

for (const slug of LOOKS) {
  const file = path.join(src, `look-${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of LOOK_WIDTHS) {
    await sharp(file)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w <= 480 ? 72 : 76, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log('look', slug)
}

// Background interior: shown blurred and dim, so it can be soft and light.
const bg = path.join(src, 'bg-interior.png')
if (existsSync(bg)) {
  for (const w of [960, 1600]) {
    await sharp(bg)
      .resize({ width: w, withoutEnlargement: true })
      .blur(1.2)
      .webp({ quality: 58, effort: 6 })
      .toFile(path.join(out, `interior-${w}.webp`))
  }
  console.log('interior')
} else {
  console.warn(`missing ${bg}`)
}
