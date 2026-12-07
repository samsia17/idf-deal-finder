import data from "../data/product.json";

export default data;

/** True when a string still contains a [PLACEHOLDER]. */
export const hasPlaceholder = (s) => typeof s === "string" && /\[[^\]]*\]/.test(s);

/** True when a tracking/checkout value is unset or still a placeholder. */
export const isUnset = (s) => !s || hasPlaceholder(s) || /X{4,}/.test(s);

const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: data.pricing.currency });
export const money = (n) => fmt.format(n);

export const allOffers = () => {
  const list = [...data.offers];
  if (data.addOn?.enabled) list.push({ ...data.addOn, qty: 1, isAddOn: true });
  return list;
};
export const offerById = (id) => allOffers().find((o) => o.id === id);

/** GA4 ecommerce item for an offer. */
export const gaItem = (offer, quantity = 1) => ({
  item_id: offer.isAddOn ? offer.id : data.pricing.sku,
  item_name: offer.isAddOn ? offer.title : data.brand.productName,
  item_brand: data.brand.name,
  item_variant: offer.id,
  price: offer.price,
  quantity,
});
