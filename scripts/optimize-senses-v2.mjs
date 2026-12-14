// Converts the ChatGPT studio photos for Version 2's Five Senses into WebP.
// Usage: node scripts/optimize-senses-v2.mjs "<Desktop\Salon\v2\06-senses>"
// Expects see.png, see-2.png, hear.png, smell.png, taste.png, touch.png.
// Output: public/v2/senses/<slug>-<width>.webp, 4:5 centre crop.
// A missing photo borrows see.png until it is generated.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v2/senses')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const slug of ['see', 'see-2', 'hear', 'smell', 'taste', 'touch']) {
  let file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${slug}.png, using see.png`)
    file = path.join(src, 'see.png')
    if (!existsSync(file)) continue
  }
  for (const w of [360, 640]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'centre' })
      .webp({ quality: w <= 360 ? 72 : 76, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
