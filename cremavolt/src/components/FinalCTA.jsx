import data from "../lib/content";
import { useCart } from "../lib/cart";
import Reveal from "./Reveal";
import { Mark } from "./Wordmark";

const c = data.finalCta;

export default function FinalCTA() {
  const { add } = useCart();
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-base py-[96px] md:py-[160px]">
      <div aria-hidden="true" className="glow-pulse absolute left-1/2 top-[60%] h-[620px] w-[900px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(233,201,168,0.75), rgba(233,201,168,0.25) 55%, transparent)", filter: "blur(20px)" }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(154,79,34,0.25), transparent)" }} />
      <div className="container-x relative text-center">
        <Reveal className="mx-auto mb-8 grid h-14 w-14 place-items-center rounded-full border border-fg/10 bg-white shadow-card">
          <Mark size={26} />
        </Reveal>
        <Reveal as="h2" i={1} id="final-title" className="h1 mx-auto max-w-[14ch] text-fg">{c.heading}</Reveal>
        <Reveal as="p" i={2} className="mx-auto mt-5 max-w-[40ch] text-lg text-fg2">{c.sub}</Reveal>
        <Reveal i={3} className="mt-10">
          <button type="button" onClick={() => add("single", 1)} className="btn btn-primary min-w-[260px]">
            {c.cta}
            <span className="charge-dot" aria-hidden="true" />
          </button>
          <p className="mono mt-5 text-[13px] text-fg2">{data.bundle.perks.join(" · ")}</p>
        </Reveal>
      </div>
    </section>
  );
}
