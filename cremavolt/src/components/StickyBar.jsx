import { useEffect, useState } from "react";
import data, { money } from "../lib/content";
import { useCart } from "../lib/cart";
import ProductRender from "./ProductRender";

/**
 * Mobile: always visible. Desktop: appears once the hero is out of view.
 * Hides whenever the footer is on screen (never covers it) or the cart is open.
 */
export default function StickyBar({ footerRef }) {
  const { add, open } = useCart();
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const ios = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-40% 0px 0px 0px" });
      io.observe(hero);
      ios.push(io);
    }
    if (footerRef?.current) {
      const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
      io.observe(footerRef.current);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, [footerRef]);

  const hidden = footerVisible || open;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 transition-transform duration-500 ease-out ${hidden ? "translate-y-[110%]" : pastHero ? "translate-y-0" : "translate-y-0 md:translate-y-[110%]"}`}
      aria-hidden={hidden || undefined}
      inert={hidden ? "" : undefined}
    >
      <div className="glass border-x-0 border-b-0" style={{ background: "rgba(255,255,255,0.94)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="container-x flex h-[68px] items-center gap-3 md:h-[76px]">
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-fg/10 bg-base md:h-12 md:w-12">
            <ProductRender className="h-[120%] w-[120%]" steam={false} glass={false} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-medium text-fg md:text-[15px]">{data.stickyBar.label}</p>
            <p className="truncate whitespace-nowrap font-mono text-[13px] text-fg2 md:text-[13px]">
              {money(data.pricing.price)} <span className="text-muted">·</span> <span className="text-copper">{data.pricing.shippingNote}</span>
            </p>
          </div>
          <button type="button" onClick={() => add("single", 1)} className="btn btn-primary btn-sm shrink-0 !min-h-[44px] md:!min-h-[48px] md:!px-7">
            {data.stickyBar.cta}
            <span className="charge-dot" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
