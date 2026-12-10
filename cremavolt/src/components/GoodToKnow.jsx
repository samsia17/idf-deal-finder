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
    <section id="good-to-know" aria-labelledby="gtk-title" className="section bg-base">
      <div className="container-x">
        <SectionHead eyebrow={g.eyebrow} heading={g.heading} sub={g.sub} id="gtk-title" />
        <ul className="mt-8 grid gap-x-8 gap-y-5 md:mt-10 md:grid-cols-2">
          {g.items.map((it, i) => (
            <Reveal as="li" key={it.title} i={i % 4} className="flex gap-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-base3 text-fg2">
                <Icon name={it.icon} size={18} />
              </span>
              <div>
                <h3 className="text-[15.5px] font-semibold leading-snug text-fg"><Text>{it.title}</Text></h3>
                <p className="mt-1 text-[14px] leading-relaxed text-fg2"><Text>{it.body}</Text></p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
