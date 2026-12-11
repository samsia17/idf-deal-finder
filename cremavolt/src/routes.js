import data from "./data/product.json";

/** Every prerendered page: home, /go (express page for video ads), ad landing variants (/desk, /car…) and policy pages. */
export const variantSlugs = Object.keys(data.landingVariants).filter((k) => !k.startsWith("_"));
export const policySlugs = Object.keys(data.policies);
export const routes = ["/", "/go", ...variantSlugs.map((s) => `/${s}`), ...policySlugs.map((s) => `/${s}`)];

export function resolveRoute(path = "/") {
  const slug = path.replace(/^\/|\/$/g, "").replace(/\/index\.html$/, "");
  if (data.policies[slug]) return { type: "policy", slug };
  if (slug === "go") return { type: "variant", slug, variant: data.express, express: true };
  if (variantSlugs.includes(slug)) return { type: "variant", slug, variant: data.landingVariants[slug] };
  return { type: "home", slug: "" };
}
