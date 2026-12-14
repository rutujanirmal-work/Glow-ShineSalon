// Fresh Kit photos: box-closed, box-open and six tools, shot on white; the
// white is made transparent so they sit on the CSS oak table.
// Usage: node scripts/optimize-kit-v2.mjs "<folder with the PNGs>"
import sharp from 'sharp'
import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const src = process.argv[2]
const out = 'public/v2/kit'
mkdirSync(out, { recursive: true })
const jobs = [
  ['box-closed', [400, 640]],
  ['box-open', [400, 640]],
  ...['blade', 'comb', 'spray', 'towel', 'strip', 'cape'].map((s) => [s, [400]]),
]
for (const [slug, widths] of jobs) {
  const file = join(src, `${slug}.png`)
  if (!existsSync(file)) { console.log('missing', slug); continue }
  // Turn the white background see-through, keeping soft shadows. Only
  // light pixels reachable from the image edge count as background, so
  // white or cream parts inside an object (towel, box lining) stay solid.
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const bg = new Uint8Array(W * H)
  const light = (p) => Math.min(data[p * 4], data[p * 4 + 1], data[p * 4 + 2]) >= 150
  const stack = []
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x)
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1)
  while (stack.length) {
    const p = stack.pop()
    if (bg[p] || !light(p)) continue
    bg[p] = 1
    const x = p % W
    if (x > 0) stack.push(p - 1)
    if (x < W - 1) stack.push(p + 1)
    if (p >= W) stack.push(p - W)
    if (p < W * (H - 1)) stack.push(p + W)
  }
  for (let p = 0; p < W * H; p++) {
    if (!bg[p]) continue
    const i = p * 4
    const m = Math.min(data[i], data[i + 1], data[i + 2])
    const a = Math.min(255, Math.max(0, (255 - m) * 3.2 - 12))
    data[i + 3] = a
    if (a > 0) for (let k = 0; k < 3; k++) data[i + k] = Math.max(0, Math.round(255 - (255 - data[i + k]) / (a / 255)))
  }
  const cut = sharp(data, { raw: info }).png()
  const buf = await cut.toBuffer()
  for (const w of widths) {
    await sharp(buf).resize(w, w, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, alphaQuality: 90 }).toFile(join(out, `${slug}-${w}.webp`))
  }
  console.log('ok', slug)
}
