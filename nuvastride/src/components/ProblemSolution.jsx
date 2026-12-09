import { d } from '../lib/content'
import { PlaceholderBox, Picture, Reveal, Txt } from './ui'
import Icon from './Icons'

/** "Why it matters": the case against all-day sitting (sourced facts) + how the product helps. */
export default function ProblemSolution() {
  const p = d.problem
  return (
    <section className="section bg-ink-2 relative" aria-labelledby="problem-title">
      <div className="container-x">
        {/* Intro + lifestyle photo */}
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-center">
          <Reveal stagger>
            <p className="eyebrow mb-5">{p.eyebrow}</p>
            <h2 id="problem-title" className="h2">
              {p.title}
            </h2>
            <p className="lead mt-6">
              <Txt>{p.body}</Txt>
            </p>
          </Reveal>
          <Reveal>
            {p.media.src ? (
              <Picture media={p.media} sizes="(min-width: 768px) 480px, 92vw" className="w-full h-auto rounded-[20px]" />
            ) : (
              <PlaceholderBox label={p.media.placeholder} ratio={p.media.ratio} size={p.media.size} className="w-full max-w-[460px] mx-auto" />
            )}
          </Reveal>
        </div>

        {/* Facts with sources */}
        <Reveal as="ul" stagger className="mt-16 md:mt-24 grid md:grid-cols-3 gap-4">
          {p.facts.map((f) => (
            <li key={f.stat} className="glass p-6 md:p-8 flex flex-col">
              <p className="font-display text-4xl md:text-5xl font-semibold text-lime tracking-[-0.03em]">{f.stat}</p>
              <h3 className="mt-5 text-lg font-medium font-display tracking-[-0.01em] leading-snug">{f.title}</h3>
              <p className="mt-2 text-[15px] text-fg-2 leading-relaxed">
                <Txt>{f.text}</Txt>
              </p>
              <a
                href={f.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 text-xs text-fg-2 underline decoration-white/20 underline-offset-4 hover:text-fg"
              >
                Source: {f.source.label}
              </a>
            </li>
          ))}
        </Reveal>

        {/* How it helps */}
        <div className="mt-20 md:mt-28 grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
          <Reveal>
            <h3 className="h2 !text-[clamp(26px,3.4vw,40px)]">{p.helpsTitle}</h3>
          </Reveal>
          <Reveal as="ul" stagger className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {p.points.map((pt) => (
              <li key={pt.title}>
                <span className="h-11 w-11 rounded-full bg-lime/10 grid place-items-center text-lime">
                  <Icon name={pt.icon} size={20} />
                </span>
                <h4 className="mt-4 text-lg font-medium font-display tracking-[-0.01em]">
                  <Txt>{pt.title}</Txt>
                </h4>
                <p className="mt-2 text-fg-2 text-[15px] leading-relaxed">
                  <Txt>{pt.text}</Txt>
                </p>
              </li>
            ))}
          </Reveal>
        </div>
        <p className="mt-14 text-xs text-fg-2 max-w-[80ch]">{p.disclaimer}</p>
      </div>
    </section>
  )
}
