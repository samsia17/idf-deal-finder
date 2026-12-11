# CremaVolt — single-product order site

Premium one-page store for **CremaVolt Portable Espresso**. It's built for mobile visitors arriving from Google Ads and short video ads.
Stack: React 18 + Vite 5 + Tailwind CSS 3. No 3D or animation libraries: the hero "render", the steam, the parallax and the extraction line are CSS/SVG, with IntersectionObserver for reveals.

Every page is **prerendered to static HTML** at build time, then hydrated by React. Google, AdsBot and visitors get the full content before JavaScript runs.
Checkout runs on **Shopify** (cart permalink), and Google Ads purchase tracking comes from Shopify's Google & YouTube app. **The full Google Ads setup is in [`GOOGLE_ADS.md`](GOOGLE_ADS.md).**

Lighthouse (mobile, production build, placeholder media), on `/` and `/car`: **Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100** (LCP 1.4 s).
Re-check after adding real images and videos.

## Run

```bash
cd cremavolt
npm install
npm run dev       # http://localhost:5173
npm run build     # client build + SSR build + prerender of every page → dist/
npm run preview   # serve dist/ locally (same routing as Vercel/Netlify)
npm run check:launch   # lists everything still blocking an ad launch (exits 1 if any)
```

## Deploy

- **Vercel:** import the repo, set **Root Directory = `cremavolt`**. `vercel.json` already sets the build command, the output folder, the policy-page rewrites and asset caching.
- **Netlify:** set **Base directory = `cremavolt`**. `netlify.toml` already sets the build command, the publish folder, the redirects and the headers.

Pages built: `/`, ad landing pages `/desk`, `/car`, `/camping`, `/travel`, `/gift`, and policy pages `/shipping`, `/returns`, `/privacy-policy`, `/terms-of-service`, `/contact`. Each is written to `dist/<page>/index.html` with its own title, canonical and structured data.

## Edit content — one file

**Everything editable is in [`src/data/product.json`](src/data/product.json):** copy, price, bundles, add-on, specs, FAQ, comparison, policies, media paths, checkout and tracking IDs.
In dev the page reloads when you save it. At build time, `scripts/seo.js` reads the same file to write each page's `<title>`, meta description, canonical, Open Graph and Twitter tags, and JSON-LD: `Product` (with shipping and return details for Merchant Center once `merchant.*` is filled), `FAQPage` (answers without placeholders only) and `Organization` (once `business.*` is real).

Useful switches:

| Key | What it does |
| --- | --- |
| `showConfirmTags` | Shows small `CONFIRM` badges next to every unverified supplier spec. Set to `false` once the sample is checked. |
| `showSocialProof` | Shows or hides the reviews/UGC section (default `false`; never ship invented reviews). |
| `announcement.enabled` | Turns the top bar on or off. |
| `addOn.enabled` | Shows the optional add-on checkbox in the bundle block. |
| `offers[].recommended` | The offer preselected in the bundle block. |
| `proof.logos` | Press/creator logos. The strip stays hidden while the array is empty. |
| `landingVariants.*` | One ad landing page per key (`/car`…): eyebrow, H1, subhead, meta title. Add a key to add a page (also add it to `vercel.json` rewrites). |
| `business.*` | Legal name, address, email, hours: shown in the footer and on `/contact` (needed for Google Ads approval). |
| `merchant.*` | Shipping and return figures for the Product structured data. |

### Media

Put files in `public/media/` and reference them as `/media/file.ext`. Wherever a `src` is empty, the page shows a dashed placeholder box labelled with the recommended format.

| Slot (product.json) | Format | Size |
| --- | --- | --- |
| `hero.media.video` + `hero.media.poster` (or `hero.media.image`) | 4:5 (or 9:16), muted loop, **poster required** | 1080×1350 / 1080×1920 |
| `benefits.video.src` + `poster` | close-up pour, crema forming, 6–10 s | 1080×1350 |
| `howItWorks.media.src` | 3-step sequence (image or video) | 1080×1350 |
| `anatomy.media.src` | exploded or 3/4 view on warm neutral background | 1600×1600 |
| `useCases.items[].media.src` | lifestyle: desk, car, hotel, camping | 1080×1350 each |
| `socialProof.ugc[].src` | vertical customer clips | 1080×1920 |
| `meta.ogImage` → `public/og-image.jpg` | social share image | 1200×630 |

