/**
 * Lists everything in src/data/product.json that still blocks a Google Ads launch:
 * [PLACEHOLDER] strings, unset tracking/checkout values, missing Shopify variant IDs,
 * empty Merchant Center shipping/returns data and missing media.
 *
 *   npm run check:launch      → prints the list, exits 1 if anything is left
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DATA_PATH = path.join(root, "src/data/product.json");

const isPh = (s) => typeof s === "string" && (/\[[^\]]*\]/.test(s) || /X{4,}/.test(s));

export function findPlaceholders(d) {
  const out = [];
  const walk = (v, p) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (v && typeof v === "object")
      Object.entries(v).forEach(([k, x]) => !k.startsWith("_") && walk(x, p ? `${p}.${k}` : k));
    else if (isPh(v)) out.push({ path: p, value: v });
  };
  walk(d, "");
  return out;
}

export function launchIssues(d) {
  const issues = findPlaceholders(d).map((x) => `${x.path}: ${x.value}`);
  if (!d.checkout.shopifyDomain) issues.push("checkout.shopifyDomain: empty (Shopify store domain)");
  d.offers.forEach((o, i) => !o.shopifyVariantId && issues.push(`offers[${i}].shopifyVariantId: empty (${o.title})`));
  if (d.addOn.enabled && !d.addOn.shopifyVariantId) issues.push("addOn.shopifyVariantId: empty");
  d.offers.forEach((o, i) => o.priceIsPlaceholder && issues.push(`offers[${i}].priceIsPlaceholder: true (${o.title})`));
  const s = d.merchant.shipping;
  if ([...s.handlingDays, ...s.transitDays].some((x) => typeof x !== "number")) issues.push("merchant.shipping.handlingDays/transitDays: not set (Merchant Center)");
  if (typeof d.merchant.returns.days !== "number") issues.push("merchant.returns.days: not set (Merchant Center)");
  if (d.showConfirmTags) issues.push("showConfirmTags: true (specs not confirmed on the sample yet)");
  const media = [
    ["hero.media.poster|image", d.hero.media.poster || d.hero.media.image],
    ["benefits.video.src", d.benefits.video.src],
    ["howItWorks.media.src", d.howItWorks.media.src],
    ...d.hero.gallery.map((g, i) => [`hero.gallery[${i}].src`, g.src]),
    ...d.useCases.items.map((it, i) => [`useCases.items[${i}].media.src`, it.media.src]),
  ];
  media.forEach(([p, v]) => !v && issues.push(`${p}: no media yet`));
  if (!fs.existsSync(path.join(root, "public", d.meta.ogImage.replace(/^\//, "")))) issues.push(`public${d.meta.ogImage}: OG image file missing (1200×630)`);
  return issues;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const d = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const issues = launchIssues(d);
  if (!issues.length) {
    console.log("✓ Ready: no placeholders left in product.json.");
    process.exit(0);
  }
  console.log(`✗ ${issues.length} item(s) to finish before launching ads:\n`);
  issues.forEach((x) => console.log("  • " + x));
  process.exit(1);
}
