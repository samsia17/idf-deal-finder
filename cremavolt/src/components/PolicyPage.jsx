import data from "../lib/content";

const biz = data.business;

function ContactCard() {
  return (
    <div className="glass mt-10 rounded-card p-7">
      <dl className="grid gap-5 sm:grid-cols-2">
        {[
          ["Email", biz.email],
          biz.phone ? ["Phone", biz.phone] : null,
          ["Support hours", biz.hours],
          ["Response time", `Within ${biz.responseTime}`],
          ["Business", `${biz.legalName} · ${biz.address}`],
        ]
          .filter(Boolean)
          .map(([k, v]) => (
            <div key={k} className={k === "Business" ? "sm:col-span-2" : ""}>
              <dt className="mono text-[10.5px] text-muted">{k}</dt>
              <dd className="mt-1 text-fg">{v}</dd>
            </div>
          ))}
      </dl>
    </div>
  );
}

/** Shipping, Returns, Privacy, Terms and Contact pages (prerendered at /<slug>). */
export default function PolicyPage({ slug }) {
  const p = data.policies[slug];
  return (
    <section className="section bg-base">
      <div className="container-x max-w-text">
        <a href="/" className="mono text-[11px] text-crema hover:text-fg">← Back to {data.brand.name}</a>
        <h1 className="h2 mt-6 text-fg">{p.title}</h1>
        {p.updated && <p className="mono mt-3 text-[11px] text-muted">Last updated {p.updated}</p>}
        <div className="mt-10 space-y-4 text-fg2">
          {p.body.map((block, i) =>
            typeof block === "string" ? (
              <p key={i}>{block}</p>
            ) : (
              <h2 key={i} className="pt-6 font-display text-xl font-medium text-fg">{block.h}</h2>
            )
          )}
        </div>
        {slug === "contact" && <ContactCard />}
        <nav aria-label="Policies" className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t hairline pt-6">
          {data.footer.links.map((l) => (
            <a key={l.href} href={l.href} className="text-[14px] text-fg2 hover:text-fg">{l.label}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}
