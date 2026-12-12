// Converts the "Step inside" room photos for Version 1 into WebP (3:2).
// Usage: node scripts/optimize-ambience-v1.mjs "<Desktop\Salon\v1\06-ambience>"
// Output: public/v1/ambience/<slug>-<480|960|1440>.webp
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('public/v1/ambience')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const slug of ['reception', 'styling', 'bridal-suite', 'spa', 'nails']) {
  const file = path.join(src, `${slug}.png`)
  if (!existsSync(file)) {
    console.warn(`missing ${file}`)
    continue
  }
  for (const w of [480, 960, 1440]) {
    await sharp(file)
      .resize({ width: w, height: Math.round((w * 2) / 3), fit: 'cover', position: 'centre' })
      .webp({ quality: 70, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${slug}-${w}.webp`))
  }
  console.log(slug)
}
