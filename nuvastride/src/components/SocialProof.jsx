import { d } from '../lib/content'
import { LazyVideo, Reveal, SectionHead, Txt } from './ui'

/** Hidden by default (flags.showSocialProof = false). Never ship invented reviews or ratings. */
export default function SocialProof() {
  if (!d.flags.showSocialProof) return null
  const s = d.socialProof
  return (
    <section className="section" aria-labelledby="proof-title">
      <div className="container-x">
        <SectionHead id="proof-title" eyebrow={s.eyebrow} title={s.title} />
        <p className="mt-4 text-fg-2">
          <Txt>{s.rating}</Txt>
        </p>
        <Reveal stagger className="mt-10 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {s.testimonials.map((q, i) => (
            <figure key={i} className="glass p-6 min-w-[82%] sm:min-w-0 snap-start flex flex-col">
              <blockquote className="text-lg leading-relaxed">
                <Txt>{q.quote}</Txt>
              </blockquote>
              <figcaption className="mt-auto pt-6 mono-label text-fg-2">
                <Txt>{q.name}</Txt> · <Txt>{q.city}</Txt>
              </figcaption>
            </figure>
          ))}
        </Reveal>
        <div className="mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-3 gap-4 overflow-x-auto snap-x no-scrollbar">
          {s.videos.map((v, i) => (
            <LazyVideo key={i} media={v} className="min-w-[60%] sm:min-w-0 snap-start" label={`Customer video ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
