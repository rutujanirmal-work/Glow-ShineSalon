// V3 stylists: cut each 2x2 team grid (1024x1536, thin white gaps) into four
// seated portraits, trimmed to a shared 2:3 frame, at 360 and 560 wide.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'C:/Users/OMKAR/OneDrive/Desktop/Salon/v3/04-stylists'
const OUT = 'public/v3/team'
const NAMES = { her: ['pooja', 'neha', 'simran', 'kavya'], him: ['arjun', 'vikram', 'kabir', 'rehan'] }
mkdirSync(OUT, { recursive: true })

for (const [grid, names] of Object.entries(NAMES)) {
  const file = `${SRC}/team-${grid}.png`
  const { data, info } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  // Find the white gutter: the column/row nearest the centre that is almost all white.
  const white = (len, get) => { let n = 0; for (let i = 0; i < len; i++) if (get(i) > 245) n++; return n / len }
  const near = (size, len, get) => {
    let best = size / 2, bestScore = 0
    for (let p = Math.round(size * 0.4); p < size * 0.6; p++) { const s = white(len, (i) => get(p, i)); if (s > bestScore) { bestScore = s; best = p } }
    return best
  }
  const gx = near(W, H, (x, y) => data[y * W + x])
  const gy = near(H, W, (y, x) => data[y * W + x])
  const g = 6
  const cells = [[0, 0, gx - g, gy - g], [gx + g, 0, W - gx - g, gy - g], [0, gy + g, gx - g, H - gy - g], [gx + g, gy + g, W - gx - g, H - gy - g]]
  for (let i = 0; i < 4; i++) {
    const [left, top, w, h] = cells[i]
    const cw = Math.min(w, Math.round(h * 2 / 3)), ch = Math.round(cw * 3 / 2)
    const box = { left: left + Math.round((w - cw) / 2), top: top + Math.round((h - ch) / 2), width: cw, height: ch }
    for (const out of [360, 560]) {
      await sharp(file).extract(box).resize(out, Math.round(out * 1.5)).webp({ quality: 78 }).toFile(`${OUT}/${names[i]}-${out}.webp`)
    }
  }
  console.log(grid, { gx, gy })
}
