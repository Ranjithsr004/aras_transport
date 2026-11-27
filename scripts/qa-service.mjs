import puppeteer from 'puppeteer-core'

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
})
const page = await browser.newPage()
page.on('console', (message) => console.log('CONSOLE', message.type(), message.text()))
page.on('pageerror', (error) => console.log('PAGEERROR', error.message))
await page.setViewport({ width: 390, height: 844 })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await new Promise((resolve) => setTimeout(resolve, 1200))
await page.evaluate(() => {
  window.__events = []
  window.addEventListener('aras:select-service', (event) => {
    window.__events.push(event.detail)
  })
  document.querySelector('#leistungen')?.scrollIntoView({ behavior: 'instant' })
})
await new Promise((resolve) => setTimeout(resolve, 1000))
const links = await page.evaluate(() =>
  [...document.querySelectorAll('#leistungen a[href="/#kontakt"]')].map((a) => ({
    text: a.textContent?.trim(),
    href: a.getAttribute('href'),
    rect: a.getBoundingClientRect().toJSON(),
  })),
)
console.log('links', JSON.stringify(links.slice(0, 3), null, 2))
const link = await page.$('#leistungen article a[href="/#kontakt"]')
await link.click()
await new Promise((resolve) => setTimeout(resolve, 1000))
const state = await page.evaluate(() => ({
  events: window.__events,
  url: location.href,
  selected: document.querySelector('#field-service')?.value,
  pending: window.sessionStorage.getItem('x'),
  contactTop: document.querySelector('#kontakt')?.getBoundingClientRect().top,
}))
console.log('state', JSON.stringify(state, null, 2))
await browser.close()
