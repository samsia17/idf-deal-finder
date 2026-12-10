import { useId, useState } from "react";
import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

const f = data.faq;

function Item({ q, a, open, onToggle }) {
  const id = useId();
  return (
    <div className="border-b border-ink/10">
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-ink md:py-6 md:text-lg"
        >
          {q}
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
            <Icon name="plus" size={14} strokeWidth={1.8} />
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className="acc-panel" data-open={open} hidden={!open && undefined}>
        <div>
          <p className="max-w-[68ch] pb-6 pr-12 text-[15px] leading-relaxed text-ink/75 md:text-[16px]">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const [all, setAll] = useState(false);
  const shown = all ? f.items : f.items.slice(0, f.initialCount || 6);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section on-light bg-ivory text-ink">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal as="p" className="eyebrow mb-4 !text-copper-deep">{f.eyebrow}</Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="h2 text-ink">{f.heading}</Reveal>
          <Reveal as="p" i={2} className="mt-5 text-[15px] text-ink/70">
            Still curious? Email <span className="font-medium text-ink">{data.business.email}</span>
          </Reveal>
        </div>
        <Reveal i={1} className="border-t border-ink/15 lg:col-span-8">
          {shown.map((it, i) => (
            <Item key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
          {!all && f.items.length > shown.length && (
            <button type="button" onClick={() => setAll(true)} className="btn btn-ghost btn-sm mt-6">
              Show all {f.items.length} questions
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
