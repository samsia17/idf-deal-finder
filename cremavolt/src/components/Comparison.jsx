import data from "../lib/content";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const c = data.comparison;

function Cell({ v, highlight }) {
  if (v === "yes")
    return (
      <span className={`inline-grid h-7 w-7 place-items-center rounded-full ${highlight ? "bg-copper text-copper-ink" : "border border-fg/15 text-fg"}`}>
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
    <section id="compare" aria-labelledby="compare-title" className="section bg-base2">
      <div className="container-x">
        <SectionHead eyebrow={c.eyebrow} heading={c.heading} id="compare-title" />
        <Reveal i={1} className="-mx-6 mt-8 overflow-x-auto px-6 md:mx-0 md:mt-10 md:px-0">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Comparison of CremaVolt with a coffee shop, instant coffee and a manual portable espresso maker</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[30%] pb-5"><span className="sr-only">Feature</span></th>
                {c.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-2 pb-5 pt-5 md:px-4 align-bottom text-center ${i === 0 ? "rounded-t-2xl border-x border-t border-copper bg-white" : ""}`}
                  >
                    <span className={i === 0 ? "font-display text-[17px] font-semibold text-fg" : "block text-[13px] font-semibold leading-snug text-fg2"}>{col}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r, ri) => {
                const last = ri === c.rows.length - 1;
                return (
                  <tr key={r.label}>
                    <th scope="row" className="border-t border-fg/[0.08] py-4 pr-4 text-[14.5px] font-normal text-fg">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`border-t px-2 py-4 md:px-4 text-center ${i === 0 ? `border-x border-copper border-t-fg/[0.08] bg-white ${last ? "rounded-b-2xl border-b" : ""}` : "border-fg/[0.08]"}`}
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
