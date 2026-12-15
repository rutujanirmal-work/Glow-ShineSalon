// V3 ambience: the five room photos (1536x1024) as 3:2 webp at 960 and 1600.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'C:/Users/OMKAR/OneDrive/Desktop/Salon/v3/06-ambience'
const OUT = 'public/v3/rooms'
mkdirSync(OUT, { recursive: true })
for (const id of ['reception', 'her-wing', 'his-wing', 'wash-spa', 'bridal-suite']) {
  for (const w of [960, 1536]) {
    await sharp(`${SRC}/${id}.png`).resize(w, Math.round((w * 2) / 3)).webp({ quality: 76 }).toFile(`${OUT}/${id}-${w}.webp`)
  }
}
