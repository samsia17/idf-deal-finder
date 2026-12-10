import { useEffect, useRef, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import { usePrefersReducedMotion } from "../lib/hooks";
import Icon from "./Icons";
import ProductRender from "./ProductRender";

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

function Chip({ c, className = "" }) {
  return (
    <div className={`glass flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-copper/[0.1] text-copper">
        <Icon name={c.icon} size={17} />
      </span>
      <span className="text-[14px] font-medium text-fg">{c.label}</span>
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
        <div className="absolute inset-0" style={{ background: "radial-gradient(70% 55% at 70% 38%, rgba(233,201,168,0.55), transparent 70%)", WebkitMaskImage: "linear-gradient(to bottom, #000 65%, transparent)", maskImage: "linear-gradient(to bottom, #000 65%, transparent)" }} />
      </div>

      <div className="container-x relative grid items-center gap-3 pb-8 pt-2 md:gap-10 md:pb-16 md:pt-10 lg:min-h-[calc(100svh-96px)] lg:grid-cols-12 lg:gap-6 lg:py-16">
        {/* Visual */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto h-[clamp(150px,24svh,420px)] w-full max-w-[560px] lg:h-auto">
            <div className="relative h-full lg:aspect-[4/5] lg:h-auto" style={{ perspective: "1200px" }}>
              {/* copper glow */}
              <div aria-hidden="true" className="glow-pulse absolute left-1/2 top-[52%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(201,138,91,0.35) 0%, rgba(233,201,168,0.25) 45%, transparent 70%)", filter: "blur(30px)" }} />
              <div ref={layerRef} className="relative h-full w-full will-change-transform" style={{ transformStyle: "preserve-3d", transition: "transform 600ms cubic-bezier(0.22,1,0.36,1)" }}>
                {hasRealMedia ? (
                  <HeroMedia />
                ) : (
                  <div className="float h-full w-full">
                    <ProductRender className="h-full w-full" title={h.media.alt} />
                  </div>
                )}
              </div>

              {/* friendly feature chips */}
              <Chip c={h.chips[0]} className="absolute left-0 top-[8%] hidden sm:flex lg:-left-6" />
              <Chip c={h.chips[1]} className="absolute right-0 top-[34%] hidden sm:flex lg:-right-4" />
              <Chip c={h.chips[2]} className="absolute bottom-[12%] left-[2%] hidden lg:flex" />
            </div>
            {!hasRealMedia && (
              <p className="absolute -bottom-1 left-1/2 hidden w-max max-w-full -translate-x-1/2 rounded-full border border-dashed border-copper/40 bg-white/80 px-3 py-1 text-[12px] text-copper lg:block">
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
            <span className="text-[14px] font-medium text-copper">{data.pricing.shippingNote}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-6">
            <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={() => add("single", 1)}>
              {h.primaryCta}
              <span className="charge-dot" aria-hidden="true" />
            </button>
            <a href={h.secondaryCta.href} className="group hidden items-center gap-2 text-sm font-medium text-fg2 transition-colors hover:text-fg sm:inline-flex">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-fg/15 transition-colors group-hover:border-fg/30">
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
