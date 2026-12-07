/**
 * TRACKING — Google tag (gtag.js) for Google Ads + GA4, optional GTM, optional Meta pixel.
 * IDs live in src/data/product.json → tracking. Any ID still shaped like a placeholder
 * ("[...]" or "XXXX") is ignored, so nothing loads until you paste real IDs.
 *
 * Events sent: view_item (page load), add_to_cart, begin_checkout.
 * Google Ads conversion fires on begin_checkout (send_to: AW-ID/CONVERSION_LABEL).
 *
 * Scripts are injected async AFTER the first user interaction (scroll / pointer / key / touch)
 * or after tracking.fallbackDelayMs, whichever comes first — they never compete with LCP.
 * Events fired before that are queued in window.dataLayer and flushed when gtag.js loads.
 */
import data, { isUnset } from "./content";

const t = data.tracking;
const ADS = isUnset(t.googleAdsId) ? null : t.googleAdsId;
const LABEL = isUnset(t.conversionLabel) ? null : t.conversionLabel;
const GA4 = isUnset(t.ga4Id) ? null : t.ga4Id;
const GTM = isUnset(t.gtmId) ? null : t.gtmId;
const META = isUnset(t.metaPixelId) ? null : t.metaPixelId;

window.dataLayer = window.dataLayer || [];
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}
if (!window.gtag) window.gtag = gtag;

let started = false;

function inject(src) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function load() {
  if (started) return;
  started = true;

  const tagId = GA4 || ADS;
  if (tagId) inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`);

  if (GTM) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM)}`);
  }

  /* META PIXEL (optional) — uncomment to enable once tracking.metaPixelId is set.
  if (META) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META);
    window.fbq('track', 'PageView');
  }
  */
}

export function initTracking() {
  /* CONSENT: Google Consent Mode v2 defaults. If you need opt-in consent (EU/UK visitors,
     or your CMP requires it), uncomment and let your CMP call gtag('consent','update',{...}).
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500,
  });
  */
  gtag("js", new Date());
  if (GA4) gtag("config", GA4, { send_page_view: true });
  if (ADS) gtag("config", ADS);

  if (!GA4 && !ADS && !GTM && !META) return; // nothing configured yet

  if (t.loadStrategy === "load") {
    load();
    return;
  }
  const events = ["pointerdown", "keydown", "touchstart", "scroll"];
  const once = () => {
    events.forEach((e) => window.removeEventListener(e, once, { passive: true }));
    load();
  };
  events.forEach((e) => window.addEventListener(e, once, { passive: true }));
  window.setTimeout(once, t.fallbackDelayMs || 3500);
}

/** Send an ecommerce event to gtag (GA4/Ads) and to GTM's dataLayer. */
export function track(event, params = {}) {
  const payload = { currency: data.pricing.currency, ...params };
  if (GA4 || ADS) gtag("event", event, payload);
  if (GTM) {
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({ event, ecommerce: payload });
  }
  if (META && window.fbq) {
    const map = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout" };
    if (map[event]) window.fbq("track", map[event], { value: payload.value, currency: payload.currency });
  }
  if (event === "begin_checkout" && ADS && LABEL) {
    gtag("event", "conversion", { send_to: `${ADS}/${LABEL}`, value: payload.value, currency: payload.currency });
  }
  if (import.meta.env.DEV) console.info("[track]", event, payload);
}