Export images as AVIF + WebP. `Media.jsx` accepts `sources` for `<picture>`/`srcset`.
Videos only load when they come near the viewport (`preload="none"`), and they don't autoplay when the visitor has reduced motion turned on.
The hero poster paints first; the hero video is added only after the page has finished loading. Once you have a real poster, uncomment the `<link rel="preload">` for it in `index.html`.
After swapping in a real anatomy photo, adjust `anatomy.callouts[].x/y` (percentages of the image box) so the leader lines hit the right parts.

Until real photography exists, the hero, anatomy, bundle, sticky bar and cart show a vector render of the product (`ProductRender.jsx`).

## Checkout (Shopify)

`product.json → checkout.shopifyDomain` + `offers[].shopifyVariantId` (+ `addOn.shopifyVariantId`). The cart sends the buyer to the Shopify cart permalink
`https://{shopifyDomain}/cart/{variantId}:{qty},…` and appends the landing page's `gclid`, `gbraid`, `wbraid` and `utm_*` for attribution.
The 2-pack is its own Shopify variant priced at the bundle price. Logic: `checkoutUrlFor()` in `src/lib/cart.jsx`.
While nothing is set, the Checkout button shows an inline notice instead of navigating. Step-by-step Shopify setup: [`GOOGLE_ADS.md`](GOOGLE_ADS.md#2-shopify-setup-about-1-hour).

## Tracking

IDs go in `product.json → tracking`; the logic is in `src/lib/tracking.js`. IDs left as placeholders are ignored, so nothing loads until you add real ones.

- **Purchase** (primary Google Ads conversion) is sent by Shopify's *Google & YouTube* app from the checkout, with Enhanced Conversions.
- The site sends GA4 ecommerce events `view_item`, `add_to_cart` and `begin_checkout`, with `items`. Optional **secondary** Ads conversions: `beginCheckoutLabel`, `addToCartLabel`.
- `gtmId` → the same events are pushed to `window.dataLayer`. **Use either GTM or direct gtag, not both.**
- The Begin checkout hit is sent before the redirect to Shopify (beacon + callback, 800 ms max).
- Attribution: run Shopify on a subdomain (`shop.cremavolt.com`) so the Google click cookie is shared; the click and UTM parameters are also passed in the checkout URL.
- Loading (`loadStrategy`): `idle` (default: after page load when the browser is idle, or at the first interaction), `interaction`, or `load`.
- `metaPixelId` → the code is in `tracking.js`, commented out. **Consent:** there is a Consent Mode v2 block in `tracking.js` (`CONSENT` comment), needed only for EEA/UK traffic.

## Project structure

```
cremavolt/
├── GOOGLE_ADS.md            # Shopify + Google Ads setup, keywords, ad copy, assets
├── index.html               # template: <!--SEO--> and <!--app--> filled per page at build
├── vite.config.js           # React; dev-time SEO head; preview routing
├── scripts/
│   ├── seo.js               # <head> tags + JSON-LD per page
│   ├── prerender.js         # writes dist/<page>/index.html from the SSR build
│   └── launch-check.js      # `npm run check:launch`
├── tailwind.config.js       # design tokens (palette, fonts)
├── vercel.json / netlify.toml
├── public/                  # favicon, robots.txt, sitemap.xml, media/
└── src/
    ├── data/product.json    # ← ALL CONTENT
    ├── index.css            # base styles, buttons, glass, reveal, steam, grain, reduced-motion
    ├── main.jsx             # hydrates the prerendered HTML
    ├── entry-server.jsx     # renderToString for the prerender
    ├── routes.js            # home / ad variants / policy pages
    ├── App.jsx              # page assembly
    ├── lib/                 # content helpers, cart (context + checkout URL), tracking, hooks
    └── components/          # one file per section + primitives (Media, Reveal, CountUp, Icons…)
```

## Design and accessibility notes

- **Video-ad traffic → `/go`.** The express page is one screen: visual, price, pack, **Buy now**, every key fact in one list, 4 FAQs, and a sticky buy bar.
  - **Buy now** (on `/go`, in the home hero and in the sticky bar) skips the cart and opens the Shopify checkout directly, keeping the UTM and click IDs.
  - **"or add to cart"** keeps the cart and its 2-pack upsell available.
  - Shopify settings for a short, one-page checkout with Apple Pay / Google Pay / Shop Pay are in [`CHECKOUT.md`](CHECKOUT.md).
- **v3: conversion-first layout.** The page is built like an e-commerce product page; it's about 40% shorter than v2.
  - **Hero = buy box.** The iconic visual sits in a gallery with photo slots (`hero.gallery`). Next to it: benefit bullets, the pack picker with the computed saving, the CTA, delivery, returns and payment info, and accordions for box contents, specs and shipping.
  - **Sections:** trust bar, "Why it's worth it", savings calculator (`savings`), how it works, comparison against coffee shop, instant coffee and manual makers, use cases, 30-day risk-free, good to know, FAQ (first 6 questions, then "show all"), final CTA.
  - **Cart:** free-shipping confirmation, and a one-click upgrade to the 2-pack whenever the cart holds a single unit.
  - **Colors:** one vivid orange `#C2410C` for every buy action (5.2:1 with white), green `#15803D` for savings and trust ticks, a dark espresso `#1C1210` stage and bands, cream backgrounds.
  - **Compliance rules kept:**
    - no fake urgency, scarcity or countdowns;
    - no invented reviews;
    - "Best value" is backed by the per-unit price;
    - savings come only from the visitor's own numbers.
- **v2 look (warm and welcoming).** At the owner's request, the dark "tech" palette from the original brief was replaced with a lighter, everyday style aimed at a broad audience:
  - cream backgrounds `#FBF6EF` / `#F3EADF`;
  - espresso-brown text `#2B1E16` (about 15:1);
  - secondary text `#5E4A3C` (about 7.7:1) and small print `#7A6454` (about 5.2:1);
  - one caramel accent `#9A4F22` for buttons and links (about 5.6:1, with cream text on it);
  - type: Fraunces for headings and Inter for body text, with no monospace or uppercase "spec" labels.
- **Content added for v2:**
  - "Sound familiar?": everyday pain points, then the fix;
  - "Good to know before you buy": honest limits such as shot size, charges, heating time, grind, driving and flying. In this section `[...]` markers render as small CONFIRM tags.
- Don't name a Tailwind color `base`, `sm`, `lg` and so on: `text-base` would then be both a size and a color. This bug hid the FAQ answers; it's fixed by using `text-[16px]`.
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

Run `npm run check:launch` at any time to get the exact list of what's left.

**Commercial and legal**
- [ ] Shipping origin and delivery window `[X–Y DAYS]` (guarantee card, FAQ, shipping policy)
- [ ] Return policy (announcement bar, hero trust row, bundle perks, guarantee card, FAQ, returns page)
- [ ] 2-pack bundle price (`offers[1].price`, then set `priceIsPlaceholder: false`)
- [ ] Add-on (optional: `addOn.*`, `enabled: true`)
- [ ] Policies (`policies.*`): drafts are written. Fill in the `[…]` and have them reviewed (they are not legal advice)
- [ ] Business identity (`business.*`: legal name, address, email, hours)
- [ ] Merchant Center figures (`merchant.shipping.*`, `merchant.returns.days`)
- [ ] Airline/battery answer in the FAQ (check the rules first)
- [ ] California Prop 65 notice, if applicable
- [ ] Payment icons: replace the text pills with official marks once your processor confirms the methods

**Media:** hero video + poster · benefits video · how-it-works · anatomy photo · 4 lifestyle shots · OG image 1200×630

**Tech**
- [ ] Shopify: store, `shop.` subdomain, variant IDs, payments, free US shipping, Google & YouTube app (see GOOGLE_ADS.md)
- [ ] Google Ads ID + GA4 ID (direct gtag) · Purchase = primary conversion · auto-tagging · Meta pixel (optional)
- [ ] Register cremavolt.com (it is used in canonical/OG/sitemap/robots: update `meta.siteUrl`, `public/sitemap.xml` and `public/robots.txt` if the domain changes)
- [ ] Social proof: only once real reviews exist → `showSocialProof: true`
