import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import ProductRender from "./ProductRender";
import Reveal from "./Reveal";

const c = data.finalCta;

export default function FinalCTA() {
  const { add } = useCart();
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-espresso py-14 text-white md:py-20">
      <div className="container-x relative grid items-center gap-8 md:grid-cols-2">
        <Reveal>
          <h2 id="final-title" className="h2 text-white">{c.heading}</h2>
          <p className="mt-3 max-w-[40ch] text-lg text-white/75">{c.sub}</p>
          <button type="button" onClick={() => add("single", 1)} className="btn btn-primary mt-7 w-full sm:w-auto">
            <Icon name="cart" size={18} strokeWidth={2} />
            Add to cart — {money(data.offers[0].price)}
          </button>
          <p className="mt-4 text-[13.5px] text-white/70">{[data.pricing.shippingNote, ...data.bundle.perks].join(" · ")}</p>
        </Reveal>
        <Reveal i={1} className="relative mx-auto h-[280px] w-full max-w-[400px] md:h-[400px]">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square h-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle at 40% 35%, #FB923C, #EA580C 45%, #C2410C 75%, #9A3412)", boxShadow: "0 0 100px rgba(234,88,12,0.35)" }} />
          <ProductRender className="relative h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" title="CremaVolt with a glass of espresso" />
        </Reveal>
      </div>
    </section>
  );
}
