import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

const DATA = path.resolve(__dirname, "src/data/product.json");

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hasPlaceholder = (s = "") => /\[[^\]]*\]/.test(String(s));
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

/**
 * Injects <title>, meta description, canonical, Open Graph, Twitter and
 * JSON-LD (Product + FAQPage) into index.html from src/data/product.json,
 * so crawlers and ad reviewers see them without running JavaScript.
 */
function seoFromProductJson() {
  return {
    name: "cremavolt-seo",
    transformIndexHtml(html) {
      const d = JSON.parse(fs.readFileSync(DATA, "utf8"));
      const m = d.meta;
      const url = m.siteUrl.replace(/\/$/, "") + "/";
      const og = m.ogImage.startsWith("http") ? m.ogImage : m.siteUrl.replace(/\/$/, "") + m.ogImage;

      const product = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: d.brand.productName,
        brand: { "@type": "Brand", name: d.brand.name },
        image: [og],
        description: m.description,
        sku: d.pricing.sku,
        offers: {
          "@type": "Offer",
          url,
          price: d.pricing.price.toFixed(2),
          priceCurrency: d.pricing.currency,
          availability: `https://schema.org/${d.pricing.availability}`,
          itemCondition: "https://schema.org/NewCondition",
        },
        // No aggregateRating / review: add only once real reviews exist.
      };

      // FAQ answers still containing [PLACEHOLDERS] are left out of the schema.
      const faqItems = d.faq.items.filter((f) => !hasPlaceholder(f.a) && !hasPlaceholder(f.q));
      const faq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };

      const tags = [
        `<title>${esc(m.title)}</title>`,
        `<meta name="description" content="${esc(m.description)}" />`,
        `<link rel="canonical" href="${esc(url)}" />`,
        `<meta name="theme-color" content="${esc(m.themeColor)}" />`,
        `<meta property="og:type" content="product" />`,
        `<meta property="og:site_name" content="${esc(d.brand.name)}" />`,
        `<meta property="og:locale" content="${esc(m.locale)}" />`,
        `<meta property="og:title" content="${esc(m.title)}" />`,
        `<meta property="og:description" content="${esc(m.description)}" />`,
        `<meta property="og:url" content="${esc(url)}" />`,
        `<meta property="og:image" content="${esc(og)}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(m.ogImageAlt)}" />`,
        `<meta property="product:price:amount" content="${d.pricing.price.toFixed(2)}" />`,
        `<meta property="product:price:currency" content="${esc(d.pricing.currency)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        m.twitterHandle ? `<meta name="twitter:site" content="${esc(m.twitterHandle)}" />` : "",
        `<meta name="twitter:title" content="${esc(m.title)}" />`,
        `<meta name="twitter:description" content="${esc(m.description)}" />`,
        `<meta name="twitter:image" content="${esc(og)}" />`,
        jsonLd(product),
        faq.mainEntity.length ? jsonLd(faq) : "",
      ]
        .filter(Boolean)
        .join("\n    ");

      return html.replace("<!--SEO-->", tags);
    },
    handleHotUpdate({ file, server }) {
      if (file === DATA) server.ws.send({ type: "full-reload" });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFromProductJson()],
  server: { allowedHosts: true },
  build: { target: "es2019", cssCodeSplit: false },
});
