import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const c = data.compatibility;

export default function Compatibility() {
  return (
    <section aria-labelledby="compat-title" className="section bg-base3">
      <div className="container-x">
        <SectionHead eyebrow={c.eyebrow} heading={c.heading} id="compat-title" />
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <Reveal key={card.title} i={i + 1} className="glass relative overflow-hidden rounded-card p-7 md:p-10">
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(201,138,91,0.14), transparent 70%)" }} />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/10 text-crema">
                <Icon name={card.icon} size={28} strokeWidth={1.3} />
              </span>
              <h3 className="relative mt-10 font-display text-2xl font-medium text-fg md:text-[28px]">{card.title}</h3>
              <p className="relative mt-3 max-w-[44ch] text-fg2">{card.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="mt-8 max-w-[80ch] text-[12.5px] leading-relaxed text-muted">{c.smallPrint}</Reveal>
      </div>
    </section>
  );
}
