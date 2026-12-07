import data from "../lib/content";
import Icon from "./Icons";
import PaymentIcons from "./PaymentIcons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const g = data.guarantee;

export default function Guarantee() {
  return (
    <section aria-labelledby="guarantee-title" className="section bg-base3">
      <div className="container-x">
        <SectionHead eyebrow={g.eyebrow} heading={g.heading} id="guarantee-title" />
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {g.cards.map((c, i) => (
            <Reveal key={c.title} i={i + 1} className="glass flex flex-col rounded-card p-7">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-crema">
                <Icon name={c.icon} size={22} />
              </span>
              <h3 className="h3 mt-8 text-fg">{c.title}</h3>
              <p className="mt-2 text-[15px] text-fg2">{c.body}</p>
              {c.payments && <PaymentIcons className="mt-6" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
