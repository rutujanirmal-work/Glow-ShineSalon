// V3 Before/After: every pair cut to the same 4:5 frame (top-anchored)
// so the split line joins the two halves cleanly. Reuses V1/V2 pairs;
// the two new pairs come as one side-by-side image (same person) that is
// split down the middle. Writes public/v3/ba/<id>-<before|after>-<w>.webp.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'C:/Users/OMKAR/OneDrive/Desktop/Salon/v3/03-before-after'
const PAIRS = {
  balayage: ['public/v1/reveal/balayage-before-800.webp', 'public/v1/reveal/balayage-after-800.webp'],
  keratin: ['public/v1/reveal/keratin-before-800.webp', 'public/v1/reveal/keratin-after-800.webp'],
  bridal: ['public/v1/reveal/bridal-before-800.webp', 'public/v1/reveal/bridal-after-800.webp'],
  fade: ['public/v2/timeline/fade-before-800.webp', 'public/v2/timeline/fade-final-800.webp'],
  crop: ['public/v2/timeline/crop-before-800.webp', 'public/v2/timeline/crop-final-800.webp'],
  beard: ['public/v2/timeline/beard-before-800.webp', 'public/v2/timeline/beard-final-800.webp'],
}
const SPLIT = { lob: `${SRC}/pair-her-lob.png`, groom: `${SRC}/pair-him-groom.png` }

mkdirSync('public/v3/ba', { recursive: true })
const out = async (input, id, side) => {
  for (const w of [400, 640]) {
    await sharp(input).resize(w, Math.round(w * 1.25), { fit: 'cover', position: 'top' }).webp({ quality: 76 }).toFile(`public/v3/ba/${id}-${side}-${w}.webp`)
  }
}
for (const [id, [b, a]] of Object.entries(PAIRS)) {
  await out(b, id, 'before')
  await out(a, id, 'after')
}
for (const [id, file] of Object.entries(SPLIT)) {
  const { width, height } = await sharp(file).metadata()
  const half = Math.floor(width / 2)
  await out(await sharp(file).extract({ left: 0, top: 0, width: half, height }).toBuffer(), id, 'before')
  await out(await sharp(file).extract({ left: half, top: 0, width: half, height }).toBuffer(), id, 'after')
}
console.log('done')
