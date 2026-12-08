/**
 * TRACKING — Google tag (gtag.js) for Google Ads + GA4, optional GTM, optional Meta pixel.
 * IDs live in src/data/product.json → tracking. Any ID still shaped like a placeholder
 * ("[...]" or "XXXX") is ignored, so nothing loads until you paste real IDs.
 *
 * Conversion strategy for Google Ads:
 *  - PRIMARY conversion = Purchase, sent by Shopify's "Google & YouTube" app from the checkout
 *    (with Enhanced Conversions). Nothing to code here.
 *  - This site sends GA4 ecommerce events view_item, add_to_cart, begin_checkout, and optional
 *    SECONDARY Ads conversions (tracking.beginCheckoutLabel / addToCartLabel). Keep those as
 *    "Secondary" in Google Ads so bidding optimizes for real purchases.
 *
 * Attribution across the jump to Shopify checkout:
 *  - Run Shopify on a subdomain of the site (e.g. shop.cremavolt.com): the Google click cookie
 *    (_gcl_aw) is written on the root domain and shared with the checkout.
 *  - Ad-click parameters (gclid, gbraid, wbraid, utm_*) are also captured on landing and appended
 *    to the checkout URL (see cart.jsx).
 *
 * Loading: async, never blocks rendering. "idle" (default) = after the page has loaded and the
 * browser is idle, or at the first interaction, whichever comes first. Events fired earlier are
 * queued in window.dataLayer and sent once gtag.js arrives.
 */
import data, { isUnset } from "./content";

const isBrowser = typeof window !== "undefined";
const t = data.tracking;
const ADS = isUnset(t.googleAdsId) ? null : t.googleAdsId;
const BEGIN_LABEL = isUnset(t.beginCheckoutLabel) ? null : t.beginCheckoutLabel;
const ATC_LABEL = isUnset(t.addToCartLabel) ? null : t.addToCartLabel;
const GA4 = isUnset(t.ga4Id) ? null : t.ga4Id;
const GTM = isUnset(t.gtmId) ? null : t.gtmId;
const META = isUnset(t.metaPixelId) ? null : t.metaPixelId;
const ANY = !!(GA4 || ADS || GTM || META);

const LP_KEY = "cremavolt.lp";

function gtag() {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}
if (isBrowser) {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = gtag;
}

/* Landing-page parameters ------------------------------------------------ */
function captureLandingParams() {
  try {
    const q = new URLSearchParams(window.location.search);
    const keep = {};
    (data.checkout.passThroughParams || []).forEach((k) => {
      if (q.get(k)) keep[k] = q.get(k);
    });
    if (Object.keys(keep).length) sessionStorage.setItem(LP_KEY, JSON.stringify(keep));
  } catch {
    /* storage unavailable */
  }
}
if (isBrowser) captureLandingParams();

/** Ad-click/UTM params from the landing URL of this session (for the checkout URL). */
export function getLandingParams() {
  if (!isBrowser) return {};
  try {
    return JSON.parse(sessionStorage.getItem(LP_KEY) || "{}");
  } catch {
    return {};
  }
}

/* Script loading --------------------------------------------------------- */
let started = false;
let gtagReady = false;

function inject(src, onload) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  if (onload) s.onload = onload;
  document.head.appendChild(s);
}

function load() {
  if (started) return;
  started = true;

  const tagId = GA4 || ADS;
  if (tagId) inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`, () => (gtagReady = true));

  if (GTM) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM)}`);
  }

  /* META PIXEL (optional) — uncomment to enable once tracking.metaPixelId is set,
     and mention Meta in the Privacy Policy.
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
  if (!isBrowser) return;
  /* CONSENT: Google Consent Mode v2 defaults. US-only traffic doesn't require opt-in, but if you
     serve EEA/UK visitors, uncomment and let your consent banner (CMP) call
     gtag('consent','update',{...}) once the visitor chooses.
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500,
  });
  */
  gtag("js", new Date());

  // Cross-domain fallback: only needed if checkout is NOT on a subdomain of the site.
  const shop = data.checkout.shopifyDomain;
  if (shop) gtag("set", "linker", { domains: [shop.replace(/^https?:\/\//, "").replace(/\/.*$/, "")], accept_incoming: true });

  if (GA4) gtag("config", GA4, { send_page_view: true });
  if (ADS) gtag("config", ADS);

  if (!ANY) return; // nothing configured yet

  if (t.loadStrategy === "load") return load();

  const events = ["pointerdown", "keydown", "touchstart", "scroll"];
  const go = () => {
    events.forEach((e) => window.removeEventListener(e, go));
    load();
  };
  events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));

  if (t.loadStrategy === "interaction") {
    window.setTimeout(go, t.fallbackDelayMs || 3500);
    return;
  }
  // "idle": after window load, when the main thread is free (max 2 s wait).
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 1));
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}

/**
 * Send an ecommerce event to gtag (GA4/Ads), GTM's dataLayer and Meta.
 * `done` (optional) runs once the Google hits are sent, or after 800 ms at most —
 * use it to navigate away (checkout) without losing the event.
 */
export function track(event, params = {}, done) {
  const payload = { currency: data.pricing.currency, ...params };
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    done?.();
  };

  if (!isBrowser) return finish();
  if (!ANY) {
    if (import.meta.env.DEV) console.info("[track]", event, payload);
    return finish();
  }

  load(); // an ecommerce action is an interaction: make sure the tags are coming

  const waitForGoogle = !!(done && (GA4 || ADS) && gtagReady);
  if (GA4 || ADS) {
    gtag("event", event, { ...payload, transport_type: "beacon", ...(waitForGoogle ? { event_callback: finish } : {}) });
  }
  if (GTM) {
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({ event, ecommerce: payload });
  }
  if (META && window.fbq) {
    const map = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout" };
    if (map[event]) window.fbq("track", map[event], { value: payload.value, currency: payload.currency });
  }
  if (ADS) {
    const label = event === "begin_checkout" ? BEGIN_LABEL : event === "add_to_cart" ? ATC_LABEL : null;
    if (label) gtag("event", "conversion", { send_to: `${ADS}/${label}`, value: payload.value, currency: payload.currency, transport_type: "beacon" });
  }
  if (import.meta.env.DEV) console.info("[track]", event, payload);

  if (done) setTimeout(finish, waitForGoogle ? 800 : 300);
}
