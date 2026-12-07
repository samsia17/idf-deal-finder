# CremaVolt — single-product order site

Premium one-page store for **CremaVolt Portable Espresso**. It's built for mobile visitors arriving from Google Ads and short video ads.
Stack: React 18 + Vite 5 + Tailwind CSS 3. No 3D or animation libraries: the hero "render", the steam, the parallax and the extraction line are CSS/SVG, with IntersectionObserver for reveals.

Lighthouse (mobile, production build, placeholder media): **Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100**.
Re-check after adding real images and videos.

## Run

```bash
cd cremavolt
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve dist/ locally
```

## Deploy

- **Vercel:** import the repo, set **Root Directory = `cremavolt`**. `vercel.json` already sets the build command, the output folder, the policy-page rewrites and asset caching.
- **Netlify:** set **Base directory = `cremavolt`**. `netlify.toml` already sets the build command, the publish folder, the redirects and the headers.

Policy pages are served at real paths (`/shipping`, `/returns`, `/privacy-policy`, `/terms-of-service`, `/contact`) through SPA rewrites. Google Ads reviewers can open them directly.

## Edit content — one file

**Everything editable is in [`src/data/product.json`](src/data/product.json):** copy, price, bundles, add-on, specs, FAQ, comparison, policies, media paths, checkout and tracking IDs.
In dev the page reloads when you save it. At build time, `vite.config.js` reads the same file to write the `<title>`, meta description, canonical URL, Open Graph and Twitter tags, plus JSON-LD `Product` and `FAQPage` into `index.html`. Crawlers see them without running JavaScript.

Useful switches:

| Key | What it does |
| --- | --- |
| `showConfirmTags` | Shows small `CONFIRM` badges next to every unverified supplier spec. Set to `false` once the sample is checked. |
| `showSocialProof` | Shows or hides the reviews/UGC section (default `false`; never ship invented reviews). |
| `announcement.enabled` | Turns the top bar on or off. |
| `addOn.enabled` | Shows the optional add-on checkbox in the bundle block. |
| `offers[].recommended` | The offer preselected in the bundle block. |
| `proof.logos` | Press/creator logos. The strip stays hidden while the array is empty. |

### Media

Put files in `public/media/` and reference them as `/media/file.ext`. Wherever a `src` is empty, the page shows a dashed placeholder box labelled with the recommended format.

| Slot (product.json) | Format | Size |
| --- | --- | --- |
| `hero.media.video` + `hero.media.poster` (or `hero.media.image`) | 4:5 (or 9:16), muted loop, **poster required** | 1080×1350 / 1080×1920 |
| `benefits.video.src` + `poster` | close-up pour, crema forming, 6–10 s | 1080×1350 |
| `howItWorks.media.src` | 3-step sequence (image or video) | 1080×1350 |
| `anatomy.media.src` | exploded or 3/4 view on dark background | 1600×1600 |
| `useCases.items[].media.src` | lifestyle: desk, car, hotel, camping | 1080×1350 each |
| `socialProof.ugc[].src` | vertical customer clips | 1080×1920 |
| `meta.ogImage` → `public/og-image.jpg` | social share image | 1200×630 |

Export images as AVIF + WebP. `Media.jsx` accepts `sources` for `<picture>`/`srcset`.
Videos only load when they come near the viewport (`preload="none"`), and they don't autoplay when the visitor has reduced motion turned on.
The hero poster paints first; the hero video is added only after the page has finished loading. Once you have a real poster, uncomment the `<link rel="preload">` for it in `index.html`.
After swapping in a real anatomy photo, adjust `anatomy.callouts[].x/y` (percentages of the image box) so the leader lines hit the right parts.

Until real photography exists, the hero, anatomy, bundle, sticky bar and cart show a vector render of the product (`ProductRender.jsx`).

## Checkout

The **CHECKOUT** comments are in `index.html`, `src/lib/cart.jsx` (`checkoutUrlFor`) and `src/components/CartDrawer.jsx`. Configure it in `product.json → checkout`:

1. **Shopify cart permalink:** set `checkout.shopifyDomain` (e.g. `yourstore.myshopify.com`) and each `offers[].shopifyVariantId`. The cart sends the buyer to `https://domain/cart/VARIANT:QTY,...`.
2. **Stripe Payment Links:** put one link per offer in `offers[].checkoutUrl`. This is used when the cart holds a single line.
3. **Any hosted checkout:** set `checkout.url` (replaces `[CHECKOUT_URL_PLACEHOLDER]`).

While all three are placeholders, the Checkout button shows an inline notice instead of navigating.

## Tracking

IDs go in `product.json → tracking`; the logic is in `src/lib/tracking.js`. IDs left as placeholders are ignored, so nothing loads until you add real ones.

