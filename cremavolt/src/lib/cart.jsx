import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import data, { gaItem, isUnset, offerById } from "./content";
import { getLandingParams, track } from "./tracking";

const CartContext = createContext(null);
const KEY = "cremavolt.cart.v1";

function readStored() {
  try {
    const lines = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(lines) ? lines.filter((l) => offerById(l.id) && l.qty > 0) : [];
  } catch {
    return [];
  }
}

/**
 * CHECKOUT (Shopify): builds a Shopify cart permalink
 *   https://{shopifyDomain}/cart/{variantId}:{qty},{variantId}:{qty}?gclid=…&utm_source=…
 * from product.json → checkout.shopifyDomain and offers[].shopifyVariantId / addOn.shopifyVariantId.
 * The 2-pack is its own Shopify variant, so a line of "duo" × 1 = one 2-pack.
 * Falls back to checkout.fallbackUrl if a variant ID is missing; returns null while unset.
 */
export function checkoutUrlFor(lines) {
  const c = data.checkout;
  const offers = lines.map((l) => ({ ...l, offer: offerById(l.id) }));
  let url = null;
  if (c.shopifyDomain && offers.length && offers.every((l) => l.offer.shopifyVariantId)) {
    const host = c.shopifyDomain.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    url = `https://${host}/cart/${offers.map((l) => `${l.offer.shopifyVariantId}:${l.qty}`).join(",")}`;
  } else if (!isUnset(c.fallbackUrl)) {
    url = c.fallbackUrl;
  }
  if (!url) return null;

  // Carry the ad click / UTM parameters into the checkout for attribution.
  const params = getLandingParams();
  if (Object.keys(params).length) {
    const u = new URL(url);
    Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
    url = u.toString();
  }
  return url;
}

export function CartProvider({ children }) {
  // Start empty so the prerendered HTML and the first client render match; load storage after.
  const [lines, setLines] = useState([]);
  const [open, setOpen] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    setLines(readStored());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable */
    }
  }, [lines]);

  const add = useCallback((id, qty = 1) => {
    const offer = offerById(id);
    if (!offer) return;
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(l.qty + qty, 10) } : l));
      return [...prev, { id, qty }];
    });
    track("add_to_cart", { value: +(offer.price * qty).toFixed(2), items: [gaItem(offer, qty)] });
    setOpen(true);
  }, []);

  /**
   * BUY NOW: skips the cart and sends this one offer straight to the Shopify checkout
   * (cart permalink). Until checkout is connected it falls back to the cart drawer.
   */
  const buyNow = useCallback((id, qty = 1) => {
    const offer = offerById(id);
    if (!offer) return;
    const url = checkoutUrlFor([{ id, qty }]);
    if (!url) return add(id, qty);
    const items = [gaItem(offer, qty)];
    const value = +(offer.price * qty).toFixed(2);
    track("add_to_cart", { value, items });
    track("begin_checkout", { value, items }, () => {
      window.location.href = url;
    });
  }, [add]);

  const setQty = useCallback((id, qty) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 10) } : l))));
  }, []);

  const remove = useCallback((id) => setLines((prev) => prev.filter((l) => l.id !== id)), []);

  const value = useMemo(() => {
    const subtotal = lines.reduce((s, l) => s + offerById(l.id).price * l.qty, 0);
    const count = lines.reduce((s, l) => s + offerById(l.id).qty * l.qty, 0);
    return { lines, add, buyNow, setQty, remove, open, setOpen, subtotal, count };
  }, [lines, add, buyNow, setQty, remove, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
