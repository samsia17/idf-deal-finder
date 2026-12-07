/**
 * Generates responsive AVIF + WebP (+ JPG fallback) from source images.
 *   1. Put originals in  media-src/   (e.g. media-src/hero.png)
 *   2. Run               npm run images
 *   3. Output goes to    public/media/  as hero-800.avif, hero-800.webp, hero-800.jpg, … (800/1200/1600 widths)
 *   4. Paste the printed JSON snippet into the matching "image"/"media" object in src/data/product.json
 */
import { readdirSync, mkdirSync, existsSync } from 'node:fs'
import { join, parse } from 'node:path'

let sharp
try {
  sharp = (await import('sharp')).default
} catch {
  console.error('sharp is not installed. Run: npm i -D sharp')
  process.exit(1)
}

const SRC = 'media-src'
const OUT = 'public/media'
const WIDTHS = [800, 1200, 1600]
if (!existsSync(SRC)) {
  console.error(`Create a "${SRC}/" folder with your original images first.`)
  process.exit(1)
}
mkdirSync(OUT, { recursive: true })

for (const file of readdirSync(SRC).filter((f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f))) {
  const { name } = parse(file)
  const img = sharp(join(SRC, file))
  const meta = await img.metadata()
  const widths = WIDTHS.filter((w) => w <= meta.width).concat(meta.width < WIDTHS[0] ? [meta.width] : [])
  const set = { avif: [], webp: [], jpg: [] }
  for (const w of widths) {
    const base = sharp(join(SRC, file)).resize({ width: w })
    await base.clone().avif({ quality: 55 }).toFile(join(OUT, `${name}-${w}.avif`))
    await base.clone().webp({ quality: 78 }).toFile(join(OUT, `${name}-${w}.webp`))
    await base.clone().flatten({ background: '#07080A' }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(OUT, `${name}-${w}.jpg`))
    for (const k of Object.keys(set)) set[k].push(`/media/${name}-${w}.${k} ${w}w`)
  }
  const largest = widths[widths.length - 1]
  const ratio = meta.height / meta.width
  console.log(`\n${file} →`)
  console.log(
    JSON.stringify(
      {
        src: `/media/${name}-${largest}.jpg`,
        srcset: set.jpg.join(', '),
        sources: [
          { type: 'image/avif', srcset: set.avif.join(', ') },
          { type: 'image/webp', srcset: set.webp.join(', ') },
        ],
        width: largest,
        height: Math.round(largest * ratio),
      },
      null,
      2,
    ),
  )
}
