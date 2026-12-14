// Converts the ChatGPT stage photos for Version 2's Cut Timeline into WebP.
// Usage: node scripts/optimize-timeline-v2.mjs "<Desktop\Salon\v2\03-timeline>"
// Expects <look>-<stage>.png (looks: fade, beard, crop; stages: before, mid,
// final). Output: public/v2/timeline/<look>-<stage>-<width>.webp, 4:5.
// A missing stage borrows the look's final photo until it is generated.
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v2/timeline')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const look of ['fade', 'beard', 'crop']) {
  for (const stage of ['before', 'mid', 'final']) {
    let file = path.join(src, `${look}-${stage}.png`)
    if (!existsSync(file)) {
      const stand = path.join(src, `${look}-final.png`)
      if (!existsSync(stand)) {
        console.warn(`missing ${look}-${stage}.png`)
        continue
      }
      console.warn(`missing ${look}-${stage}.png, using ${look}-final.png`)
      file = stand
    }
    for (const w of [480, 800]) {
      await sharp(file)
        .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover', position: 'top' })
        .webp({ quality: w <= 480 ? 72 : 76, effort: 6, smartSubsample: true })
        .toFile(path.join(out, `${look}-${stage}-${w}.webp`))
    }
    console.log(look, stage)
  }
}
