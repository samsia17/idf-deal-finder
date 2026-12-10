import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const g = data.goodToKnow;

// Renders "[CONFIRM]"-style markers as small tags so they stand out until replaced.
function Text({ children }) {
  return String(children)
    .split(/(\[[^\]]+\])/)
    .map((part, i) =>
      /^\[.*\]$/.test(part) ? (
        <span key={i} className="confirm-tag">{part.slice(1, -1)}</span>
      ) : (
        part
      )
    );
}

export default function GoodToKnow() {
  if (!g) return null;
  return (
    <section id="good-to-know" aria-labelledby="gtk-title" className="section bg-base2">
      <div className="container-x">
        <SectionHead eyebrow={g.eyebrow} heading={g.heading} sub={g.sub} id="gtk-title" />
        <ul className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4">
          {g.items.map((it, i) => (
            <Reveal as="li" key={it.title} i={i % 4} className="flex gap-4 rounded-card bg-white p-5 shadow-card md:p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-copper/[0.1] text-copper">
                <Icon name={it.icon} size={19} />
              </span>
              <div>
                <h3 className="text-[16px] font-semibold leading-snug text-fg md:text-[17px]"><Text>{it.title}</Text></h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-fg2"><Text>{it.body}</Text></p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
