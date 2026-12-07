import { d } from '../lib/content'
import { CountUp, Reveal, SectionHead, Txt } from './ui'

export default function Specs() {
  const s = d.specs
  return (
    <section id="specs" className="on-light section bg-paper text-paper-ink" aria-labelledby="specs-title">
      <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
        <div>
          <SectionHead id="specs-title" eyebrow={s.eyebrow} title={s.title} />
          <Reveal stagger delay={2} className="mt-10 grid grid-cols-3 gap-3 max-w-[460px]">
            {s.highlights.map((h) => (
              <div key={h.label} className="rounded-[16px] border border-black/10 bg-white/60 p-4">
                <p className="font-mono text-3xl md:text-4xl font-medium tabular-nums tracking-tight">
                  <CountUp to={h.value} />
                </p>
                <p className="mono-label mt-2 text-[10px] text-[#4a4f57]">{h.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal>
          <table className="w-full text-left border-t border-black/10">
            <caption className="sr-only">{d.site.productName} specifications</caption>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r.label} className="border-b border-black/10 align-top">
                  <th scope="row" className="mono-label text-[#4a4f57] font-normal py-4 pr-6 w-[38%] sm:w-[34%]">
                    {r.label}
                  </th>
                  <td className="py-4 text-[15px] md:text-base">
                    <Txt>{r.value}</Txt>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
