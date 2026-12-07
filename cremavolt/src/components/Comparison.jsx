import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const c = data.comparison;

function Cell({ v, highlight }) {
  if (v === "yes")
    return (
      <span className={`inline-grid h-7 w-7 place-items-center rounded-full ${highlight ? "bg-copper text-copper-ink" : "border border-white/15 text-fg"}`}>
        <Icon name="check" size={15} strokeWidth={2} label="Yes" />
      </span>
    );
  if (v === "no")
    return (
      <span className="inline-grid h-7 w-7 place-items-center text-muted">
        <Icon name="dash" size={16} strokeWidth={2} label="No" />
      </span>
    );
  return <span className={`text-[14px] ${highlight ? "font-medium text-fg" : "text-fg2"}`}>{v}</span>;
}

export default function Comparison() {
  return (
    <section aria-labelledby="compare-title" className="section bg-base">
      <div className="container-x">
        <SectionHead eyebrow={c.eyebrow} heading={c.heading} id="compare-title" />
        <Reveal i={1} className="-mx-6 mt-12 overflow-x-auto px-6 md:mx-0 md:mt-16 md:px-0">
          <table className="w-full min-w-[600px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Comparison of CremaVolt with generic portable and countertop espresso makers</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[28%] pb-5"><span className="sr-only">Feature</span></th>
                {c.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-4 pb-5 pt-5 align-bottom text-center ${i === 0 ? "rounded-t-2xl border-x border-t border-copper/40 bg-copper/[0.07]" : ""}`}
                  >
                    <span className={i === 0 ? "font-display text-[17px] font-semibold text-fg" : "mono block text-[10px] leading-relaxed text-fg2"}>{col}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r, ri) => {
                const last = ri === c.rows.length - 1;
                return (
                  <tr key={r.label}>
                    <th scope="row" className="border-t border-white/[0.08] py-4 pr-4 text-[14.5px] font-normal text-fg">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`border-t px-4 py-4 text-center ${i === 0 ? `border-x border-copper/40 border-t-white/[0.08] bg-copper/[0.07] ${last ? "rounded-b-2xl border-b" : ""}` : "border-white/[0.08]"}`}
                      >
                        <Cell v={v} highlight={i === 0} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-6 text-[12.5px] text-muted">{c.note}</p>
      </div>
    </section>
  );
}
