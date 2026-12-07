import { d, t } from '../lib/content'
import { Reveal, SectionHead, Txt } from './ui'
import Icon from './Icons'

function Cell({ v, highlight }) {
  if (v === true)
    return (
      <span className={`inline-grid h-7 w-7 place-items-center rounded-full ${highlight ? 'bg-lime text-black' : 'border border-line-2 text-fg'}`}>
        <Icon name="check" size={15} strokeWidth={2} title="Yes" />
      </span>
    )
  if (v === false)
    return (
      <span className="inline-grid h-7 w-7 place-items-center text-fg-2">
        <Icon name="dash" size={16} title="No" />
      </span>
    )
  return (
    <span className={`text-sm md:text-[15px] ${highlight ? 'text-fg font-medium' : 'text-fg-2'}`}>
      <Txt>{t(v)}</Txt>
    </span>
  )
}

export default function Comparison() {
  const c = d.comparison
  return (
    <section className="section" aria-labelledby="compare-title">
      <div className="container-x">
        <SectionHead id="compare-title" eyebrow={c.eyebrow} title={c.title} />
        <Reveal className="mt-12 -mx-5 sm:mx-0 overflow-x-auto no-scrollbar">
          <table className="w-full min-w-[600px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Comparison of {c.columns.join(', ')}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[28%] pl-5 sm:pl-0">
                  <span className="sr-only">Feature</span>
                </th>
                {c.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-4 py-5 align-bottom ${i === 0 ? 'rounded-t-[16px] bg-white/[0.04] border-x border-t border-lime/40' : ''}`}
                  >
                    <span className={`mono-label ${i === 0 ? 'text-lime' : 'text-fg-2'}`}>{col}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r, ri) => (
                <tr key={r.label}>
                  <th scope="row" className="sticky left-0 z-[1] bg-ink sm:static py-5 pl-5 sm:pl-0 pr-4 font-normal text-fg border-t hairline text-sm sm:text-base">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td
                      key={i}
                      className={`px-4 py-5 border-t hairline ${
                        i === 0 ? `bg-white/[0.04] border-x !border-x-lime/40 ${ri === c.rows.length - 1 ? 'border-b !border-b-lime/40 rounded-b-[16px]' : ''}` : ''
                      }`}
                    >
                      <Cell v={v} highlight={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-6 text-xs text-fg-2">{c.footnote}</p>
      </div>
    </section>
  )
}
