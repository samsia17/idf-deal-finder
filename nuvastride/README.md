# Nuvastride — Desk Elliptical product site

Single-product order site (React 19 + Vite 8 + Tailwind CSS 4). Mobile-first, prerendered to static HTML, deployable to Vercel or Netlify with zero config.

```bash
cd nuvastride
npm install
npm run dev        # http://localhost:5173 (live reload, also on product.json edits)
npm run build      # → dist/ (static, prerendered HTML + JSON-LD)
npm run preview    # serve dist/ locally
```

Node 20+ (22 recommended).

---

## 1. Edit content — one file

**Everything editable lives in `src/data/product.json`**: copy, prices, offers, specs, FAQ, media paths, flags, tracking IDs, checkout URL.

- Any text inside `[SQUARE BRACKETS]` is rendered on the site as a visible amber dashed tag, so unfinished content can't slip through unnoticed. Remove the brackets once a value is confirmed.
- `{price}` inside any string is replaced with `pricing.price` (formatted `$129.99`). Change the price once, and every CTA updates.
- `flags` turn sections on/off:

| flag | default | effect |
|---|---|---|
| `showAnnouncement` | `true` | Top bar (dismissible per session) |
| `showProofStrip` | `false` | Press/creator logos. Only enable with real logos in `proofStrip.logos` (`{name, src, width, height}`) |
| `showSocialProof` | `false` | Testimonials + UGC videos. **Only with real reviews** |
| `showAddOn` | `false` | Add-on checkbox in the offer block (`offers.addOn`) |
| `showProp65` | `true` | Prop 65 FAQ entry |
| `showPlaceholderTags` | `true` | Set `false` to hide all `[...]` tags (do this only once everything is filled) |

SEO tags, Open Graph, canonical, **Product** and **FAQPage** JSON-LD are generated from the same file at build time (`vite.config.js`). FAQ answers that are only placeholders are left out of the JSON-LD automatically. `aggregateRating`/`review` are never emitted.

### Offers / bundles
`offers.items[]`: `price`, `compareAtPrice`, `badge`, `checkoutUrl`.
- A savings label appears **only** when `discountConfirmed: true` and `compareAtPrice > price`.
- `priceIsPlaceholder: true` shows `priceLabel` instead of the number. Set it to `false` once the bundle price is final.
- `offers.recommendedOfferId` = the preselected card (default `single`; switch to `duo` once its price is confirmed).

---

## 2. Plug in checkout

`product.json → checkout.url` (global) or `offers.items[].checkoutUrl` (per offer, takes priority).
Tokens `{qty}` and `{offer}` are substituted. The integration point is commented in `src/components/CartDrawer.jsx` (`CHECKOUT:`).

| Provider | Example value |
|---|---|
| Shopify cart permalink | `https://YOURSTORE.myshopify.com/cart/VARIANT_ID:{qty}` (bundle: a separate variant per offer) |
| Shopify Storefront API | create the cart server-side and put the returned `checkoutUrl` here |
| Stripe Payment Link | `https://buy.stripe.com/xxxx` (one link per offer; enable "adjustable quantity") |

While the URL still contains `[...]`, the Checkout button shows a "not connected yet" notice instead of navigating. `begin_checkout` still fires so you can test tracking.

---

## 3. Tracking

`product.json → tracking`

| key | example |
|---|---|
| `googleAdsId` | `AW-123456789` |
| `googleAdsConversionLabel` | `AbC-D_efG-h12_34-567` |
| `ga4Id` | `G-ABCDE12345` |
| `gtmId` | `GTM-ABC1234` (optional; leave empty if you only use gtag) |
| `metaPixelId` | optional; also uncomment the block in `src/lib/tracking.js` |

- Scripts load **after the first interaction** (scroll/tap/key) or after `loadTimeoutMs`, never blocking render. `"loadStrategy": "immediate"` loads on page load instead.
- Events (gtag + `window.dataLayer` ecommerce push for GTM): `view_item` (page load), `add_to_cart` (every add-to-cart), `begin_checkout` (Checkout click) **+ Google Ads `conversion`** on `begin_checkout`.
- Empty IDs, or IDs still holding the `X` placeholders, are skipped. Events are still queued in `dataLayer` (in dev they are logged to the console as `[track]`).
- Consent: the default is "granted" (US traffic). The consent block is commented in `src/lib/tracking.js`. Switch to `denied` + a CMP if you run EU traffic.

> If you use GTM *and* gtag IDs, don't also configure the same GA4/Ads tags inside GTM, or events will double count.

---

## 4. Media

Put files in `public/media/` and reference them as `/media/…` in `product.json`. Missing media renders a labelled dashed box with the recommended ratio and size. The hero and anatomy fall back to a built-in vector render of the product.

Generate AVIF/WebP/JPG + srcset automatically:
```bash
mkdir media-src && cp ~/Downloads/hero.png media-src/
npm run images      # writes public/media/hero-{800,1200,1600}.{avif,webp,jpg} and prints a JSON snippet
```
Paste the snippet into e.g. `hero.media.image` (keep `alt`). The hero image/poster gets `<link rel="preload">` automatically.

