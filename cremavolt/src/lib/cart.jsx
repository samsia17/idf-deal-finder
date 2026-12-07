import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import data, { gaItem, isUnset, offerById } from "./content";
import { track } from "./tracking";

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
 * CHECKOUT: connect Shopify Buy Button / Shopify Storefront API checkout URL, or Stripe Payment Link.
 * Resolution order:
 *  1. checkout.shopifyDomain set AND every line has a shopifyVariantId → Shopify cart permalink
 *     https://{domain}/cart/{variantId}:{qty},{variantId}:{qty}
 *  2. A single line whose offer has its own checkoutUrl (e.g. one Stripe Payment Link per offer)
 *  3. checkout.url (generic hosted checkout)
 * Returns null while everything is still a placeholder.
 */
export function checkoutUrlFor(lines) {
  const c = data.checkout;
  const offers = lines.map((l) => ({ ...l, offer: offerById(l.id) }));
  if (c.shopifyDomain && offers.length && offers.every((l) => l.offer.shopifyVariantId)) {
    const path = offers.map((l) => `${l.offer.shopifyVariantId}:${l.qty}`).join(",");
    return `https://${c.shopifyDomain.replace(/^https?:\/\//, "").replace(/\/$/, "")}/cart/${path}`;
  }
  if (offers.length === 1 && !isUnset(offers[0].offer.checkoutUrl)) return offers[0].offer.checkoutUrl;
  return isUnset(c.url) ? null : c.url;
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(readStored);
  const [open, setOpen] = useState(false);

  useEffect(() => {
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

  const setQty = useCallback((id, qty) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 10) } : l))));
  }, []);

  const remove = useCallback((id) => setLines((prev) => prev.filter((l) => l.id !== id)), []);

  const value = useMemo(() => {
    const subtotal = lines.reduce((s, l) => s + offerById(l.id).price * l.qty, 0);
    const count = lines.reduce((s, l) => s + offerById(l.id).qty * l.qty, 0);
    return { lines, add, setQty, remove, open, setOpen, subtotal, count };
  }, [lines, add, setQty, remove, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
