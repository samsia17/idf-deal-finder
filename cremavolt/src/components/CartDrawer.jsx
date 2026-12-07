import { useEffect, useRef, useState } from "react";
import data, { gaItem, money, offerById } from "../lib/content";
import { checkoutUrlFor, useCart } from "../lib/cart";
import { useScrollLock } from "../lib/hooks";
import { track } from "../lib/tracking";
import Icon from "./Icons";
import PaymentIcons from "./PaymentIcons";
import ProductRender from "./ProductRender";

const c = data.cart;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal } = useCart();
  const panelRef = useRef(null);
  const lastFocus = useRef(null);
  const [notice, setNotice] = useState("");
  useScrollLock(open);

  // Focus management: trap Tab inside, Esc closes, restore focus on close.
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const panel = panelRef.current;
    const t = setTimeout(() => panel?.querySelector(FOCUSABLE)?.focus(), 50);
    const onKey = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !panel) return;
      const els = [...panel.querySelectorAll(FOCUSABLE)];
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
      setNotice("");
    };
  }, [open, setOpen]);

  // CHECKOUT: connect Shopify Buy Button / Shopify Storefront API checkout URL, or Stripe Payment Link.
  // The URL is resolved by checkoutUrlFor() in src/lib/cart.jsx from product.json → checkout / offers[].
  const checkout = () => {
    const items = lines.map((l) => gaItem(offerById(l.id), l.qty));
    track("begin_checkout", { value: +subtotal.toFixed(2), items });
    const url = checkoutUrlFor(lines);
    if (!url) {
      setNotice("Checkout isn't connected yet — set checkout.url (or Shopify / Stripe links) in src/data/product.json.");
      return;
    }
    // Small delay lets the conversion beacon leave before navigation.
    setTimeout(() => (window.location.href = url), 250);
  };

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open || undefined} inert={open ? undefined : ""}>
      <div
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`glass absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-y-0 border-r-0 transition-transform duration-500 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ background: "rgba(18,16,14,0.92)" }}
      >
        <div className="flex h-16 items-center justify-between border-b hairline px-6">
          <h2 id="cart-title" className="font-display text-lg font-medium text-fg">{c.title}</h2>
          <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full text-fg2 hover:bg-white/5 hover:text-fg" aria-label="Close cart">
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-fg2">{c.empty}</p>
              <a href="#shop" onClick={() => setOpen(false)} className="btn btn-ghost btn-sm mt-6">Shop CremaVolt</a>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {lines.map((l) => {
                const o = offerById(l.id);
                return (
                  <li key={l.id} className="flex gap-4 py-5">
                    <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-base">
                      <ProductRender className="h-[110%] w-[110%]" steam={false} glass={!o.isAddOn} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-fg">{o.isAddOn ? o.title : data.brand.productName}</p>
                          <p className="text-[13px] text-fg2">{o.isAddOn ? o.subtitle : `${o.title}${o.qty > 1 ? ` · ${o.subtitle}` : ""}`}</p>
                        </div>
                        <p className="shrink-0 font-medium text-fg">{money(o.price * l.qty)}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-white/15" role="group" aria-label="Quantity">
                          <button type="button" onClick={() => setQty(l.id, l.qty - 1)} className="grid h-9 w-9 place-items-center text-fg2 hover:text-fg" aria-label="Decrease quantity">
                            <Icon name="minus" size={14} />
                          </button>
                          <span className="w-6 text-center font-mono text-sm text-fg" aria-live="polite">{l.qty}</span>
                          <button type="button" onClick={() => setQty(l.id, l.qty + 1)} className="grid h-9 w-9 place-items-center text-fg2 hover:text-fg" aria-label="Increase quantity">
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                        <button type="button" onClick={() => remove(l.id)} className="text-[13px] text-fg2 underline-offset-4 hover:text-fg hover:underline">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t hairline px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-5">
            <dl className="space-y-2 text-[15px]">
              <div className="flex justify-between text-fg2"><dt>Subtotal</dt><dd className="text-fg">{money(subtotal)}</dd></div>
              <div className="flex justify-between text-fg2"><dt>{c.shippingLabel}</dt><dd className="text-crema">{c.shippingValue}</dd></div>
            </dl>
            <button type="button" onClick={checkout} className="btn btn-primary mt-5 w-full">
              {c.checkoutLabel} — {money(subtotal)}
              <span className="charge-dot" aria-hidden="true" />
            </button>
            {notice && <p role="status" className="mt-3 rounded-xl border border-dashed border-crema/40 p-3 font-mono text-[11px] leading-relaxed text-crema">{notice}</p>}
            <p className="mt-3 text-center text-[12.5px] text-muted">{c.note}</p>
            <PaymentIcons className="mt-4 justify-center" />
          </div>
        )}
      </aside>
    </div>
  );
}
