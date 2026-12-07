import { d } from '../lib/content'
import { CountUp, LazyVideo, Reveal, SectionHead, Txt } from './ui'
import Icon from './Icons'

export default function Benefits() {
  const b = d.benefits
  return (
    <section id="features" className="section relative" aria-labelledby="features-title">
      <div className="container-x">
        <SectionHead id="features-title" eyebrow={b.eyebrow} title={b.title} />
        <Reveal stagger className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Large feature card with video */}
          <article className="glass sm:col-span-2 lg:row-span-2 p-3 md:p-4 flex flex-col">
            <LazyVideo media={b.feature.media} className="w-full" label={b.feature.title} />
            <div className="p-3 md:p-4 pt-5">
              <h3 className="h3">
                {b.feature.title}
              </h3>
              <p className="mt-2 text-fg-2">
                <Txt>{b.feature.text}</Txt>
              </p>
            </div>
          </article>
          {b.cards.map((c, i) => (
            <article key={c.title} className={`glass p-6 ${i >= 4 ? 'lg:col-span-2' : ''} flex flex-col min-h-[200px] group hover:border-white/20 transition-colors`}>
              <div className="flex items-start justify-between">
                <span className="h-10 w-10 rounded-full border border-line-2 grid place-items-center text-lime">
                  <Icon name={c.icon} size={19} />
                </span>
                {c.stat && (
                  <span className="led text-3xl leading-none">
                    <CountUp to={c.stat} />
                  </span>
                )}
              </div>
              <h3 className="mt-auto pt-8 text-lg font-medium font-display tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-1.5 text-[15px] text-fg-2 leading-relaxed">
                <Txt>{c.text}</Txt>
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
