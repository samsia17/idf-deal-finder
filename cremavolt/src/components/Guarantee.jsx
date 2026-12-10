import data from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import Reveal from "./Reveal";

const g = data.guarantee;

/** Risk reversal, placed right before the FAQ / final decision. */
export default function Guarantee() {
  const { add } = useCart();
  return (
    <section aria-labelledby="guarantee-title" className="bg-base2 py-12 md:py-16">
      <Reveal className="container-x flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
        <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-4 border-deal bg-white text-deal md:h-28 md:w-28">
          <span className="text-center leading-none">
            <span className="block font-display text-[34px] font-bold md:text-[40px]">30</span>
            <span className="block text-[11px] font-bold uppercase tracking-wider">days</span>
          </span>
        </span>
        <div className="flex-1">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-deal">{g.eyebrow}</p>
          <h2 id="guarantee-title" className="h2 mt-1 text-fg">{g.heading}</h2>
          <p className="mt-2 max-w-[60ch] text-fg2">{g.body}</p>
        </div>
        <button type="button" onClick={() => add("single", 1)} className="btn btn-primary shrink-0">
          <Icon name="cart" size={18} strokeWidth={2} />
          {g.cta}
        </button>
      </Reveal>
    </section>
  );
}
