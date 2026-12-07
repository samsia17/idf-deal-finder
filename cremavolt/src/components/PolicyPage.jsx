import { useEffect } from "react";
import data from "../lib/content";

export default function PolicyPage({ slug }) {
  const p = data.policies[slug];
  useEffect(() => {
    document.title = `${p.title} | ${data.brand.name}`;
    const link = document.querySelector('link[rel="canonical"]');
    if (link) link.href = `${data.meta.siteUrl.replace(/\/$/, "")}/${slug}`;
  }, [p, slug]);

  return (
    <section className="section bg-base">
      <div className="container-x max-w-text">
        <a href="/" className="mono text-[11px] text-crema hover:text-fg">← Back to {data.brand.name}</a>
        <h1 className="h2 mt-6 text-fg">{p.title}</h1>
        {p.updated && <p className="mono mt-3 text-[11px] text-muted">Last updated {p.updated}</p>}
        <div className="mt-10 space-y-5 text-fg2">
          {p.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
