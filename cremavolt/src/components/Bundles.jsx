import { useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import ProductRender from "./ProductRender";
import Reveal from "./Reveal";

const b = data.bundle;

export default function Bundles() {
  const { add } = useCart();
  const initial = (data.offers.find((o) => o.recommended) || data.offers[0]).id;
  const [selected, setSelected] = useState(initial);
  const [withAddOn, setWithAddOn] = useState(false);
  const offer = data.offers.find((o) => o.id === selected);
  const total = offer.price + (withAddOn && data.addOn.enabled ? data.addOn.price : 0);

  const onAdd = () => {
    add(offer.id, 1);
    if (withAddOn && data.addOn.enabled) add(data.addOn.id, 1);
  };

  return (
    <section id="shop" aria-labelledby="shop-title" className="section bg-base2">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[28px] border border-white/10 bg-base">
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 50% 55%, rgba(201,138,91,0.28), transparent 70%)" }} />
            <div className="absolute inset-[8%] flex items-center justify-center gap-0">
              <ProductRender className="h-full w-full" steam={false} title="CremaVolt Portable Espresso with a glass of espresso" />
              {offer.qty > 1 && (
                <ProductRender className="absolute h-[82%] w-[82%] -translate-x-[34%] translate-y-[6%] opacity-90" steam={false} glass={false} />
              )}
            </div>
            <span className="glass absolute left-4 top-4 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase text-fg2" style={{ letterSpacing: "0.12em" }}>
              {offer.qty} × unit
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal as="p" className="eyebrow mb-4">{b.eyebrow}</Reveal>
          <Reveal as="h2" i={1} id="shop-title" className="h2 text-fg">{b.heading}</Reveal>
          <Reveal as="p" i={2} className="mt-3 text-fg2">{data.brand.productName}</Reveal>

          <Reveal i={2} className="mt-8">
            <fieldset>
              <legend className="sr-only">Choose a bundle</legend>
              <div className="grid gap-3">
                {data.offers.map((o) => {
                  const on = o.id === selected;
                  return (
                    <label
                      key={o.id}
                      className={`relative flex cursor-pointer items-center gap-4 rounded-card border p-5 transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-crema md:p-6 ${on ? "border-copper/70 bg-copper/[0.08]" : "border-white/10 bg-white/[0.02] hover:border-white/20"}`}
                    >
                      <input type="radio" name="offer" value={o.id} checked={on} onChange={() => setSelected(o.id)} className="sr-only" />
                      <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${on ? "border-copper" : "border-white/30"}`}>
                        <span className={`h-2.5 w-2.5 rounded-full bg-copper transition-transform ${on ? "scale-100" : "scale-0"}`} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-fg">{o.title}</span>
                        <span className="block text-[13.5px] text-fg2">{o.subtitle}</span>
                        {o.recommended && (
                          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-volt/30 px-2 py-0.5 font-mono text-[9.5px] uppercase text-volt" style={{ letterSpacing: "0.1em" }}>
                            <span className="h-1 w-1 rounded-full bg-volt" /> Recommended
                          </span>
                        )}
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-xl font-medium text-fg">{money(o.price)}</span>
                        {o.qty > 1 && <span className="block font-mono text-[10.5px] text-fg2">{money(o.price / o.qty)} each</span>}
                        {o.priceIsPlaceholder && <span className="confirm-tag !ml-0 mt-1">price tbd</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {data.addOn.enabled && (
              <label className="mt-3 flex cursor-pointer items-center gap-4 rounded-card border border-dashed border-white/15 p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-crema">
                <input type="checkbox" checked={withAddOn} onChange={(e) => setWithAddOn(e.target.checked)} className="h-4 w-4 accent-[#C98A5B]" />
                <span className="flex-1">
                  <span className="block text-[15px] text-fg">{data.addOn.title}</span>
                  <span className="block text-[13px] text-fg2">{data.addOn.subtitle}</span>
                </span>
                <span className="font-medium text-fg">+{money(data.addOn.price)}</span>
              </label>
            )}

            <button type="button" onClick={onAdd} className="btn btn-primary mt-6 w-full">
              {b.cta} — {money(total)}
              <span className="charge-dot" aria-hidden="true" />
            </button>

            <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
              {b.perks.map((p) => (
                <li key={p} className="flex items-center gap-1.5 text-[13px] text-fg2">
                  <Icon name="check" size={14} strokeWidth={2} className="text-copper" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
