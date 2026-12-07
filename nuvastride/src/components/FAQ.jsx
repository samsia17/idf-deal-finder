import { useId, useState } from 'react'
import { d } from '../lib/content'
import { Reveal, SectionHead, Txt } from './ui'
import Icon from './Icons'

function Item({ q, a, open, onToggle }) {
  const uid = useId()
  const btn = `faq-b-${uid}`
  const panel = `faq-p-${uid}`
  return (
    <div className="border-b border-black/10">
      <h3 className="text-base md:text-lg font-medium font-display tracking-[-0.01em]">
        <button
          id={btn}
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-6 py-5 md:py-6 text-left"
        >
          <span>{q}</span>
          <span
            className={`shrink-0 h-8 w-8 rounded-full border border-black/15 grid place-items-center transition-transform duration-300 ${open ? 'rotate-45 bg-paper-ink text-paper' : ''}`}
          >
            <Icon name="plus" size={15} />
          </span>
        </button>
      </h3>
      <div id={panel} role="region" aria-labelledby={btn} className="acc-panel" data-open={open}>
        <div>
          <p className={`pb-6 pr-12 text-[#3d424a] max-w-[68ch] ${open ? '' : 'invisible'}`}>
            <Txt>{a}</Txt>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const f = d.faq
  const items = f.items.filter((i) => !i.flag || d.flags[i.flag])
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="on-light section bg-paper text-paper-ink" aria-labelledby="faq-title">
      <div className="container-x grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20">
        <SectionHead id="faq-title" eyebrow={f.eyebrow} title={f.title} />
        <Reveal className="border-t border-black/10">
          {items.map((it, i) => (
            <Item key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
