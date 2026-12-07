import { d } from '../lib/content'
import { Reveal, Txt } from './ui'
import Icon from './Icons'

export default function ProblemSolution() {
  const p = d.problem
  return (
    <section className="section bg-ink-2 relative" aria-labelledby="problem-title">
      <div className="container-x grid md:grid-cols-2 gap-12 md:gap-20 items-start">
        <Reveal stagger>
          <p className="eyebrow mb-5">{p.eyebrow}</p>
          <h2 id="problem-title" className="h2">
            {p.title}
          </h2>
          <p className="lead mt-6">
            <Txt>{p.body}</Txt>
          </p>
        </Reveal>
        <Reveal as="ul" stagger delay={2} className="divide-y divide-white/[0.08] border-y hairline">
          {p.points.map((pt) => (
            <li key={pt.title} className="flex gap-5 py-7">
              <span className="shrink-0 h-11 w-11 rounded-full border border-line-2 grid place-items-center text-lime">
                <Icon name={pt.icon} size={20} />
              </span>
              <div>
                <h3 className="h3">
                  <Txt>{pt.title}</Txt>
                </h3>
                <p className="mt-2 text-fg-2">
                  <Txt>{pt.text}</Txt>
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
