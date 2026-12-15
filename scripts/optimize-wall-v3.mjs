// V3 Lookbook Wall: cut reused photos to tall (3:4) or square tiles.
// Reads LOOKS from the content file, writes public/v3/wall/<id>.webp.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { LOOKS } from '../src/components/LandingV3/constants/lookbookContent.js'

mkdirSync('public/v3/wall', { recursive: true })
for (const l of LOOKS) {
  const h = l.shape === 'tall' ? 560 : 420
  await sharp(`public/${l.src}.webp`)
    .resize(420, h, { fit: 'cover', position: 'top' })
    .webp({ quality: 74 })
    .toFile(`public/v3/wall/${l.id}.webp`)
}
console.log(LOOKS.length, 'tiles')
