import { useEffect, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import { usePrefersReducedMotion } from "../lib/hooks";
import Icon from "./Icons";
import ProductRender from "./ProductRender";
import Confirm from "./Confirm";
import PaymentIcons from "./PaymentIcons";
import { Placeholder } from "./Media";

const h = data.hero;
const b = data.bundle;
const single = data.offers[0];

/** Savings of a multi-pack versus buying singles, from product.json prices. */
export const saving = (o) => +(single.price * o.qty - o.price).toFixed(2);

/* ---------- Iconic stage: dark espresso backdrop, orange sun, rotating stamp ---------- */
function Bean({ style }) {
  return (
    <svg viewBox="0 0 40 52" className="bean absolute" style={style} aria-hidden="true">
      <ellipse cx="20" cy="26" rx="17" ry="23" fill="#4A2C1E" />
      <ellipse cx="20" cy="26" rx="17" ry="23" fill="url(#bean-sheen)" />
      <path d="M20 4c-7 9 7 15 0 22s7 15 0 22" stroke="#24140D" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Stage({ title }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-espresso">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <radialGradient id="bean-sheen" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      {/* warm light */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(80% 60% at 50% 30%, #3B2419 0%, #1C1210 70%)" }} />
      {/* the sun */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle at 40% 35%, #FB923C 0%, #EA580C 45%, #C2410C 75%, #9A3412 100%)", boxShadow: "0 0 120px 10px rgba(234,88,12,0.35)" }}
      />
      {/* giant word */}
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-0.12em] select-none text-center font-display italic leading-none text-white/[0.07]" style={{ fontSize: "clamp(64px, 19vw, 168px)" }}>
        espresso
      </p>
      {/* beans */}
      <Bean style={{ width: "7%", left: "9%", top: "14%", "--r": "-25deg" }} />
      <Bean style={{ width: "5%", right: "12%", top: "9%", "--r": "30deg", animationDelay: "-3s" }} />
      <Bean style={{ width: "6%", right: "7%", bottom: "26%", "--r": "70deg", animationDelay: "-5s" }} />
      <Bean style={{ width: "4.5%", left: "14%", bottom: "30%", "--r": "10deg", animationDelay: "-1.5s" }} />
      {/* product */}
      <div className="float absolute inset-x-[6%] bottom-[6%] top-[8%]">
        <ProductRender className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" title={title} />
      </div>
      {/* rotating stamp */}
      <div className="absolute right-[5%] top-[5%] aspect-square w-[24%] min-w-[84px] max-w-[132px]" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="stage-spin h-full w-full">
          <defs>
            <path id="stamp-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
          </defs>
          <circle cx="60" cy="60" r="58" fill="#FBF6EF" />
          <text fill="#1C1210" fontSize="9.6" fontWeight="700" letterSpacing="1.1" fontFamily="Inter, sans-serif">
            <textPath href="#stamp-circle">{h.stamp}</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center text-copper">
          <Icon name="heat" size={26} strokeWidth={1.8} />
        </span>
      </div>
    </div>
  );
}

