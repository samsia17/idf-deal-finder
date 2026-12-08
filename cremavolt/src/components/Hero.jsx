import { useEffect, useRef, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import { usePrefersReducedMotion } from "../lib/hooks";
import Icon from "./Icons";
import ProductRender from "./ProductRender";
import CountUp from "./CountUp";
import Confirm from "./Confirm";

const h = data.hero;

function HeroMedia() {
  const m = h.media;
  const reduced = usePrefersReducedMotion();
  const [showVideo, setShowVideo] = useState(false);

  // Poster paints first (LCP); the video is attached only after the page has loaded.
  useEffect(() => {
    if (!m.video || reduced) return;
    const go = () => ("requestIdleCallback" in window ? requestIdleCallback(() => setShowVideo(true)) : setTimeout(() => setShowVideo(true), 200));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  }, [m.video, reduced]);

  const still = m.poster || m.image;
  if (!still && !m.video) return null;

  return (
    <div className="absolute inset-0 overflow-hidden rounded-[28px]">
      {still && (
        <img
          src={still}
          alt={m.alt}
          width={m.imageWidth}
          height={m.imageHeight}
          fetchpriority="high"
          decoding="sync"
          className="h-full w-full object-cover"
        />
      )}
      {showVideo && (
        <video className="absolute inset-0 h-full w-full object-cover" src={m.video} poster={still || undefined} muted loop playsInline autoPlay preload="none" aria-hidden="true" />
      )}
    </div>
  );
}

function Callout({ c, className = "" }) {
  return (
    <div className={`glass rounded-2xl px-3.5 py-2.5 ${className}`}>
      <div className="flex items-baseline gap-1.5 font-display text-fg">
        <CountUp value={c.value} className="text-xl font-medium md:text-2xl" />
        <span className="mono text-[10px] text-fg2">{c.unit}</span>
      </div>
      <div className="mt-0.5 flex items-center gap-2">
        {c.battery && (
          <span className="flex gap-[2px]" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-1.5 w-2 rounded-[1px] bg-volt" style={{ opacity: i < 3 ? 0.9 : 0.25 }} />
            ))}
          </span>
        )}
        <span className="mono text-[9.5px] text-fg2">{c.label}</span>
        {c.confirm && <Confirm />}
      </div>
    </div>
  );
}

export default function Hero({ variant }) {
  const copy = { ...h, ...(variant || {}) };
  const { add } = useCart();
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const layerRef = useRef(null);
  const hasRealMedia = !!(h.media.image || h.media.poster || h.media.video);

  // Light parallax: pointer tilt on fine pointers + slow scroll drift.
  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    const layer = layerRef.current;
    if (!el || !layer) return;
    let px = 0, py = 0, sy = 0, raf = 0;
    const apply = () => {
      raf = 0;
      layer.style.transform = `translate3d(${px * 10}px, ${py * 8 + sy}px, 0) rotateY(${px * 4}deg) rotateX(${-py * 3}deg)`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      queue();
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      sy = y * 0.08;
      queue();
    };
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) el.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
      style={{ minHeight: "calc(100svh - 96px)" }}
    >
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0" style={{ background: "radial-gradient(70% 55% at 70% 38%, rgba(201,138,91,0.16), transparent 70%), radial-gradient(50% 40% at 15% 90%, rgba(143,211,255,0.05), transparent 70%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)" }} />
        <svg className="absolute inset-0 h-full w-full opacity-[0.35]" aria-hidden="true">
          <defs>
            <pattern id="hero-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="rgba(255,255,255,0.035)" />
            </pattern>
            <radialGradient id="hero-grid-fade" cx="0.65" cy="0.4" r="0.6">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-grid-mask"><rect width="100%" height="100%" fill="url(#hero-grid-fade)" /></mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#hero-grid-mask)" />
        </svg>
      </div>

      <div className="container-x relative grid items-center gap-3 pb-8 pt-2 md:gap-10 md:pb-16 md:pt-10 lg:min-h-[calc(100svh-96px)] lg:grid-cols-12 lg:gap-6 lg:py-16">
        {/* Visual */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto h-[clamp(150px,24svh,420px)] w-full max-w-[560px] lg:h-auto">
            <div className="relative h-full lg:aspect-[4/5] lg:h-auto" style={{ perspective: "1200px" }}>
              {/* copper glow */}
              <div aria-hidden="true" className="glow-pulse absolute left-1/2 top-[52%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(201,138,91,0.45) 0%, rgba(201,138,91,0.12) 45%, transparent 70%)", filter: "blur(30px)" }} />
              <div ref={layerRef} className="relative h-full w-full will-change-transform" style={{ transformStyle: "preserve-3d", transition: "transform 600ms cubic-bezier(0.22,1,0.36,1)" }}>
                {hasRealMedia ? (
                  <HeroMedia />
                ) : (
                  <div className="float h-full w-full">
                    <ProductRender className="h-full w-full" title={h.media.alt} />
                  </div>
                )}
              </div>

              {/* data callouts */}
              <Callout c={h.callouts[0]} className="absolute left-0 top-[8%] hidden sm:block lg:-left-6" />
              <Callout c={h.callouts[1]} className="absolute right-0 top-[30%] hidden sm:block lg:-right-2" />
              <Callout c={h.callouts[2]} className="absolute bottom-[10%] left-[2%] hidden lg:block" />
            </div>
            {!hasRealMedia && (
              <p className="absolute -bottom-1 left-1/2 hidden w-max max-w-full -translate-x-1/2 rounded-full border border-dashed border-crema/30 bg-base/70 px-3 py-1 font-mono text-[9px] uppercase text-crema/80 lg:block" style={{ letterSpacing: "0.1em" }}>
                {h.media.placeholderLabel.replace(/ · \d.*\]$/, "]")}
              </p>
            )}
          </div>
        </div>

        {/* Copy + buy box */}
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-6">
          <p className="eyebrow eyebrow-dot mb-2.5 md:mb-5">{copy.eyebrow}</p>
          <h1 id="hero-title" className="h1 text-fg">
            {copy.headline.before}
            <em className="font-serif font-normal not-italic text-crema" style={{ fontStyle: "italic", letterSpacing: "-0.01em" }}>
              {copy.headline.accent}
            </em>
            {copy.headline.after}
          </h1>
          <p className="mt-3 max-w-[46ch] text-[14.5px] leading-normal text-fg2 md:mt-6 md:text-lg md:leading-relaxed">{copy.subhead}</p>

          <div className="mt-4 flex items-baseline gap-3 md:mt-8">
            <span className="font-display text-[28px] font-medium tracking-tight text-fg md:text-4xl">{money(data.pricing.price)}</span>
            <span className="mono text-[10.5px] text-crema md:text-xs">{data.pricing.shippingNote}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-6">
            <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={() => add("single", 1)}>
              {h.primaryCta}
              <span className="charge-dot" aria-hidden="true" />
            </button>
            <a href={h.secondaryCta.href} className="group hidden items-center gap-2 text-sm font-medium text-fg2 transition-colors hover:text-fg sm:inline-flex">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-white/30">
                <Icon name="play" size={12} strokeWidth={1.8} />
              </span>
              {h.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 md:mt-7" aria-label="Why buy from us">
            {h.trust.map((t) => (
              <li key={t} className="flex items-center gap-1.5 text-[12.5px] text-fg2 md:text-[13px]">
                <Icon name="check" size={14} className="text-copper" strokeWidth={2} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
