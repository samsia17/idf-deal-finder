import { useEffect, useRef, useState } from "react";
import data from "../lib/content";
import { usePrefersReducedMotion } from "../lib/hooks";
import Media from "./Media";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const hw = data.howItWorks;

/** Steps with an espresso "flow" line that fills as you scroll, ending in a crema dot. */
export default function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const listRef = useRef(null);
  const pathRef = useRef(null);
  const headRef = useRef(null);
  const [active, setActive] = useState(reduced ? hw.steps.length - 1 : -1);
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setActive(hw.steps.length - 1);
      setDone(true);
      return;
    }
    const el = listRef.current;
    if (!el) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.7 - r.top) / r.height, 0), 1);
      if (pathRef.current) pathRef.current.style.strokeDashoffset = String(1 - p);
      if (headRef.current) {
        headRef.current.style.transform = `translate3d(-50%, ${p * r.height}px, 0)`;
        headRef.current.style.opacity = p > 0.01 && p < 0.985 ? "1" : "0";
      }
      const n = hw.steps.length;
      setActive(p <= 0.02 ? -1 : Math.min(n - 1, Math.floor(p * n)));
      setDone(p >= 0.985);
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section bg-base">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHead eyebrow={hw.eyebrow} heading={hw.heading} id="how-title" />

          <ol ref={listRef} className="relative mt-12 md:mt-16">
            {/* flow line */}
            <div aria-hidden="true" className="absolute bottom-8 left-[23px] top-6 w-[2px]">
              <div className="absolute inset-0 bg-white/[0.08]" />
              <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 2 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="flow-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#5a3018" />
                    <stop offset="0.7" stopColor="#c98a5b" />
                    <stop offset="1" stopColor="#e8c49a" />
                  </linearGradient>
                </defs>
                <path
                  ref={pathRef}
                  d="M1 0 V100"
                  pathLength="1"
                  stroke="url(#flow-grad)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="1 1"
                  style={{ strokeDashoffset: reduced ? 0 : 1 }}
                />
              </svg>
              {!reduced && (
                <span ref={headRef} className="absolute left-1/2 top-0 h-2.5 w-2.5 rounded-full bg-crema opacity-0 shadow-[0_0_14px_rgba(232,196,154,0.9)]" style={{ transform: "translate3d(-50%,0,0)" }} />
              )}
              <span
                className="absolute -bottom-1 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-crema transition-all duration-500"
                style={{ opacity: done ? 1 : 0, transform: `translateX(-50%) scale(${done ? 1 : 0.4})`, boxShadow: "0 0 0 6px rgba(232,196,154,0.12), 0 0 22px rgba(232,196,154,0.7)" }}
              />
            </div>

            {hw.steps.map((s, i) => {
              const on = i <= active;
              return (
                <li key={s.num} className="relative flex gap-6 pb-12 last:pb-14 md:gap-8">
                  <span
                    className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border font-mono text-[13px] transition-colors duration-500"
                    style={{
                      borderColor: on ? "rgba(201,138,91,0.7)" : "rgba(255,255,255,0.12)",
                      background: on ? "#1A1613" : "#0A0908",
                      color: on ? "#E8C49A" : "#8E857B",
                    }}
                  >
                    {s.num}
                  </span>
                  <div className="pt-2.5">
                    <p className="mono text-[11px] text-muted">Step {s.num}</p>
                    <h3 className="h3 mt-1 text-fg">{s.title}</h3>
                    <p className="mt-2 max-w-[42ch] text-fg2">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal i={1} className="lg:col-span-6 lg:pt-24">
          <div className="lg:sticky lg:top-28">
            <Media src={hw.media.src} poster={hw.media.poster} type={hw.media.type} alt={hw.media.alt} label={hw.media.placeholderLabel} ratio="4 / 5" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
