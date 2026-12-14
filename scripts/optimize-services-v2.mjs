// Converts the ChatGPT service photos for Version 2 into WebP.
// Usage: node scripts/optimize-services-v2.mjs "<Desktop\Salon\v2\02-services>"
// Output: public/v2/services/<slug>-<width>.webp (4:5 crop). Keep the slugs
// in step with MENU_PHOTOS in LandingV2/constants/servicesContent.js.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v2/services')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

// Until a photo is generated, its slot borrows a photo from the same tab.
// Rerun this script once the real PNG exists.
const STAND_IN = {
  colour: 'crop.png',
  spa: 'fade.png',
  beardcolour: 'beard.png',
  beardspa: 'shave.png',
  hydra: 'facial.png',
  manicure: 'cleanup.png',
  sangeet: 'groom.png',
  squad: 'saafa.png',
}

const SLUGS = ['fade', 'crop', 'colour', 'spa', 'beard', 'shave', 'beardcolour', 'beardspa', 'facial', 'cleanup', 'hydra', 'manicure', 'groom', 'saafa', 'sangeet', 'squad']

for (const slug of SLUGS) {
  let file = path.join(src, `${slug}.png`)
  if (!existsSync(file) && STAND_IN[slug]) {
    console.warn(`missing ${slug}.png, using stand-in ${STAND_IN[slug]}`)
    file = path.join(src, STAND_IN[slug])
  }
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [360, 640]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'attention' })
      .webp({ quality: w <= 360 ? 70 : 74, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
