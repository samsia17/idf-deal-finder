import data from "../lib/content";
import Media from "./Media";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const u = data.useCases;

export default function UseCases() {
  return (
    <section aria-labelledby="where-title" className="section bg-base">
      <div className="container-x">
        <SectionHead eyebrow={u.eyebrow} heading={u.heading} id="where-title" />
      </div>
      <div className="mx-auto mt-12 max-w-content md:mt-16 lg:px-10">
        <ul className="snap-row px-6 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0">
          {u.items.map((it, i) => (
            <Reveal as="li" i={i} key={it.title} className="w-[76%] shrink-0 sm:w-[44%] lg:w-auto">
              <Media src={it.media.src} poster={it.media.poster} type={it.media.type} alt={it.media.alt} label={it.media.placeholderLabel} ratio="4 / 5" />
              <p className="mono mt-4 text-[10.5px] text-crema">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-lg font-medium text-fg">{it.title}</h3>
              <p className="mt-1 text-[14.5px] text-fg2">{it.caption}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
