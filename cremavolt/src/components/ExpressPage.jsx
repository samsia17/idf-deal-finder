import { useEffect, useRef, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import PaymentIcons from "./PaymentIcons";
import { Mark } from "./Wordmark";
import { Gallery, OfferPicker } from "./Hero";

const x = data.express;
const specs = data.specs.rows;

/**
 * /go — checkout-first page for video-ad traffic. One screen to decide, one tap to pay:
 * visual → price → pack → "Buy now" (straight to Shopify checkout) → every key fact in
 * one compact list → short FAQ. No navigation to wander off into.
 */
export default function ExpressPage({ footerRef }) {
  const { add, buyNow, open } = useCart();
  const [selected, setSelected] = useState(x.defaultOffer || data.offers[0].id);
  const offer = data.offers.find((o) => o.id === selected);
  const ctaRef = useRef(null);
  const [ctaVisible, setCtaVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);

  // Sticky "Buy now" bar appears once the main button scrolls away.
  useEffect(() => {
    const ios = [];
    if (ctaRef.current) {
      const io = new IntersectionObserver(([e]) => setCtaVisible(e.isIntersecting));
      io.observe(ctaRef.current);
      ios.push(io);
    }
    if (footerRef?.current) {
      const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
      io.observe(footerRef.current);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, [footerRef]);
  const barHidden = ctaVisible || footerVisible || open;

  const value = (row) => (row.fromSpec ? specs.find((r) => r.label === row.fromSpec)?.value : row.value);

  return (
    <>
      <header className="border-b border-fg/10 bg-base">
        <div className="container-x flex h-14 items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-display text-[17px] font-semibold text-fg" aria-label={`${data.brand.name} home`}>
            <Mark size={20} />
            {data.brand.name}
          </a>
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-fg2">
            <Icon name="lock" size={15} strokeWidth={2} className="text-deal" />
            Secure checkout
          </span>
        </div>
      </header>

      <main id="main" className="bg-base pb-24">
        <section id="top" aria-labelledby="hero-title" className="container-x grid gap-6 pt-4 md:pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-6">
              <Gallery />
            </div>
          </div>

          <div className="lg:col-span-6 lg:max-w-[520px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-copper">{x.eyebrow}</p>
            <h1 id="hero-title" className="mt-1.5 font-display text-[32px] font-semibold leading-[1.05] tracking-tight text-fg md:text-[44px]">
              {x.headline.before}
              <em className="italic text-copper">{x.headline.accent}</em>
              {x.headline.after}
            </h1>
            <p className="mt-2 text-[15.5px] leading-relaxed text-fg2">{x.subhead}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="text-[28px] font-bold tracking-tight text-fg">{money(data.offers[0].price)}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-deal-soft px-2.5 py-1 text-[13px] font-semibold text-deal">
                <Icon name="truck" size={15} strokeWidth={2} />
                {data.pricing.shippingNote}
              </span>
            </div>

            <OfferPicker selected={selected} setSelected={setSelected} name="express-offer" />

            <div ref={ctaRef}>
              <button type="button" className="btn btn-buy mt-4" onClick={() => buyNow(offer.id, 1)}>
                <Icon name="lock" size={19} strokeWidth={2} />
                {x.cta} — {money(offer.price)}
              </button>
            </div>
            <button type="button" onClick={() => add(offer.id, 1)} className="mx-auto mt-2 block py-1.5 text-[14px] font-medium text-fg2 underline decoration-fg/30 underline-offset-4 hover:text-fg">
              {x.secondaryCta}
            </button>

            <PaymentIcons className="mt-3 justify-center" />
            <p className="mx-auto mt-3 max-w-[44ch] text-center text-[12.5px] leading-relaxed text-muted">{x.secureNote}</p>

            {/* Every fact a buyer needs, in one glance */}
            <h2 className="mt-8 text-[17px] font-semibold text-fg">{x.infoHeading}</h2>
            <dl className="mt-3 divide-y divide-fg/10 rounded-2xl border border-fg/10 bg-white">
              {x.info.map((row) => (
                <div key={row.label} className="flex gap-3 px-4 py-3">
                  <dt className="flex w-[108px] shrink-0 items-center gap-2 text-[13.5px] font-semibold text-fg">
                    <Icon name={row.icon} size={16} strokeWidth={1.9} className="text-copper" />
                    {row.label}
                  </dt>
                  <dd className="text-[13.5px] leading-snug text-fg2">{value(row)}</dd>
                </div>
              ))}
            </dl>

            {/* Short FAQ */}
            <div className="mt-6 divide-y divide-fg/10 border-y border-fg/10">
              {data.faq.items.slice(0, x.faqCount || 4).map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[15px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Icon name="plus" size={16} strokeWidth={2} className="shrink-0 text-fg2 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-3.5 text-[14px] leading-relaxed text-fg2">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-fg2">
              More details on the <a href="/" className="font-medium text-copper underline underline-offset-4">full product page</a>.
            </p>
          </div>
        </section>
      </main>

      {/* Sticky buy bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 transition-transform duration-300 ${barHidden ? "translate-y-[110%]" : "translate-y-0"}`}
        aria-hidden={barHidden || undefined}
        inert={barHidden ? "" : undefined}
      >
        <div className="border-t border-fg/10 bg-white/95 backdrop-blur" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className="container-x flex h-[68px] items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold text-fg">{offer.title}</p>
              <p className="truncate text-[13px] text-fg2">
                {money(offer.price)} · <span className="font-semibold text-deal">{data.pricing.shippingNote}</span>
              </p>
            </div>
            <button type="button" onClick={() => buyNow(offer.id, 1)} className="btn btn-primary btn-sm shrink-0 !min-h-[46px]">
              <Icon name="lock" size={16} strokeWidth={2} />
              {x.cta}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
