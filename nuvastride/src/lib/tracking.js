/**
 * Tracking: Google tag (gtag.js) for GA4 + Google Ads, Google Tag Manager, optional Meta pixel.
 * IDs live in src/data/product.json → "tracking".
 *
 * • window.dataLayer + gtag() exist immediately, so events fired before the scripts load are queued.
 * • The actual scripts load after the first interaction (scroll, pointer, key, touch)
 *   or after `loadTimeoutMs`, whichever comes first — they never block rendering/LCP.
 * • Any ID left empty or still containing placeholder X's is skipped.
 *
 * Events: view_item (page load), add_to_cart, begin_checkout (+ Google Ads conversion).
 */
import { d, isUnset } from './content'

const cfg = d.tracking
const item = (offer, qty = 1) => ({
  item_id: offer?.id || d.seo.sku,
  item_name: d.site.productName + (offer && offer.qty > 1 ? ` (${offer.title})` : ''),
  item_brand: d.site.brandName,
  price: offer ? offer.price : d.pricing.price,
  quantity: qty,
})

let loaded = false

function inject(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

export function initTracking() {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }

  /* CONSENT PLACEHOLDER
   * US traffic: default granted. If you add a CMP / cookie banner (or run EU traffic),
   * switch defaults to 'denied' and call gtag('consent','update',{...}) from the banner.
   */
  window.gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  })
  window.gtag('js', new Date())
  if (!isUnset(cfg.ga4Id)) window.gtag('config', cfg.ga4Id)
  if (!isUnset(cfg.googleAdsId)) window.gtag('config', cfg.googleAdsId)

  const load = () => {
    if (loaded) return
    loaded = true
    events.forEach((e) => window.removeEventListener(e, load, opts))
    const tagId = !isUnset(cfg.ga4Id) ? cfg.ga4Id : !isUnset(cfg.googleAdsId) ? cfg.googleAdsId : null
    if (tagId) inject(`https://www.googletagmanager.com/gtag/js?id=${tagId}`)
    if (!isUnset(cfg.gtmId)) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
      inject(`https://www.googletagmanager.com/gtm.js?id=${cfg.gtmId}`)
    }
    /* META PIXEL (optional) — set tracking.metaPixelId in product.json and uncomment.
    if (!isUnset(cfg.metaPixelId)) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', cfg.metaPixelId); window.fbq('track', 'PageView');
    }
    */
  }
  const events = ['pointerdown', 'keydown', 'touchstart', 'scroll']
  const opts = { once: true, passive: true }
  if (cfg.loadStrategy === 'immediate') load()
  else {
    events.forEach((e) => window.addEventListener(e, load, opts))
    setTimeout(load, cfg.loadTimeoutMs || 4000)
  }
}

function send(name, params) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', name, params)
  // GTM-friendly ecommerce push (clear previous ecommerce object first)
  window.dataLayer.push({ ecommerce: null })
  window.dataLayer.push({ event: name, ecommerce: params })
  // if (window.fbq) window.fbq('track', META_EVENT_NAME[name], {...})
  if (import.meta.env.DEV) console.debug('[track]', name, params)
}

export function trackViewItem() {
  send('view_item', { currency: d.site.currency, value: d.pricing.price, items: [item(null)] })
}

export function trackAddToCart(offer, qty = 1) {
  send('add_to_cart', { currency: d.site.currency, value: offer.price * qty, items: [item(offer, qty)] })
}

export function trackBeginCheckout(offer, qty, value) {
  send('begin_checkout', { currency: d.site.currency, value, items: [item(offer, qty)] })
  // Google Ads conversion on begin_checkout
  if (!isUnset(cfg.googleAdsId) && !isUnset(cfg.googleAdsConversionLabel)) {
    window.gtag?.('event', 'conversion', {
      send_to: `${cfg.googleAdsId}/${cfg.googleAdsConversionLabel}`,
      value,
      currency: d.site.currency,
    })
  }
}
