import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import Media from "./Media";
import CountUp from "./CountUp";
import Confirm from "./Confirm";
import SectionHead from "./SectionHead";

const b = data.benefits;

function Card({ item, i, wide }) {
  return (
    <Reveal
      i={i}
      className={`glass group relative flex flex-col justify-between overflow-hidden rounded-card p-5 md:p-7 ${wide ? "lg:col-span-2" : ""}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle, rgba(201,138,91,0.18), transparent 70%)" }} />
      <div className="flex items-start justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-crema md:h-11 md:w-11">
          <Icon name={item.icon} size={20} />
        </span>
        {item.stat && (
          <span className="flex items-baseline gap-1 font-display text-fg">
            <CountUp value={item.stat.value} className="text-[26px] font-medium leading-none md:text-4xl" />
            <span className="mono text-[10px] text-fg2">{item.stat.unit}</span>
          </span>
        )}
      </div>
      <div className="mt-8 md:mt-12">
        <h3 className="text-[17px] font-medium leading-snug text-fg md:text-xl">
          {item.title}
          {item.confirm && <Confirm />}
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-fg2 md:text-[15px]">{item.body}</p>
      </div>
    </Reveal>
  );
}

export default function Benefits() {
  return (
    <section id="features" aria-labelledby="features-title" className="section bg-base2">
      <div className="container-x">
        <SectionHead eyebrow={b.eyebrow} heading={b.heading} sub={b.sub} id="features-title" />
        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(210px,auto))]">
          <Reveal id="watch" className="relative col-span-2 overflow-hidden rounded-card border border-white/10 lg:row-span-2" style={{ scrollMarginTop: 96 }}>
            <Media
              src={b.video.src}
              poster={b.video.poster}
              type="video"
              alt={b.video.alt}
              label={b.video.placeholderLabel}
              ratio="4 / 5"
              className="h-full w-full lg:absolute lg:inset-0 lg:!aspect-auto"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-5 md:p-7">
              <p className="font-display text-xl font-medium text-fg md:text-2xl">{b.video.caption}</p>
              <span className="mono flex items-center gap-2 text-[10px] text-fg2">
                <span className="h-1.5 w-1.5 rounded-full bg-volt shadow-[0_0_8px_#8FD3FF]" />
                Live brew
              </span>
            </div>
          </Reveal>
          {b.items.map((item, i) => (
            <Card key={item.title} item={item} i={(i % 4) + 1} wide={i >= 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
