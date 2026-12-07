import data from "../lib/content";
import Confirm from "./Confirm";
import Reveal from "./Reveal";

const s = data.specs;

function DimensionDrawing() {
  return (
    <svg viewBox="0 0 220 300" className="h-auto w-full max-w-[220px]" role="img" aria-label="Dimension drawing: 2.95 inches wide, 9.65 inches tall">
      <g stroke="#14110F" strokeOpacity="0.55" fill="none" strokeWidth="1">
        <path d="M70 40 V250 A40 8 0 0 0 150 250 V40" />
        <ellipse cx="110" cy="40" rx="40" ry="8" />
        <path d="M70 72 A40 8 0 0 0 150 72" strokeOpacity="0.3" />
        <path d="M70 104 A40 8 0 0 0 150 104" strokeOpacity="0.3" />
        <path d="M70 160 V170 A40 8 0 0 0 150 170 V160 A40 8 0 0 1 70 160" stroke="#8A5530" strokeOpacity="0.9" />
        <circle cx="110" cy="200" r="6" />
      </g>
      <g stroke="#8A5530" strokeWidth="1">
        <path d="M180 32 V258 M174 32 H186 M174 258 H186" />
        <path d="M70 284 H150 M70 278 V290 M150 278 V290" />
      </g>
      <g fill="#14110F" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1">
        <text x="192" y="150" transform="rotate(90 192 150)" textAnchor="middle">9.65 IN</text>
        <text x="110" y="276" textAnchor="middle">2.95 IN</text>
      </g>
    </svg>
  );
}

export default function Specs() {
  return (
    <section id="specs" aria-labelledby="specs-title" className="section on-light bg-ivory text-ink">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal as="p" className="eyebrow mb-4 !text-copper-deep">{s.eyebrow}</Reveal>
          <Reveal as="h2" i={1} id="specs-title" className="h2 text-ink">{s.heading}</Reveal>
          <Reveal as="p" i={2} className="mt-5 text-[15px] text-ink/70">{s.note}</Reveal>
          <Reveal i={3} className="mt-10 hidden lg:block">
            <DimensionDrawing />
          </Reveal>
        </div>
        <Reveal i={1} className="lg:col-span-8">
          <dl className="border-t border-ink/15">
            {s.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-1 gap-1 border-b border-ink/10 py-4 sm:grid-cols-[minmax(180px,38%)_1fr] sm:gap-6 md:py-5">
                <dt className="font-mono text-[11px] uppercase text-ink/60" style={{ letterSpacing: "0.12em" }}>{r.label}</dt>
                <dd className="text-[15px] text-ink md:text-base">
                  {r.value}
                  {r.confirm && <Confirm />}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
