import puppeteer from 'puppeteer-core'
import { mkdir } from 'node:fs/promises'

const OUT = 'C:/Users/hp/AppData/Local/Temp/opencode/aras-shots'
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
await mkdir(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
})
const page = await browser.newPage()
page.on('console', (message) => {
  if (message.type() === 'error') console.log('CONSOLE ERROR', message.text())
})
page.on('pageerror', (error) => console.log('PAGEERROR', error.message))

async function prepare(width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await new Promise((resolve) => setTimeout(resolve, 1200))
}

async function sectionShot(selector, name) {
  const element = await page.$(selector)
  if (!element) {
    console.log('missing', selector)
    return
  }
  await element.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'start' }))
  await new Promise((resolve) => setTimeout(resolve, 1400))
  await element.screenshot({ path: `${OUT}/${name}.png` })
  const box = await element.boundingBox()
  console.log(name, box)
}

await prepare(1440, 900)
for (const [selector, name] of [
  ['#leistungen', 's-d-services'],
  ['#ueber-uns', 's-d-about'],
  ['#why-title', 's-d-why'],
  ['#process-title', 's-d-process'],
  ['#galerie', 's-d-gallery'],
  ['#angebot', 's-d-cta'],
  ['#kontakt', 's-d-contact'],
  ['footer', 's-d-footer'],
]) {
  await sectionShot(selector, name)
}

// Value strip
const value = await page.evaluate(() => {
  const section = document.querySelector('section[aria-label="Unsere Werte"]')
  return section ? section.getBoundingClientRect().toJSON() : null
})
console.log('value', value)
const valueSection = await page.$('section[aria-label="Unsere Werte"]')
if (valueSection) {
  await valueSection.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'center' }))
  await new Promise((resolve) => setTimeout(resolve, 1400))
  await valueSection.screenshot({ path: `${OUT}/s-d-values.png` })
}

await prepare(390, 844)
for (const [selector, name] of [
  ['#leistungen', 's-m-services'],
  ['#ueber-uns', 's-m-about'],
  ['#why-title', 's-m-why'],
  ['#process-title', 's-m-process'],
  ['#galerie', 's-m-gallery'],
  ['#angebot', 's-m-cta'],
  ['#kontakt', 's-m-contact'],
  ['footer', 's-m-footer'],
]) {
  await sectionShot(selector, name)
}
const valueSectionM = await page.$('section[aria-label="Unsere Werte"]')
if (valueSectionM) {
  await valueSectionM.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'center' }))
  await new Promise((resolve) => setTimeout(resolve, 1400))
  await valueSectionM.screenshot({ path: `${OUT}/s-m-values.png` })
}

// Full legal pages at 1440
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173/impressum', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await new Promise((resolve) => setTimeout(resolve, 900))
await page.screenshot({ path: `${OUT}/s-d-impressum-full.png`, fullPage: true })
await page.goto('http://localhost:5173/datenschutz', { waitUntil: 'networkidle0' })
await new Promise((resolve) => setTimeout(resolve, 900))
await page.screenshot({ path: `${OUT}/s-d-datenschutz-full.png`, fullPage: true })

await browser.close()
