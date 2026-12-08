/** Builds the <head> SEO tags and JSON-LD for a route, from product.json. */
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hasPh = (s = "") => /\[[^\]]*\]/.test(String(s));
const ld = (obj, name) =>
  `<script type="application/ld+json" data-schema="${name}">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const num = (x) => typeof x === "number";

export function headTags(d, route = { type: "home", slug: "" }) {
  const m = d.meta;
  const base = m.siteUrl.replace(/\/$/, "");
  const home = base + "/";
  const og = m.ogImage.startsWith("http") ? m.ogImage : base + m.ogImage;
  const isPolicy = route.type === "policy";
  const isVariant = route.type === "variant";

  const title = isPolicy
    ? `${d.policies[route.slug].title} | ${d.brand.name}`
    : isVariant && route.variant.metaTitle
      ? route.variant.metaTitle
      : m.title;
  const description = isVariant ? route.variant.subhead : m.description;
  // Ad landing variants canonicalize to the home page (no duplicate content); policies to themselves.
  const canonical = isPolicy ? `${base}/${route.slug}` : home;
  const pageUrl = route.slug ? `${base}/${route.slug}` : home;

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta name="theme-color" content="${esc(m.themeColor)}" />`,
    `<meta property="og:type" content="${isPolicy ? "website" : "product"}" />`,
    `<meta property="og:site_name" content="${esc(d.brand.name)}" />`,
    `<meta property="og:locale" content="${esc(m.locale)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(pageUrl)}" />`,
    `<meta property="og:image" content="${esc(og)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    m.twitterHandle ? `<meta name="twitter:site" content="${esc(m.twitterHandle)}" />` : "",
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(og)}" />`,
  ];

  // Organization (business identity) — only once the details are real.
  const b = d.business;
  if (!hasPh(b.legalName) && !hasPh(b.email)) {
    tags.push(
      ld(
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: d.brand.name,
          legalName: b.legalName,
          url: home,
          email: b.email,
          ...(b.phone ? { telephone: b.phone } : {}),
          ...(!hasPh(b.address) ? { address: b.address } : {}),
        },
        "organization"
      )
    );
  }

  if (!isPolicy) {
    tags.push(`<meta property="product:price:amount" content="${d.pricing.price.toFixed(2)}" />`);
    tags.push(`<meta property="product:price:currency" content="${esc(d.pricing.currency)}" />`);

    const mc = d.merchant;
    const offer = {
      "@type": "Offer",
      url: home,
      price: d.pricing.price.toFixed(2),
      priceCurrency: d.pricing.currency,
      availability: `https://schema.org/${d.pricing.availability}`,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: d.brand.name },
    };
    const s = mc.shipping;
    if ([...s.handlingDays, ...s.transitDays].every(num)) {
      offer.shippingDetails = {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: s.rate, currency: d.pricing.currency },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: s.country },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: s.handlingDays[0], maxValue: s.handlingDays[1], unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: s.transitDays[0], maxValue: s.transitDays[1], unitCode: "DAY" },
        },
      };
    }
    const r = mc.returns;
    if (num(r.days)) {
      offer.hasMerchantReturnPolicy = {
        "@type": "MerchantReturnPolicy",
        applicableCountry: s.country,
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: r.days,
        returnMethod: `https://schema.org/${r.method}`,
        returnFees: `https://schema.org/${r.fees}`,
      };
    }
    tags.push(
      ld(
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: d.brand.productName,
          brand: { "@type": "Brand", name: d.brand.name },
          image: [og],
          description: m.description,
          sku: d.pricing.sku,
          ...(mc.mpn ? { mpn: mc.mpn } : {}),
          ...(mc.gtin ? { gtin: mc.gtin } : {}),
          offers: offer,
          // No aggregateRating / review: add only once real reviews exist.
        },
        "product"
      )
    );

    // FAQ answers still containing [PLACEHOLDERS] are left out of the schema.
    const faq = d.faq.items.filter((f) => !hasPh(f.a) && !hasPh(f.q));
    if (faq.length) {
      tags.push(
        ld(
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          "faq"
        )
      );
    }
  }

  return tags.filter(Boolean).join("\n    ");
}