- `googleAdsId` (`AW-XXXXXXXXX`) + `conversionLabel` → Google Ads conversion fires on **begin_checkout**.
- `ga4Id` (`G-XXXXXXXXXX`) → GA4 events: `view_item` (page load), `add_to_cart`, `begin_checkout`, with ecommerce `items`.
- `gtmId` (`GTM-XXXXXXX`) → the same events are pushed to `window.dataLayer` in GA4 ecommerce format.
  **Use either GTM or direct gtag, not both,** to avoid double counting.
- `metaPixelId` → the Meta pixel code is present but commented out in `tracking.js`. Uncomment it to enable.
- Scripts load async after the first interaction (scroll, tap or key) or after `fallbackDelayMs` (3.5 s). Set `loadStrategy: "load"` to load them straight away.
- **Consent:** there is a Consent Mode v2 default block in `tracking.js` (look for the `CONSENT` comment). Wire a CMP before running ads in regions that require opt-in.

## Project structure

```
cremavolt/
├── index.html               # SEO tags injected at build; fonts; CHECKOUT/TRACKING notes
├── vite.config.js           # React + SEO/JSON-LD injection from product.json
├── tailwind.config.js       # design tokens (palette, fonts)
├── vercel.json / netlify.toml
├── public/                  # favicon, robots.txt, sitemap.xml, media/
└── src/
    ├── data/product.json    # ← ALL CONTENT
    ├── index.css            # base styles, buttons, glass, reveal, steam, grain, reduced-motion
    ├── main.jsx / App.jsx   # page assembly + policy-page routing
    ├── lib/                 # content helpers, cart (context + checkout URL), tracking, hooks
    └── components/          # one file per section + primitives (Media, Reveal, CountUp, Icons…)
```

## Design and accessibility notes

- Palette as briefed, except **muted text**: `#7D746B` measures about 4.3:1 on `#0A0908`, which fails WCAG AA for small text, so it's nudged to `#8E857B` (about 5.2:1). Copper `#C98A5B` on the background is about 6.9:1, and dark text `#120D0A` on copper buttons is about 6.7:1. On the ivory sections, accents use deep copper `#8A5530`, because standard copper on ivory fails AA.
- One `h1`, semantic landmarks, skip link and visible focus rings. The FAQ accordion uses `aria-expanded` and `aria-controls`. The cart drawer is a focus-trapped `role="dialog"`: Esc closes it and focus returns to where it was.
- `prefers-reduced-motion` turns off the float, steam, glow pulse, scroll flow, count-up and parallax, and reveals show immediately.
- The sticky add-to-cart bar is always on screen on mobile. On desktop it appears after the hero. It hides when the footer is visible or the cart is open.

## Pre-launch checklist

**Specs to confirm on the sample** (then set `showConfirmTags: false`)
- [ ] 20-bar pressure · 7500 mAh battery · about 4 hot shots per charge · 72 W heater · 60 ml tank · 80 °C / 176 °F
- [ ] Charging time 3–5 h · USB cable + 12 V car charger included · dry-burn protection
- [ ] Size 2.95 × 2.95 × 9.65 in · 1.58 lb · ABS / 304 stainless / silicone
- [ ] Brew time from cold water `[X MIN]` (How it works step 03 and the FAQ)
- [ ] Can it be used while charging? `[YES/NO]` (specs and FAQ)
- [ ] Capsule adapters included `[LIST]` (compatibility card)
- [ ] What's in the box `[LIST]` (specs)
- [ ] No supplier logo visible in any photo or video

**Commercial and legal**
- [ ] Shipping origin and delivery window `[X–Y DAYS]` (guarantee card, FAQ, shipping policy)
- [ ] Return policy (announcement bar, hero trust row, bundle perks, guarantee card, FAQ, returns page)
- [ ] 2-pack bundle price (`offers[1].price`, then set `priceIsPlaceholder: false`)
- [ ] Add-on (optional: `addOn.*`, `enabled: true`)
- [ ] Shipping, Returns, Privacy Policy, Terms of Service and Contact text (`policies.*`)
- [ ] Contact email (`footer.contactEmail`)
- [ ] Airline/battery answer in the FAQ (check the rules first)
- [ ] California Prop 65 notice, if applicable
- [ ] Payment icons: replace the text pills with official marks once your processor confirms the methods

**Media:** hero video + poster · benefits video · how-it-works · anatomy photo · 4 lifestyle shots · OG image 1200×630

**Tech**
- [ ] Checkout: Shopify domain + variant IDs, or Stripe links, or `checkout.url`
- [ ] Google Ads ID + conversion label · GA4 ID **or** GTM ID · Meta pixel (optional) · consent setup
- [ ] Register cremavolt.com (it is used in canonical/OG/sitemap/robots: update `meta.siteUrl`, `public/sitemap.xml` and `public/robots.txt` if the domain changes)
- [ ] Social proof: only once real reviews exist → `showSocialProof: true`
