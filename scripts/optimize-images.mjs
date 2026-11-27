import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const OUT = 'public/images'
await mkdir(OUT, { recursive: true })

const src = (name) => `assets-src/${name}`

/** @typedef {{ file: string, left: number, top: number, width: number, height: number }} Crop */
/** @type {Record<string, Crop>} */
const crops = {
  hero: { file: 'source-moebeltransport.jpg', left: 0, top: 332, width: 1248, height: 624 },
  about: { file: 'source-umzug.jpg', left: 60, top: 340, width: 1128, height: 620 },
  why: { file: 'source-paket.jpg', left: 520, top: 150, width: 728, height: 690 },
  cta: { file: 'source-firmenumzug.jpg', left: 0, top: 345, width: 1248, height: 435 },
  privat: { file: 'source-umzug.jpg', left: 0, top: 330, width: 1248, height: 630 },
  firmen: { file: 'source-firmenumzug.jpg', left: 0, top: 345, width: 1248, height: 435 },
  transporte: { file: 'source-transport.jpg', left: 380, top: 535, width: 868, height: 400 },
  paket: { file: 'source-paket.jpg', left: 550, top: 150, width: 698, height: 640 },
  moebel: { file: 'source-moebeltransport.jpg', left: 0, top: 300, width: 1248, height: 660 },
  montage: { file: 'source-moebeltransport.jpg', left: 355, top: 375, width: 490, height: 490 },
  'gallery-01': { file: 'source-umzug.jpg', left: 0, top: 330, width: 1248, height: 630 },
  'gallery-02': { file: 'source-moebeltransport.jpg', left: 0, top: 300, width: 1248, height: 660 },
  'gallery-03': { file: 'source-transport.jpg', left: 380, top: 535, width: 868, height: 400 },
  'gallery-04': { file: 'source-paket.jpg', left: 550, top: 150, width: 698, height: 640 },
  'gallery-05': { file: 'source-firmenumzug.jpg', left: 0, top: 345, width: 1248, height: 435 },
  'gallery-06': { file: 'source-umzug.jpg', left: 880, top: 560, width: 368, height: 400 },
  'gallery-07': { file: 'source-firmenumzug.jpg', left: 300, top: 345, width: 520, height: 435 },
}

const sizes = {
  hero: [1920, 1280, 800],
  about: [1400, 900],
  why: [1200, 800],
  cta: [1920, 1280],
  privat: [1200, 700],
  firmen: [1200, 700],
  transporte: [1200, 700],
  paket: [900, 600],
  moebel: [1200, 700],
  montage: [900, 600],
  'gallery-01': [1000, 640],
  'gallery-02': [1000, 640],
  'gallery-03': [1000, 640],
  'gallery-04': [900, 600],
  'gallery-05': [1000, 640],
  'gallery-06': [700, 500],
  'gallery-07': [800, 600],
}

for (const [name, crop] of Object.entries(crops)) {
  const base = sharp(src(crop.file)).extract({
    left: crop.left,
    top: crop.top,
    width: crop.width,
    height: crop.height,
  })

  for (const width of sizes[name]) {
    let pipeline = base.clone().resize({ width, kernel: 'lanczos3' })
    if (width > crop.width) pipeline = pipeline.sharpen({ sigma: 0.7 })
    await pipeline
      .webp({ quality: name === 'hero' ? 82 : 80, effort: 5 })
      .toFile(`${OUT}/${name}-${width}.webp`)
  }
}

// ---------------------------------------------------------------------------
// Logo: original supplied mark, only keyed from its black backdrop.
// ---------------------------------------------------------------------------
const logoCrop = { left: 20, top: 100, width: 1208, height: 1050 }
const logoBase = sharp(src('source-logo.jpg')).extract(logoCrop).resize({ width: 720 })
const { data, info } = await logoBase.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true })
for (let i = 0; i < data.length; i += 4) {
  const luma = Math.max(data[i], data[i + 1], data[i + 2])
  const alpha = Math.min(255, Math.max(0, Math.round((luma - 8) * 1.7)))
  data[i + 3] = alpha
}
const transparentLogo = sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
await transparentLogo.clone().png({ compressionLevel: 9 }).toFile(`${OUT}/aras-logo.png`)
await transparentLogo.clone().webp({ quality: 90, lossless: false }).toFile(`${OUT}/aras-logo.webp`)

// Favicons / app icon from the original mark on brand black.
for (const size of [32, 180, 512]) {
  const markWidth = Math.round(size * 0.84)
  const iconLogo = await sharp(src('source-logo.jpg'))
    .extract(logoCrop)
    .resize({ width: markWidth })
    .png()
    .toBuffer()
  const markHeight = (await sharp(iconLogo).metadata()).height ?? markWidth
  await sharp({ create: { width: size, height: size, channels: 4, background: '#0A0A0B' } })
    .composite([
      {
        input: iconLogo,
        top: Math.round((size - markHeight) / 2),
        left: Math.round((size - markWidth) / 2),
      },
    ])
    .png()
    .toFile(`${OUT}/${size === 180 ? 'apple-touch-icon' : `favicon-${size}`}.png`)
}

// ---------------------------------------------------------------------------
// Open Graph image (1200 x 630) using the hero photograph.
// ---------------------------------------------------------------------------
const ogPhoto = await sharp(src('source-moebeltransport.jpg'))
  .extract({ left: 0, top: 332, width: 1248, height: 624 })
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .modulate({ brightness: 0.72 })
  .toBuffer()
const ogOverlay = Buffer.from(
  `<svg width="1200" height="630">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#08080A" stop-opacity="0.94"/>
        <stop offset="0.55" stop-color="#08080A" stop-opacity="0.72"/>
        <stop offset="1" stop-color="#08080A" stop-opacity="0.25"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="56" y="56" width="1088" height="518" fill="none" stroke="#C9A227" stroke-opacity="0.55"/>
    <text x="96" y="360" font-family="Georgia, serif" font-size="58" fill="#F5F0E6">Wir bewegen, was Ihnen</text>
    <text x="96" y="428" font-family="Georgia, serif" font-size="58" fill="#E8C878" font-style="italic">wichtig ist.</text>
    <text x="96" y="500" font-family="Arial, sans-serif" font-size="20" letter-spacing="4" fill="#F5F0E6">UMZÜGE · TRANSPORTE · MONTAGE</text>
  </svg>`,
)
const ogLogo = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .resize({ width: 250 })
  .png()
  .toBuffer()
await sharp(ogPhoto)
  .composite([{ input: ogOverlay, top: 0, left: 0 }, { input: ogLogo, top: 78, left: 96 }])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`)

console.log('Images optimized')
