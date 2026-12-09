import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dataPath = fileURLToPath(new URL('./src/data/product.json', import.meta.url))

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (base, path) => (/^https?:\/\//.test(path) ? path : base.replace(/\/$/, '') + path)
const stripBrackets = (s = '') => s.replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/\s+/g, ' ').trim()

/**
 * Injects <title>, meta, Open Graph, Twitter, canonical, preloads and JSON-LD
 * (Product + FAQPage) into index.html at build/dev time, straight from product.json.
 * Crawlers see it without running JavaScript.
 */
function productHead() {
  return {
    name: 'nuvastride-product-head',
    configureServer(server) {
      server.watcher.add(dataPath)
      server.watcher.on('change', (f) => {
        if (f === dataPath) server.ws.send({ type: 'full-reload' })
      })
    },
    transformIndexHtml(html) {
      const d = JSON.parse(readFileSync(dataPath, 'utf8'))
      const { site, seo, pricing, faq, flags, hero } = d
      const url = site.url.replace(/\/$/, '') + '/'
      const og = abs(site.url, seo.ogImage)

      const product = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: site.productName,
        brand: { '@type': 'Brand', name: site.brandName },
        image: [abs(site.url, seo.schemaImage)],
        description: seo.description,
        sku: seo.sku || undefined,
        gtin: seo.gtin || undefined,
        offers: {
          '@type': 'Offer',
          price: pricing.price.toFixed(2),
          priceCurrency: site.currency,
          availability: pricing.availability,
          url,
          itemCondition: 'https://schema.org/NewCondition',
        },
        // NOTE: aggregateRating / review intentionally omitted until real reviews exist.
      }

      // Placeholder-only answers are skipped so Google never indexes "[CONFIRM]" text.
      const faqItems = faq.items
        .filter((i) => !i.flag || flags[i.flag])
        .map((i) => ({ q: i.q, a: stripBrackets(i.a) }))
        .filter((i) => i.a.length > 12)
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((i) => ({
          '@type': 'Question',
          name: i.q,
          acceptedAnswer: { '@type': 'Answer', text: i.a },
        })),
      }

      const preloads = []
      if (hero.media.image.src) {
        preloads.push(`<link rel="preload" as="image" href="${esc(hero.media.image.src)}" fetchpriority="high" />`)
      }
      if (hero.media.video.poster) {
        preloads.push(`<link rel="preload" as="image" href="${esc(hero.media.video.poster)}" fetchpriority="high" />`)
      }

      const head = `
    <title>${esc(seo.title)}</title>
    <meta name="claude:search" content="Product landing page for an electric under-desk mini elliptical. Visitors read features, specs and FAQ, pick a single unit or a two-pack and add it to a cart. Dark, premium tech-brand look with lime accents and amber LED-style numbers. A DTC single-product store page." />
    <meta name="description" content="${esc(seo.description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta name="theme-color" content="${esc(site.themeColor)}" />
    <meta property="og:type" content="product" />
    <meta property="og:site_name" content="${esc(site.brandName)}" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(og)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />
    <meta property="product:price:amount" content="${pricing.price.toFixed(2)}" />
    <meta property="product:price:currency" content="${esc(site.currency)}" />
    <meta name="twitter:card" content="summary_large_image" />
    ${seo.twitterHandle ? `<meta name="twitter:site" content="${esc(seo.twitterHandle)}" />` : ''}
    <meta name="twitter:title" content="${esc(seo.title)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${esc(og)}" />
    ${preloads.join('\n    ')}
    <script type="application/ld+json">${JSON.stringify(product).replace(/</g, '\\u003c')}</script>
    <script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, '\\u003c')}</script>`

      return html.replace('<!--app-head-->', head).replace('<html lang="en">', `<html lang="${esc(site.lang)}">`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productHead()],
  base: './', // relative asset paths: works at a domain root, in a sub-folder or as a hosted preview
  build: { target: 'es2020', cssCodeSplit: false },
})
