// Converts the "your seat is ready" background for Version 1 into WebP.
// Usage: node scripts/optimize-booking-v1.mjs "<Desktop\Salon\v1\05-booking\seat.png>"
// Output: public/v1/booking/seat-<1280|1920>.webp     (full wide frame, desktop)
//         public/v1/booking/seat-mobile-<480|800>.webp (left part: chair + artist, 4:5)
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const file = process.argv[2]
if (!file) {
  console.error('Pass the seat PNG.')
  process.exit(1)
}
const out = path.resolve('public/v1/booking')
await mkdir(out, { recursive: true })

for (const w of [1280, 1920]) {
  await sharp(file)
    .resize({ width: w, height: Math.round((w * 9) / 16), fit: 'cover', position: 'centre' })
    .webp({ quality: 70, effort: 6, smartSubsample: true })
    .toFile(path.join(out, `seat-${w}.webp`))
}

// Mobile: crop the left part of the frame (chair + artist) to 4:5.
const { width, height } = await sharp(file).metadata()
const cropW = Math.min(width, Math.round(height * 0.8))
const left = Math.max(0, Math.round(width * Number(process.argv[3] ?? 0.07)))
for (const w of [480, 800]) {
  await sharp(file)
    .extract({ left: Math.min(left, width - cropW), top: 0, width: cropW, height })
    .resize({ width: w, height: Math.round(w * 1.25), fit: 'cover' })
    .webp({ quality: 72, effort: 6, smartSubsample: true })
    .toFile(path.join(out, `seat-mobile-${w}.webp`))
}
console.log('seat', width, height)
