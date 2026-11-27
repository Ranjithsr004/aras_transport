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

const errors = []
const page = await browser.newPage()
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (error) => errors.push(`PAGEERROR: ${error.message}`))

async function prepare(width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await new Promise((resolve) => setTimeout(resolve, 1500))
}

async function metrics(label) {
  const result = await page.evaluate(() => {
    const doc = document.documentElement
    const offenders = []
    document.querySelectorAll('*').forEach((element) => {
      const rect = element.getBoundingClientRect()
      if (rect.right > doc.clientWidth + 1 || rect.left < -1) {
        const style = getComputedStyle(element)
        if (style.position === 'fixed' || style.visibility === 'hidden') return
        if (rect.width === 0 || rect.height === 0) return
        offenders.push({
          tag: element.tagName,
          className: String(element.className).slice(0, 120),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        })
      }
    })
    return {
      clientWidth: doc.clientWidth,
      scrollWidth: doc.scrollWidth,
      scrollHeight: doc.scrollHeight,
      offenders: offenders.slice(0, 20),
    }
  })
  console.log(label, JSON.stringify(result, null, 2))
  return result
}

async function shot(name) {
  await page.screenshot({ path: `${OUT}/${name}.png` })
}

async function scrollTo(id) {
  await page.evaluate((selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, id)
  await new Promise((resolve) => setTimeout(resolve, 1200))
}

// Desktop
await prepare(1440, 900)
await metrics('desktop')
await shot('d-hero')

for (const [id, name] of [
  ['#leistungen', 'd-services'],
  ['#ueber-uns', 'd-about'],
  ['#why-title', 'd-why'],
  ['#process-title', 'd-process'],
  ['#galerie', 'd-gallery'],
  ['#angebot', 'd-cta'],
  ['#kontakt', 'd-contact'],
  ['footer', 'd-footer'],
]) {
  await scrollTo(id)
  await shot(name)
}

// Mobile
await prepare(390, 844)
await metrics('mobile')
await shot('m-hero')

for (const [id, name] of [
  ['#leistungen', 'm-services'],
  ['#ueber-uns', 'm-about'],
  ['#galerie', 'm-gallery'],
  ['#kontakt', 'm-contact'],
  ['footer', 'm-footer'],
]) {
  await scrollTo(id)
  await shot(name)
}

// Legal pages
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173/impressum', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await new Promise((resolve) => setTimeout(resolve, 900))
await metrics('impressum')
await shot('d-impressum')

await page.goto('http://localhost:5173/datenschutz', { waitUntil: 'networkidle0' })
await new Promise((resolve) => setTimeout(resolve, 700))
await metrics('datenschutz')
await shot('d-datenschutz')

await page.goto('http://localhost:5173/unbekannt', { waitUntil: 'networkidle0' })
await new Promise((resolve) => setTimeout(resolve, 700))
await shot('d-404')

// Mobile menu
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await new Promise((resolve) => setTimeout(resolve, 1200))
const trigger = await page.$('button[aria-controls="mobile-menu"]')
await trigger.click()
await new Promise((resolve) => setTimeout(resolve, 1100))
await shot('m-menu')
const menuMetrics = await page.evaluate(() => ({
  open: document.querySelector('#mobile-menu') !== null,
  bodyOverflow: document.body.style.overflow,
  dialogRole: document.querySelector('#mobile-menu')?.getAttribute('role'),
  activeElement: document.activeElement?.textContent?.trim().slice(0, 40),
}))
console.log('menu', JSON.stringify(menuMetrics, null, 2))

// Service preselect + form validation (mobile)
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
await new Promise((resolve) => setTimeout(resolve, 900))
await page.evaluate(() => {
  document.querySelector('#leistungen')?.scrollIntoView({ behavior: 'instant' })
})
await new Promise((resolve) => setTimeout(resolve, 900))
const serviceLink = await page.$('#leistungen article a[href="/#kontakt"]')
await serviceLink.click()
await new Promise((resolve) => setTimeout(resolve, 1400))
const selected = await page.$eval('#field-service', (element) => element.value)
console.log('preselected service', selected)

await page.evaluate(() => {
  document.querySelector('#field-service')?.scrollIntoView({ behavior: 'instant', block: 'center' })
})
await page.screenshot({ path: `${OUT}/m-form-preselect.png` })

// Submit empty form and capture errors
await page.evaluate(() => {
  document.querySelector('#field-name')?.scrollIntoView({ behavior: 'instant', block: 'center' })
})
await page.click('form button[type="submit"]')
await new Promise((resolve) => setTimeout(resolve, 600))
const validation = await page.evaluate(() => ({
  errors: [...document.querySelectorAll('[role="alert"]')].map((element) => element.textContent?.trim()),
  focused: document.activeElement?.id,
  ariaInvalid: document.querySelector('#field-name')?.getAttribute('aria-invalid'),
}))
console.log('validation', JSON.stringify(validation, null, 2))
await page.screenshot({ path: `${OUT}/m-form-errors.png` })

// Fill valid form and submit (unconfigured endpoint state)
await page.type('#field-name', 'Max Mustermann')
await page.type('#field-email', 'max@example.de')
await page.type('#field-pickup', 'Musterstraße 1, 12345 Musterstadt')
await page.type('#field-destination', 'Beispielweg 2, 54321 Beispielstadt')
await page.click('#field-privacy')
await new Promise((resolve) => setTimeout(resolve, 2800))
await page.click('form button[type="submit"]')
await new Promise((resolve) => setTimeout(resolve, 900))
const unconfigured = await page.evaluate(() => ({
  alerts: [...document.querySelectorAll('[role="alert"]')].map((element) => element.textContent?.trim()),
  success: document.body.textContent?.includes('Vielen Dank für Ihre Anfrage.'),
}))
console.log('unconfigured', JSON.stringify(unconfigured, null, 2))
await page.screenshot({ path: `${OUT}/m-form-unconfigured.png` })

// Lightbox
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
await new Promise((resolve) => setTimeout(resolve, 900))
await page.evaluate(() => {
  document.querySelector('#galerie')?.scrollIntoView({ behavior: 'instant' })
})
await new Promise((resolve) => setTimeout(resolve, 900))
const galleryButton = await page.$('#galerie button[aria-haspopup="dialog"]')
await galleryButton.click()
await new Promise((resolve) => setTimeout(resolve, 800))
const lightbox = await page.evaluate(() => ({
  open: document.querySelector('[role="dialog"][aria-label="Bildergalerie"]') !== null,
  active: document.activeElement?.getAttribute('aria-label'),
  bodyOverflow: document.body.style.overflow,
}))
console.log('lightbox', JSON.stringify(lightbox, null, 2))
await page.screenshot({ path: `${OUT}/m-lightbox.png` })

console.log('errors', JSON.stringify(errors, null, 2))
await browser.close()
