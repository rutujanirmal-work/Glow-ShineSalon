// Converts the ChatGPT barber portraits for Version 2's Roster into WebP.
// Usage: node scripts/optimize-barbers-v2.mjs "<Desktop\Salon\v2\04-barbers>"
// Expects <slug>.png for arjun, kabir, rehan, vikram.
// Output: public/v2/barbers/<slug>-<width>.webp, 4:5 from the top.
// A missing portrait borrows arjun.png until it is generated.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v2/barbers')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const slug of ['arjun', 'kabir', 'rehan', 'vikram']) {
  let file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${slug}.png, using arjun.png`)
    file = path.join(src, 'arjun.png')
  }
  for (const w of [400, 720]) {
    await sharp(file)
      .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'top' })
      .webp({ quality: w <= 400 ? 72 : 76, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
