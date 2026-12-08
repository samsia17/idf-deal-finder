# CremaVolt — Google Ads launch kit

How to plug the site into **Shopify + Google Ads** and launch a first Search test. Every ad text below fits Google's limits: headlines ≤ 30 characters, descriptions ≤ 90, callouts and sitelink text ≤ 25.

> ⚠ Before launching: run `npm run check:launch` in `cremavolt/`. It lists every placeholder still in `product.json` (policies, contact details, delivery times, specs to confirm, media, IDs). Google often rejects dropshipping stores for missing business information or unclear policies (the "Misrepresentation" policy).

---

## 1. Why Shopify (and not Stripe)

| | Shopify | Stripe Payment Links |
| --- | --- | --- |
| **Purchase** conversion in Google Ads | ✅ Native, with Enhanced Conversions (the *Google & YouTube* app) | ❌ Has to be built by hand (success page, no reliable deduplication) |
| Merchant Center / Shopping / Performance Max | ✅ Product feed synced automatically | ❌ Feed has to be made by hand |
| Supplier fulfilment (dropshipping) | ✅ Fulfilment apps, tracking emails | ❌ Manual |
| Checkout conversion rate | ✅ Shop Pay, Apple Pay, Google Pay, PayPal | Good, but no Shop Pay |
| Sales tax, abandoned-cart emails, order management | ✅ Built in | ❌ |

The site stays as the landing page (fast, prerendered). Shopify is used **only for the checkout** (cart permalink), so the buyer goes straight to payment.

## 2. Shopify setup (about 1 hour)

1. **Store:** Basic plan. Create the product *CremaVolt Portable Espresso* with **2 variants**:
   - `Single`: $84.99
   - `2-pack`: bundle price (e.g. $149.99). The site sends 1 × this variant for the 2-pack offer.
   - (Optional add-on: a separate product.)
2. **Domain:** connect `shop.cremavolt.com` as the store's primary domain (CNAME `shop` → `shops.myshopify.com`). The root `cremavolt.com` points to Vercel/Netlify (the site).
   → Same root domain = the Google click cookie (`_gcl_aw`) is shared between the site and the checkout, so attribution holds without extra setup.
3. **Variant IDs:** Products → the product → click a variant. The URL ends in `/variants/1234567890`. Put the IDs in `product.json`:
   ```json
   "checkout": { "provider": "shopify", "shopifyDomain": "shop.cremavolt.com", ... },
   "offers": [ { "id": "single", "shopifyVariantId": "1234567890", ... },
               { "id": "duo",    "shopifyVariantId": "1234567891", ... } ]
   ```
   The cart then sends buyers to `https://shop.cremavolt.com/cart/1234567891:1?gclid=…&utm_…`.
4. **Payments:** Shopify Payments + Shop Pay + PayPal + Apple Pay + Google Pay. Make the `payments` list in `product.json` match what you actually accept.
5. **Shipping:** a free US shipping rate (it has to match "Free US shipping" on the site and in the ads).
6. **Policies:** Settings → Policies. Paste the same texts as `product.json → policies` (Shopify shows them at checkout).
7. **Fulfilment:** connect your supplier app, and make sure no supplier branding appears in the parcel or the emails.

## 3. Conversion tracking

1. Install Shopify's **Google & YouTube** app → connect your **Google Ads**, **Merchant Center** and **GA4** accounts. It installs **Purchase** conversion tracking on the checkout. Turn on **Enhanced Conversions**.
2. In `product.json → tracking`, on the site:
   - `googleAdsId`: `AW-…` (the same Ads account)
   - `ga4Id`: `G-…` (the same GA4 property as the Shopify app)
   - Leave `gtmId` as a placeholder (use direct gtag **or** GTM, not both).
   - Optional: `beginCheckoutLabel`, a "Begin checkout" conversion created in Google Ads.
3. In Google Ads → **Goals → Conversions**:
   - **Purchase (Shopify)** → **Primary**. Bidding optimizes for this.
   - **Begin checkout (site)** and Add to cart → **Secondary** (watched, not used for bidding).
4. Turn on **auto-tagging** (gclid) in the account settings.
5. Test: click your own ad (or visit `cremavolt.com/?gclid=test`), add to cart, check out → check *Tag Assistant* and the GA4 "Realtime" report.

Events sent by the site: `view_item`, `add_to_cart`, `begin_checkout` (GA4 ecommerce format, with `items`). Shopify sends `purchase`.

## 4. Landing pages (message match → Quality Score)

Each ad group has its own page, with a headline and eyebrow matched to its keywords (prerendered, canonical → home page). Edit them in `product.json → landingVariants`.

| Ad group | Final URL | H1 |
| --- | --- | --- |
| Generic | `https://cremavolt.com/` | Real espresso. No outlet required. |
| Office | `https://cremavolt.com/desk` | Real espresso at your desk. |
| Car | `https://cremavolt.com/car` | Real espresso on the road. |
| Camping | `https://cremavolt.com/camping` | Real espresso at the campsite. |
| Travel | `https://cremavolt.com/travel` | Your espresso, packed. |
| Gift | `https://cremavolt.com/gift` | The gift for coffee people. |

Campaign-level **final URL suffix**:
```
utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}&utm_term={keyword}
```
These parameters (and the gclid) are carried into the Shopify checkout.

## 5. Search campaign (test)

- **Type:** Search only. **Untick** the Search Partners and Display networks.
- **Locations:** United States, option *"Presence: people in or regularly in your targeted locations"*.
- **Language:** English.
- **Bidding:** start with *Maximize clicks* with a max CPC cap for the first 1–2 weeks (to collect data), then *Maximize conversions*, and *Target CPA* once you have about 15–30 purchases a month.
- **Budget:** aim for at least 20–30 clicks a day so you can read results within 1–2 weeks.
- **Match types:** phrase and exact match to start; broad match only once conversions are flowing.

