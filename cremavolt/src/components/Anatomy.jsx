import data from "../lib/content";
import ProductRender from "./ProductRender";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const a = data.anatomy;
// Desktop stage: the product box spans 26%–74% horizontally (aspect 400:520 inside a 1000:625 stage).
const BOX_L = 26, BOX_W = 48.1;
const stageX = (x) => BOX_L + (x / 100) * BOX_W;

function Visual({ numbered }) {
  return (
    <div className="relative h-full w-full">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(201,138,91,0.22), transparent 70%)", filter: "blur(20px)" }} />
      {a.media.src ? (
        <img src={a.media.src} alt={a.media.alt} width="1600" height="1600" loading="lazy" className="relative h-full w-full object-contain" />
      ) : (
        <ProductRender className="relative h-full w-full" steam={false} glass={false} centered title={a.media.alt} />
      )}
      {numbered &&
        a.callouts.map((c, i) => (
          <span
            key={c.id}
            aria-hidden="true"
            className="absolute grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-crema/60 bg-base/80 font-mono text-[9px] text-crema"
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
          >
            {i + 1}
          </span>
        ))}
    </div>
  );
}

export default function Anatomy() {
  const left = a.callouts.filter((c) => c.side === "left");
  const right = a.callouts.filter((c) => c.side !== "left");
  const index = (c) => a.callouts.indexOf(c) + 1;

  return (
    <section aria-labelledby="anatomy-title" className="section overflow-hidden bg-base2">
      <div className="container-x">
        <SectionHead eyebrow={a.eyebrow} heading={a.heading} sub={a.sub} id="anatomy-title" center />

        {/* Desktop: callouts with hairline leaders */}
        <Reveal className="relative mx-auto mt-16 hidden aspect-[1000/625] w-full lg:block">
          <div className="absolute inset-y-0" style={{ left: `${BOX_L}%`, width: `${BOX_W}%` }}>
            <Visual />
          </div>
          {[...left, ...right].map((c) => {
            const isLeft = c.side === "left";
            const px = stageX(c.x);
            return (
              <div key={c.id}>
                <span aria-hidden="true" className="absolute h-px" style={{ top: `${c.y}%`, left: isLeft ? "23%" : `${px}%`, width: isLeft ? `${px - 23}%` : `${77 - px}%`, background: isLeft ? "linear-gradient(90deg, rgba(255,255,255,0.28), rgba(232,196,154,0.6))" : "linear-gradient(90deg, rgba(232,196,154,0.6), rgba(255,255,255,0.28))" }} />
                <span aria-hidden="true" className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crema" style={{ left: `${px}%`, top: `${c.y}%`, boxShadow: "0 0 0 5px rgba(232,196,154,0.14), 0 0 12px rgba(232,196,154,0.8)" }} />
                <div className={`absolute w-[22%] -translate-y-1/2 ${isLeft ? "left-0 text-right" : "right-0"}`} style={{ top: `${c.y}%` }}>
                  <p className="mono text-[10.5px] text-crema">
                    {String(index(c)).padStart(2, "0")} · {c.label}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-snug text-fg2">{c.detail}</p>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Mobile / tablet: numbered image + vertical list */}
        <div className="mt-12 lg:hidden">
          <Reveal className="mx-auto aspect-[400/520] w-full max-w-[340px]">
            <Visual numbered />
          </Reveal>
          <ol className="mt-10 divide-y divide-white/[0.08] border-y hairline">
            {a.callouts.map((c, i) => (
              <Reveal as="li" i={i % 3} key={c.id} className="flex gap-4 py-4">
                <span className="mono w-6 shrink-0 pt-0.5 text-[11px] text-crema">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium text-fg">{c.label}</p>
                  <p className="mt-0.5 text-[14px] text-fg2">{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        {!a.media.src && <p className="mx-auto mt-8 max-w-md text-center font-mono text-[9.5px] uppercase text-crema/70" style={{ letterSpacing: "0.1em" }}>{a.media.placeholderLabel}</p>}
      </div>
    </section>
  );
}
