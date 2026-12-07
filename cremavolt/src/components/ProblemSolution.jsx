import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

const p = data.problem;

export default function ProblemSolution() {
  return (
    <section aria-labelledby="problem-title" className="section bg-base">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal as="p" className="eyebrow mb-4">{p.eyebrow}</Reveal>
          <Reveal as="h2" i={1} id="problem-title" className="h2 text-fg">{p.heading}</Reveal>
          <Reveal as="p" i={2} className="lead mt-6">{p.body}</Reveal>
        </div>
        <ul className="divide-y divide-white/[0.08] border-y hairline lg:col-span-6 lg:self-end">
          {p.points.map((pt, i) => (
            <Reveal as="li" key={pt.title} i={i + 1} className="flex gap-5 py-6 md:py-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 text-crema">
                <Icon name={pt.icon} size={22} />
              </span>
              <div>
                <h3 className="h3 text-fg">{pt.title}</h3>
                <p className="mt-1.5 text-fg2">{pt.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