### Keywords by ad group

**Generic**: "portable espresso maker", "portable espresso machine", "cordless espresso maker", "battery powered espresso maker", "rechargeable espresso machine", "self heating espresso maker", "electric portable espresso maker", [portable espresso maker]
**Office**: "office espresso maker", "espresso maker for office", "desk espresso machine"
**Car**: "car espresso maker", "espresso maker for car", "12v espresso machine", "car espresso machine"
**Camping**: "camping espresso maker", "espresso maker for camping", "outdoor espresso maker"
**Travel**: "travel espresso maker", "travel espresso machine", "espresso maker for travel", "hotel espresso maker"
**Gift**: "gifts for coffee lovers", "espresso lover gift", "coffee gadget gift"

**Negative keywords (campaign level)**: free, diy, how to, repair, parts, replacement, manual, hand pump, descale, cleaning, recipe, jobs, used, refurbished, rental, commercial, wholesale, near me, cafe, starbucks, plus any competitor brand names you don't want to show for.
(Keep "review" / "best": those searchers are often close to buying.)

### Responsive Search Ad: headlines (≤ 30 characters)

Common to all ad groups:
1. Cordless Espresso Maker
2. Real Espresso, No Outlet
3. Self-Heating Espresso Maker
4. Portable Espresso Maker
5. Brew Espresso Anywhere
6. Heats Its Own Water
7. Works With Grounds & Capsules
8. USB & Car Charging ⚑
9. Free US Shipping
10. Ships From a US Warehouse ⚑
11. 30-Day Returns ⚑
12. CremaVolt Portable Espresso
13. $84.99 With Free Shipping
14. One Button. Real Espresso.
15. Rechargeable Espresso Maker

Swap 3–4 headlines per ad group:
- Office: Office Espresso Maker · Espresso at Your Desk
- Car: Car Espresso Maker · Charges From Your 12 V Outlet ⚑ · Espresso on the Road
- Camping: Camping Espresso Maker · No Stove. No Outlet. · Espresso at the Campsite
- Travel: Travel Espresso Maker · Fits in Your Bag · Brew in Your Hotel Room
- Gift: Gift for Coffee Lovers · A Gift They'll Use Daily · For Coffee People on the Go

Pin "Cordless Espresso Maker" (or the ad group's keyword headline) to position 1.

### Descriptions (≤ 90 characters)

- Cordless and self-heating: brew real espresso at your desk, in the car or outdoors.
- Works with ground coffee, NS and DG capsules. Rechargeable, with USB and 12 V charging. ⚑
- Add water and coffee, press one button, brew. Free US shipping and 30-day returns. ⚑
- Ships from a US warehouse. Secure checkout with the payment methods you already use. ⚑
- Office: Real espresso between calls, no office kitchen needed. Cordless and self-heating.
- Car: Charges from your car's 12 V outlet. Brew a real shot at the rest stop, once parked. ⚑
- Camping: No stove, no outlet, no fire. A rechargeable espresso maker that heats its own water.
- Travel: Bag-sized and self-heating. Skip the pod machine in the hotel room and bring your own.
- Gift: A cordless espresso maker for the coffee lover who's always on the move.

⚑ = only once confirmed (sample, return policy, warehouse). Never use an unverified claim in an ad: Google and the FTC hold you to what the ad says.

### Assets

- **Sitelinks** (real pages, not #anchors): For the Car → `/car` · For Camping → `/camping` · For Travel → `/travel` · For the Office → `/desk` · Shipping → `/shipping` · Returns → `/returns`
- **Callouts** (≤ 25 characters): Free US Shipping · Ships From the US · Grounds or Capsules · USB & Car Charging · One-Button Brewing · Secure Checkout · 30-Day Returns · Self-Heating
- **Structured snippet**: header *Types*: Ground Coffee, NS Capsules, DG Capsules
- **Price**: CremaVolt (1): $84.99 · CremaVolt 2-Pack: bundle price
- **Images**: add your real product and lifestyle photos (square 1:1 and landscape 1.91:1) once you have them.

### Rules to follow in ads

- Don't write **"Nespresso"** in the ad text (trademark). "NS capsules" or "capsule-compatible" are fine.
- No unverified claims (20 bar, 4 shots, battery…) until the sample is checked; no invented reviews, ratings or customer numbers.
- No false urgency ("today only", fake countdowns). No caffeine health claims.

## 6. After Search: Shopping / Performance Max

Once purchases are coming in from Search (about 15–30 conversions):
1. Merchant Center: the product is synced by the Shopify app. Claim the **root domain** `cremavolt.com` (which covers `shop.`).
2. Shipping and returns settings in Merchant Center: the same values as `product.json → merchant` (which also feeds the site's Product structured data).
3. Optionally send Shopping traffic to the landing page rather than the Shopify product page: in Merchant Center add a supplemental feed with the `link` attribute = `https://cremavolt.com/`. The price and availability on the page have to match.
4. Launch Performance Max with your best videos and images (the same ones as on the site).

## 7. Launch checklist

- [ ] `npm run check:launch` → 0 items
- [ ] Real policies (`/shipping`, `/returns`, `/privacy-policy`, `/terms-of-service`) and real contact details (`/contact`, footer)
- [ ] Same price on the ad, the page and the Shopify checkout ($84.99 / bundle)
- [ ] Shopify checkout tested with a real order (then refunded)
- [ ] Purchase conversion seen in Google Ads (status "Recording conversions")
- [ ] Auto-tagging on, final URL suffix set
- [ ] Specs confirmed (`showConfirmTags: false`) and no supplier branding in the media
