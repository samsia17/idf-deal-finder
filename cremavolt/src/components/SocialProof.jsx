import data from "../lib/content";
import Media from "./Media";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const s = data.socialProof;

/* Hidden until showSocialProof is true in product.json. Never ship invented reviews,
   ratings, review counts or customer numbers — only real, verifiable ones. */
export default function SocialProof() {
  if (!data.showSocialProof) return null;
  return (
    <section aria-labelledby="reviews-title" className="section bg-base">
      <div className="container-x">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} id="reviews-title" />
        <p className="mono mt-4 text-[13px] text-copper">{s.rating}</p>
      </div>
      <div className="mx-auto mt-12 max-w-content lg:px-10">
        <ul className="snap-row px-6 lg:grid lg:grid-cols-3 lg:px-0">
          {s.testimonials.map((t, i) => (
            <Reveal as="li" i={i} key={i} className="glass w-[82%] shrink-0 rounded-card p-7 sm:w-[46%] lg:w-auto">
              <blockquote className="text-lg leading-relaxed text-fg">“{t.quote}”</blockquote>
              <p className="mono mt-6 text-[13px] text-fg2">{t.name} · {t.city}</p>
            </Reveal>
          ))}
        </ul>
        <ul className="snap-row mt-6 px-6 lg:grid lg:grid-cols-3 lg:px-0">
          {s.ugc.map((u, i) => (
            <Reveal as="li" i={i} key={i} className="w-[60%] shrink-0 sm:w-[34%] lg:w-auto">
              <Media src={u.src} poster={u.poster} type="video" alt={u.alt} label={u.placeholderLabel} ratio="9 / 16" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