/* ---------- Gallery: stage (or real hero media) + photo slots ---------- */
export function Gallery() {
  const m = h.media;
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const still = m.poster || m.image;

  useEffect(() => {
    if (!m.video || reduced) return;
    const go = () => ("requestIdleCallback" in window ? requestIdleCallback(() => setShowVideo(true)) : setTimeout(() => setShowVideo(true), 200));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  }, [m.video, reduced]);

  const slides = [{ label: "CremaVolt", main: true }, ...h.gallery];
  const s = slides[i];

  return (
    <div>
      <div className="relative mx-auto aspect-[5/4] w-full max-w-[600px] sm:aspect-square lg:aspect-[4/4.4]">
        {s.main ? (
          still || m.video ? (
            <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-espresso">
              {still && <img src={still} alt={m.alt} width={m.imageWidth} height={m.imageHeight} fetchpriority="high" decoding="sync" className="h-full w-full object-cover" />}
              {showVideo && <video className="absolute inset-0 h-full w-full object-cover" src={m.video} poster={still || undefined} muted loop playsInline autoPlay preload="none" aria-hidden="true" />}
            </div>
          ) : (
            <Stage title={m.alt} />
          )
        ) : s.src ? (
          <img src={s.src} alt={s.alt} className="absolute inset-0 h-full w-full rounded-[28px] object-cover" />
        ) : (
          <Placeholder label={s.placeholderLabel} className="absolute inset-0 !rounded-[28px]" />
        )}
      </div>
      <div className="mx-auto mt-3 flex max-w-[600px] gap-2" role="group" aria-label="Product images">
        {slides.map((sl, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show image ${k + 1}: ${sl.label}`}
            aria-pressed={i === k}
            className={`relative h-14 w-14 overflow-hidden rounded-xl border-2 transition-colors md:h-16 md:w-16 ${i === k ? "border-copper" : "border-transparent hover:border-fg/20"}`}
          >
            {sl.main ? (
              <span className="absolute inset-0 grid place-items-center bg-espresso">
                <span className="absolute h-[70%] w-[70%] rounded-full bg-copper" />
                <ProductRender className="relative h-[115%] w-[115%]" steam={false} glass={false} />
              </span>
            ) : sl.src ? (
              <img src={sl.src} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="grid h-full w-full place-items-center bg-base3 px-1 text-center text-[10px] font-semibold leading-tight text-fg">{sl.label}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Buy box ---------- */
export function OfferPicker({ selected, setSelected, name = "hero-offer" }) {
  return (
    <fieldset className="mt-6">
      <legend className="mb-2.5 text-[14px] font-semibold text-fg">{b.legend}</legend>
      <div className="grid gap-2.5">
        {data.offers.map((o) => {
          const on = o.id === selected;
          const save = saving(o);
          return (
            <label
              key={o.id}
              className={`relative flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 bg-white px-4 py-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper ${on ? "border-copper shadow-card" : "border-fg/10 hover:border-fg/25"}`}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => setSelected(o.id)} className="sr-only" />
              <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-copper" : "border-fg/30"}`}>
                <span className={`h-2.5 w-2.5 rounded-full bg-copper transition-transform ${on ? "scale-100" : "scale-0"}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[16px] font-semibold text-fg">{o.title}</span>
                  {save > 0 && <span className="rounded-full bg-deal px-2 py-0.5 text-[12px] font-bold text-white">{b.saveLabel} {money(save)}</span>}
                </span>
                <span className="block text-[13.5px] text-fg2">{o.subtitle}</span>
              </span>
              <span className="text-right">
                <span className="block text-[18px] font-bold text-fg">{money(o.price)}</span>
                {o.qty > 1 && <span className="block text-[12.5px] text-fg2">{money(o.price / o.qty)} each</span>}
                {o.qty > 1 && <span className="block text-[12.5px] text-muted line-through">{money(single.price * o.qty)}</span>}
                {o.priceIsPlaceholder && <span className="confirm-tag !ml-0">price tbd</span>}
              </span>
              {save > 0 && (
                <span className="absolute -top-2.5 right-4 rounded-full bg-espresso px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">{b.bestValueLabel}</span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Details() {
  const specs = data.specs.rows;
  return (
    <div className="mt-6 divide-y divide-fg/10 border-y border-fg/10">
      {data.details.map((d) => (
        <details key={d.title} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {d.title}
            <Icon name="plus" size={16} strokeWidth={2} className="text-fg2 transition-transform group-open:rotate-45" />
          </summary>
          <div className="pb-4 text-[14.5px] leading-relaxed text-fg2">
            {d.specs ? (
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
                {specs.filter((r) => r.label !== "In the box").map((r) => (
                  <div key={r.label} className="contents">
                    <dt className="text-fg2">{r.label}</dt>
                    <dd className="text-fg">{r.value}{r.confirm && <Confirm />}</dd>
                  </div>
                ))}
              </dl>
            ) : d.fromSpec ? (
              <p>{specs.find((r) => r.label === d.fromSpec)?.value}</p>
            ) : (
              d.body.map((t) => <p key={t} className="mt-1 first:mt-0">{t}</p>)
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function Hero({ variant }) {
  const copy = { ...h, ...(variant || {}) };
  const { add, buyNow } = useCart();
  const initial = (data.offers.find((o) => o.recommended) || data.offers[0]).id;
  const [selected, setSelected] = useState(initial);
  const offer = data.offers.find((o) => o.id === selected);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative bg-base">
      <div className="container-x grid gap-6 pb-12 pt-3 md:pt-8 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-10">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <Gallery />
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-copper">{copy.eyebrow}</p>
          <h1 id="hero-title" className="mt-2 font-display text-[36px] font-semibold leading-[1.05] tracking-tight text-fg md:text-[52px]">
            {copy.headline.before}
            <em className="italic text-copper">{copy.headline.accent}</em>
            {copy.headline.after}
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-fg2 md:text-[17px]">{copy.subhead}</p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-[30px] font-bold tracking-tight text-fg">{money(single.price)}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-deal-soft px-2.5 py-1 text-[13px] font-semibold text-deal">
              <Icon name="truck" size={15} strokeWidth={2} />
              {data.pricing.shippingNote}
            </span>
          </div>

          <ul className="mt-5 grid gap-2">
            {h.bullets.map((t) => (
              <li key={t.text} className="flex items-start gap-2.5 text-[15px] text-fg">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-deal text-white">
                  <Icon name="check" size={12} strokeWidth={3} />
                </span>
                <span>{t.text}{t.confirm && <Confirm />}</span>
              </li>
            ))}
          </ul>

          <OfferPicker selected={selected} setSelected={setSelected} />

          <button type="button" className="btn btn-buy mt-4" onClick={() => buyNow(offer.id, 1)}>
            <Icon name="lock" size={19} strokeWidth={2} />
            {b.buyNow} — {money(offer.price)}
          </button>
          <button type="button" onClick={() => add(offer.id, 1)} className="mx-auto mt-2 block py-1.5 text-[14px] font-medium text-fg2 underline decoration-fg/30 underline-offset-4 hover:text-fg">
            {b.addToCart}
          </button>

          <p className="mt-3 flex items-start justify-center gap-2 text-center text-[13.5px] text-fg2">
            <Icon name="truck" size={16} className="mt-0.5 shrink-0 text-deal" strokeWidth={2} />
            {b.delivery}
          </p>
          <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            {b.perks.map((p) => (
              <li key={p} className="flex items-center gap-1.5 text-[13px] text-fg2">
                <Icon name="check" size={14} strokeWidth={2.4} className="text-deal" />
                {p}
              </li>
            ))}
          </ul>
          <PaymentIcons className="mt-4 justify-center" />

          <p className="mt-5 flex items-center gap-2.5 rounded-2xl bg-base2 px-4 py-3 text-[14px] text-fg2">
            <Icon name="heart" size={18} className="shrink-0 text-copper" strokeWidth={1.8} />
            {b.gift}
          </p>

          <Details />
        </div>
      </div>
    </section>
  );
}
