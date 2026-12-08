import { useEffect, useState } from "react";
import { useIsoLayoutEffect, useInView, usePrefersReducedMotion } from "../lib/hooks";

const nf = new Intl.NumberFormat("en-US");

/** Counts from 0 to `value` once on enter (900ms, ease-out). Static under reduced motion. */
export default function CountUp({ value, duration = 1100, className = "" }) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.4, once: true });
  // Prerendered HTML shows the final value (crawlers, no-JS); the browser resets to 0
  // before first paint and counts up when the number scrolls into view.
  const [n, setN] = useState(value);
  const [armed, setArmed] = useState(false);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    setArmed(true);
  }, []);

  useEffect(() => {
    if (reduced) return setN(value);
    if (!inView || !armed) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, armed, value, duration, reduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">{nf.format(n)}</span>
      <span className="sr-only">{nf.format(value)}</span>
    </span>
  );
}
