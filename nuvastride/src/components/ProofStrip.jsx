import { d } from '../lib/content'

/** Press / creator logos. Hidden unless flags.showProofStrip is true AND real logos exist. */
export default function ProofStrip() {
  const p = d.proofStrip
  if (!d.flags.showProofStrip) return null
  return (
    <section aria-label={p.label} className="border-y hairline bg-ink-2">
      <div className="container-x py-8 flex flex-col md:flex-row items-center gap-6 md:gap-12">
        <p className="mono-label text-fg-2 shrink-0">{p.label}</p>
        {p.logos.length ? (
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-70">
            {p.logos.map((l) => (
              <li key={l.name}>
                <img src={l.src} alt={l.name} width={l.width || 120} height={l.height || 32} loading="lazy" className="h-6 md:h-7 w-auto grayscale invert" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="ph">{p.placeholder}</p>
        )}
      </div>
    </section>
  )
}
