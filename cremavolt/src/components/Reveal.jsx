import { useEffect, useRef } from "react";
import { observeReveal } from "../lib/hooks";

/** Fade + rise on scroll. `i` staggers siblings by 75ms each. */
export default function Reveal({ as: Tag = "div", i = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => observeReveal(ref.current), []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--i": i, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
