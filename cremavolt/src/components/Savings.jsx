import { useId, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import Reveal from "./Reveal";

const s = data.savings;
const price = data.offers[0].price;

/** "It pays for itself" calculator. Uses only the visitor's own numbers — no invented savings claims. */
export default function Savings() {
  const { add } = useCart();
  const [cups, setCups] = useState(s.cupsDefault);
  const [each, setEach] = useState(s.priceDefault);
  const uid = useId();
  const perCup = Math.max(each - s.homeCostPerShot, 0);
  const perWeek = cups * perCup;
  const weeks = perWeek > 0 ? Math.max(1, Math.ceil(price / perWeek)) : null;
  const perYear = Math.max(perWeek * 52 - price, 0);

  return (
    <section id="savings" aria-labelledby="savings-title" className="section bg-base">
      <div className="container-x">
        <Reveal className="grid overflow-hidden rounded-[28px] bg-white shadow-card lg:grid-cols-2">
          <div className="p-6 md:p-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-copper">{s.eyebrow}</p>
            <h2 id="savings-title" className="h2 mt-2 text-fg">{s.heading}</h2>

            <div className="mt-7 space-y-6">
              <div>
                <label htmlFor={`${uid}-c`} className="flex justify-between text-[15px] font-medium text-fg">
                  {s.cupsLabel} <span className="font-bold text-copper">{cups}</span>
                </label>
                <input id={`${uid}-c`} type="range" min="1" max="14" step="1" value={cups} onChange={(e) => setCups(+e.target.value)} className="mt-2 w-full accent-[#C2410C]" />
              </div>
              <div>
                <label htmlFor={`${uid}-p`} className="flex justify-between text-[15px] font-medium text-fg">
                  {s.priceLabel} <span className="font-bold text-copper">{money(each)}</span>
                </label>
                <input id={`${uid}-p`} type="range" min="2" max="9" step="0.25" value={each} onChange={(e) => setEach(+e.target.value)} className="mt-2 w-full accent-[#C2410C]" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-espresso p-6 text-white md:p-10" aria-live="polite">
            <p className="text-[15px] text-white/75">{s.resultLabel}</p>
            <p className="mt-1 font-display text-[44px] font-semibold leading-none md:text-[60px]">
              {weeks ? `${weeks} week${weeks > 1 ? "s" : ""}` : "—"}
            </p>
            {perYear > 0 && (
              <p className="mt-4 text-[15px] text-white/75">
                {s.yearLabel} <span className="font-bold text-[#86EFAC]">{money(Math.round(perYear))}</span> {s.yearSuffix}
              </p>
            )}
            <button type="button" onClick={() => add("single", 1)} className="btn btn-primary mt-7 self-start">
              <Icon name="cart" size={18} strokeWidth={2} />
              Start saving — {money(price)}
            </button>
            <p className="mt-4 text-[12.5px] leading-relaxed text-white/60">{s.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
