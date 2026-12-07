import { useEffect, useState } from "react";
import { useInView, usePrefersReducedMotion } from "../lib/hooks";

const nf = new Intl.NumberFormat("en-US");

/** Counts from 0 to `value` once on enter (900ms, ease-out). Static under reduced motion. */
export default function CountUp({ value, duration = 1100, className = "" }) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.4, once: true });
  const [n, setN] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) return setN(value);
    if (!inView) return;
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
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">{nf.format(n)}</span>
      <span className="sr-only">{nf.format(value)}</span>
    </span>
  );
}
