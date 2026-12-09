/**
 * Static prerender: renders <App /> to HTML at build time and injects it into dist/index.html,
 * so the page paints (and is crawlable) before JavaScript runs. Also preloads the heading font.
 */
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const ssrEntry = readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f))
const { render } = await import(pathToFileURL(join(ssrDir, ssrEntry)).href)

const htmlPath = join(dist, 'index.html')
let html = readFileSync(htmlPath, 'utf8')
html = html.replace('<!--app-html-->', render())

const assets = readdirSync(join(dist, 'assets'))
const font = assets.find((f) => /space-grotesk-latin-wght-normal.*\.woff2$/.test(f))
const preload = font ? `<link rel="preload" href="./assets/${font}" as="font" type="font/woff2" crossorigin />` : ''
html = html.replace('<!--preload-fonts-->', preload)

writeFileSync(htmlPath, html)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ prerendered dist/index.html${font ? ' (+ font preload)' : ''}`)
