import data from "../lib/content";

/* [PRESS / CREATOR LOGOS — ONLY IF REAL]. Hidden while proof.logos is empty.
   Each logo: { "src": "/media/press-x.svg", "alt": "Publication name", "width": 120, "height": 32 } */
export default function ProofStrip() {
  const logos = data.proof.logos || [];
  if (!logos.length) return null;
  return (
    <section aria-label={data.proof.label} className="border-y hairline bg-base2 py-8">
      <div className="container-x flex flex-col items-center gap-5 md:flex-row md:justify-between">
        <p className="mono text-[11px] text-muted">{data.proof.label}</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70 grayscale">
          {logos.map((l) => (
            <li key={l.src}>
              <img src={l.src} alt={l.alt} width={l.width || 120} height={l.height || 32} loading="lazy" className="h-6 w-auto md:h-7" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
