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
  const { lines, open, setOpen, setQty, remove, subtotal, add } = useCart();
  const duo = data.offers.find((o) => o.qty > 1);
  const save = duo ? +(data.offers[0].price * duo.qty - duo.price).toFixed(2) : 0;
  const canUpsell = duo && save > 0 && !lines.some((l) => l.id === duo.id) && lines.some((l) => l.id === "single" && l.qty === 1);
  const upgrade = () => {
    remove("single");
    add(duo.id, 1);
  };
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

  // CHECKOUT (Shopify cart permalink): URL built by checkoutUrlFor() in src/lib/cart.jsx
  // from product.json → checkout.shopifyDomain + offers[].shopifyVariantId.
  const checkout = () => {
    const items = lines.map((l) => gaItem(offerById(l.id), l.qty));
    const url = checkoutUrlFor(lines);
    // Navigate only once the begin_checkout hit has been sent (max 800 ms wait).
    track("begin_checkout", { value: +subtotal.toFixed(2), items }, () => {
      if (url) window.location.href = url;
    });
    if (!url) setNotice("Checkout isn't connected yet — set checkout.shopifyDomain and each offer's shopifyVariantId in src/data/product.json.");
  };

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open || undefined} inert={open ? undefined : ""}>
      <div
        className={`absolute inset-0 bg-fg/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`glass absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-y-0 border-r-0 transition-transform duration-500 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ background: "#FBF6EF" }}
      >
        <div className="flex h-16 items-center justify-between border-b hairline px-6">
          <h2 id="cart-title" className="font-display text-lg font-medium text-fg">{c.title}</h2>
          <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full text-fg2 hover:bg-fg/[0.06] hover:text-fg" aria-label="Close cart">
            <Icon name="close" size={18} />
          </button>
        </div>

        {lines.length > 0 && (
          <p className="flex items-center gap-2 bg-deal-soft px-6 py-2.5 text-[13.5px] font-semibold text-deal">
            <Icon name="truck" size={16} strokeWidth={2} />
            {c.freeShip}
          </p>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-fg2">{c.empty}</p>
              <a href="#top" onClick={() => setOpen(false)} className="btn btn-ghost btn-sm mt-6">Shop CremaVolt</a>
            </div>
          ) : (
            <ul className="divide-y divide-fg/[0.08]">
              {lines.map((l) => {
                const o = offerById(l.id);
                return (
                  <li key={l.id} className="flex gap-4 py-5">
                    <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-fg/10 bg-base">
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
                        <div className="flex items-center rounded-full border border-fg/15" role="group" aria-label="Quantity">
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
          {canUpsell && (
            <div className="mt-2 flex items-center gap-3 rounded-2xl border-2 border-dashed border-copper/50 bg-white p-4">
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-bold text-fg">{c.upsell.title.replace("{save}", money(save))}</p>
                <p className="text-[13px] text-fg2">{c.upsell.body}</p>
              </div>
              <button type="button" onClick={upgrade} className="btn btn-primary btn-sm shrink-0">{c.upsell.cta}</button>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t hairline px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-5">
            <dl className="space-y-2 text-[15px]">
              <div className="flex justify-between text-fg2"><dt>Subtotal</dt><dd className="text-fg">{money(subtotal)}</dd></div>
              <div className="flex justify-between text-fg2"><dt>{c.shippingLabel}</dt><dd className="font-semibold text-deal">{c.shippingValue}</dd></div>
            </dl>
            <button type="button" onClick={checkout} className="btn btn-primary mt-5 w-full">
              {c.checkoutLabel} — {money(subtotal)}
              <Icon name="lock" size={17} strokeWidth={2} />
            </button>
            {notice && <p role="status" className="mt-3 rounded-xl border border-dashed border-copper/40 p-3 text-[13px] leading-relaxed text-copper">{notice}</p>}
            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1">
              {c.trust.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-[12.5px] text-fg2">
                  <Icon name="check" size={13} strokeWidth={2.4} className="text-deal" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-center text-[12.5px] text-muted">{c.note}</p>
            <PaymentIcons className="mt-4 justify-center" />
          </div>
        )}
      </aside>
    </div>
  );
}