Videos: MP4 (H.264), muted loops, ≤ 2–3 MB, **always with a `poster`**. They load only near the viewport (`preload="none"`). The hero video attaches only after `window.load`, so the poster stays the LCP.

**Do not use supplier listing photos**: they show the supplier's logo on the console and remote. Shoot your own or retouch the logo out of the sample.

---

## 5. Deploy

- **Vercel**: import the repo, set *Root Directory* = `nuvastride`. `vercel.json` handles build + cache headers.
- **Netlify**: base directory `nuvastride`. `netlify.toml` is included.
- Update `site.url` (canonical/OG/JSON-LD), `public/robots.txt` and `public/sitemap.xml` if the domain changes.
- Replace `public/og-placeholder.png` (1200×630) with a real product image.

---

## 6. Placeholder checklist (fill before ads go live)

**Media**
- [ ] Hero video 4:5 or 9:16 + poster (`hero.media.video`) *or* hero product image (`hero.media.image`)
- [ ] Feature loop: feet pedaling under a desk during a call (`benefits.feature.media`)
- [ ] Setup sequence image/video (`howItWorks.media`)
- [ ] Anatomy top/3-4 view image (`anatomy.media`), then re-check callout `x/y` percentages
- [ ] OG image 1200×630 (`public/og-placeholder.png`, `seo.ogImage`, `seo.schemaImage`)

**Specs (from the sample)**: `specs.rows`, `deskFit`, `problem.points`, `anatomy.callouts`
- [ ] Dimensions L × W × H · height under desk · min knee clearance
- [ ] Item weight · motor power (W) · voltage · max user weight
- [ ] Materials · assembly yes/no · remote battery type/included · in the box
- [ ] Modes: confirm manual vs auto behaviour (FAQ "Does the motor move my legs…")
- [ ] **Speed count**: the supplier listing says **15 speeds**, the brief says **12**. Confirm on the sample, then update `seo.description`, `benefits.cards[0]`, `specs`, `comparison`, the FAQ and `hero.console.max`
- [ ] Noise level → only then consider "quiet enough for calls" copy

**Commerce & policy**
- [ ] `checkout.url` (or per-offer `checkoutUrl`)
- [ ] Bundle price (`offers.items[1]`), then set `priceIsPlaceholder: false`
- [ ] Shipping window `[X–Y days]` (guarantee + FAQ)
- [ ] Return policy (announcement, hero trust row, guarantee, FAQ, final CTA)
- [ ] Contact email (`site.contactEmail`)
- [ ] `public/privacy.html` and `public/terms.html` content (needed for Google Ads approval)
- [ ] Prop 65 text if the supplier provides one (or set `showProp65: false`)
- [ ] Payment badges: match what your checkout actually accepts (`payments`)

**Tracking**: Google Ads ID + conversion label, GA4 ID, GTM ID (optional), Meta pixel (optional)

**Social proof (later)**: real testimonials, rating, UGC clips → `socialProof`, then `showSocialProof: true`

---

## Project structure

```
nuvastride/
├─ index.html                 # shell; head is filled from product.json at build
├─ vite.config.js             # React + Tailwind + SEO/JSON-LD injection plugin
├─ vercel.json · netlify.toml
├─ public/                    # favicon, OG image, robots, sitemap, privacy/terms, media/
├─ scripts/
│  ├─ prerender.mjs           # renders the app to static HTML after build + font preload
│  └─ optimize-images.mjs     # AVIF/WebP/JPG + srcset generator (sharp)
└─ src/
   ├─ data/product.json       # ← ALL content
   ├─ main.jsx · entry-server.jsx · App.jsx · index.css (design tokens)
   ├─ lib/  content.js · cart.jsx · tracking.js · hooks.js
   └─ components/
      AnnouncementBar · Header · Hero · ProofStrip · ProblemSolution · Benefits
      HowItWorks · Anatomy · Specs · DeskFit · Comparison · Bundles · SocialProof
      Guarantee · FAQ · FinalCTA · Footer · StickyBar · CartDrawer · OrbitLine
      ProductArt (vector product render) · Icons · ui (Txt, Reveal, LazyVideo, CountUp…)
```

### Notes on design and accessibility
- Palette, type and motion follow the brief. Tokens are in `src/index.css` (`@theme`).
- `#6B7280` (muted) is 4.2:1 on `#07080A`, below AA for small text, so it is used only for decorative/large elements. Small secondary text uses `#A3A8B0`. Lime on black and black on lime both pass AAA.
- All motion uses transform/opacity and is disabled under `prefers-reduced-motion`. That covers the float, parallax, count-up, orbit drawing and light streaks.
- The cart drawer traps focus, closes on Esc or backdrop click, and returns focus to where it came from. The accordion uses `aria-expanded`/`aria-controls`.
- Lighthouse (mobile, local preview): Performance 95 · Accessibility 96+ · Best Practices 100 · SEO 100.
