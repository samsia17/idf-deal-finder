import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const p = data.problem;

export default function ProblemSolution() {
  return (
    <section aria-labelledby="problem-title" className="section bg-base">
      <div className="container-x">
        <SectionHead eyebrow={p.eyebrow} heading={p.heading} id="problem-title" />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-5 lg:gap-4">
          {p.pains.map((pain, i) => (
            <Reveal as="li" key={pain.title} i={i} className="flex gap-4 rounded-2xl border border-fg/[0.08] bg-base2/60 p-4 sm:block sm:rounded-card sm:p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-fg2 shadow-card">
                <Icon name={pain.icon} size={19} />
              </span>
              <div>
                <h3 className="text-[16px] sm:mt-4 font-semibold leading-snug text-fg">{pain.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-fg2">{pain.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal i={2} className="glass mt-6 grid gap-8 rounded-card p-6 md:mt-8 md:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-dot mb-3">{p.fixEyebrow}</p>
            <h3 className="h3 font-display text-[26px] leading-tight text-fg md:text-[32px]">{p.fixHeading}</h3>
            <p className="mt-4 text-fg2 md:text-[17px]">{p.body}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3 lg:col-span-7 lg:gap-6">
            {p.points.map((pt) => (
              <li key={pt.title}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-copper text-copper-ink">
                  <Icon name={pt.icon} size={20} />
                </span>
                <h4 className="mt-3 text-[16px] font-semibold text-fg">{pt.title}</h4>
                <p className="mt-1 text-[14px] leading-relaxed text-fg2">{pt.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
