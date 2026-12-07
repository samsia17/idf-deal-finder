import { d } from '../lib/content'
import { LazyVideo, Reveal, SectionHead, Txt } from './ui'

export default function HowItWorks() {
  const h = d.howItWorks
  return (
    <section id="how-it-works" className="section bg-ink-2 relative overflow-hidden" aria-labelledby="how-title">
      <div className="container-x grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
        <div>
          <SectionHead id="how-title" eyebrow={h.eyebrow} title={h.title} />
          <ol className="relative mt-12">
            {/* connecting orbit line */}
            <svg aria-hidden="true" className="absolute left-[27px] top-6 bottom-6 h-[calc(100%-48px)] w-6 overflow-visible" preserveAspectRatio="none" viewBox="0 0 24 100">
              <path d="M2 0 C 22 25, 22 75, 2 100" fill="none" stroke="rgba(200,255,61,0.35)" strokeWidth="1" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
            </svg>
            {h.steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i} className="relative flex gap-6 pb-10 last:pb-0">
                <span className="relative z-10 shrink-0 h-14 w-14 rounded-full bg-ink border border-line-2 grid place-items-center font-mono text-sm text-lime tracking-[0.08em]">
                  {s.n}
                </span>
                <div className="pt-2.5">
                  <h3 className="h3">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-fg-2">
                    <Txt>{s.text}</Txt>
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal>
          <LazyVideo media={h.media} className="w-full max-w-[460px] mx-auto" label="Setup sequence" />
        </Reveal>
      </div>
    </section>
  )
}
