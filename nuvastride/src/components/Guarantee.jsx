import { d } from '../lib/content'
import { Reveal, SectionHead, Txt } from './ui'
import Icon, { PaymentBadges } from './Icons'

export default function Guarantee() {
  const g = d.guarantee
  return (
    <section id="shipping" className="section bg-ink-3" aria-labelledby="guarantee-title">
      <div className="container-x">
        <SectionHead id="guarantee-title" eyebrow={g.eyebrow} title={g.title} />
        <Reveal stagger className="mt-12 grid md:grid-cols-3 gap-4">
          {g.cards.map((c) => (
            <article key={c.title} className="glass p-6 md:p-8 flex flex-col">
              <span className="h-11 w-11 rounded-full border border-line-2 grid place-items-center text-lime">
                <Icon name={c.icon} size={20} />
              </span>
              <h3 className="h3 mt-8">{c.title}</h3>
              <p className="mt-2 text-fg-2">
                <Txt>{c.text}</Txt>
              </p>
              {c.payments && (
                <div className="mt-6">
                  <PaymentBadges items={d.payments} />
                </div>
              )}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
