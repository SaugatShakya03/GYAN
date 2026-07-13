// Self-driven screenshot harness for Gyan.
// Uses puppeteer-core + system Chrome (headless) so WebGL always renders and
// tabs never throttle. Captures hero + all 5 checkpoints + both modals to
// tools/shots/. Run:  node tools/shot.mjs [baseURL]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dir = "/Users/saugatshakya/Documents/Claude Desktop/Claude Code/IS-MCP-RAG-Website/tools"
const OUT = join(__dir, 'shots')
mkdirSync(OUT, { recursive: true })

const BASE = process.argv[2] || 'http://localhost:4173'
const CHROME =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--enable-webgl', '--ignore-gpu-blocklist'],
  defaultViewport: { width: 1440, height: 860, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
page.on('pageerror', (e) => console.log('PAGEERROR:', e.message))
page.on('console', (m) => {
  if (m.type() === 'error') console.log('CONSOLE-ERR:', m.text())
})

await page.goto(BASE, { waitUntil: 'networkidle2', timeout: 60000 })
await page.evaluate(() => document.fonts?.ready)
await sleep(4500) // GLB load + first paint

async function parkAt(id, frac = 0.25) {
  await page.evaluate(
    (id, frac) => {
      const el = document.getElementById(id)
      const y = el.offsetTop + el.offsetHeight * frac
      const L = window.__gyanLenis
      if (L) L.scrollTo(y, { immediate: true })
      else window.scrollTo(0, y)
    },
    id,
    frac,
  )
  await sleep(1600) // camera damping settle
}

async function shot(name) {
  await page.screenshot({ path: join(OUT, name + '.png') })
  console.log('shot:', name)
}

// hero
await page.evaluate(() => window.__gyanLenis?.scrollTo(0, { immediate: true }))
await sleep(1200)
await shot('00-hero')

// the five checkpoints (parked)
for (const cp of ['cp1', 'cp2', 'cp3', 'cp4', 'cp5']) {
  await parkAt(cp, 0.28)
  await shot(cp + '-parked')
}

// a travel beat between cp2 and cp3
await parkAt('cp2', 0.82)
await shot('cp2-travel')

// modals
await parkAt('cp2', 0.28)
await page.evaluate(() => document.querySelectorAll('.cp-action')[0]?.click())
await sleep(700)
await shot('modal-inside')
await page.evaluate(() => document.querySelector('.modal-x')?.click())
await sleep(400)
await page.evaluate(() => document.querySelectorAll('.cp-action')[1]?.click())
await sleep(700)
await shot('modal-proof')
await page.evaluate(() => document.querySelector('.modal-x')?.click())
await sleep(400)

// integrations modal (cp4 "See all integrations")
await parkAt('cp4', 0.28)
await page.evaluate(() => {
  const btns = [...document.querySelectorAll('.cp-action')]
  btns[btns.length - 1]?.click()
})
await sleep(800)
await shot('modal-integrations')
await page.evaluate(() => document.querySelector('.modal-x')?.click())

// story coming-soon (header nav)
await page.evaluate(() => {
  const a = [...document.querySelectorAll('.nav a')].find(
    (n) => n.textContent.trim() === 'Story',
  )
  a?.click()
})
await sleep(700)
await shot('modal-story')
await page.evaluate(() => document.querySelector('.modal-x')?.click())

// capabilities panel
await parkAt('caps', 0.12)
await shot('caps')

await browser.close()
console.log('DONE →', OUT)
