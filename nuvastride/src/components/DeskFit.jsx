import { d } from '../lib/content'
import { Reveal, SectionHead, Txt } from './ui'
import Icon from './Icons'

function FitDiagram({ labels }) {
  const stroke = 'rgba(245,246,247,0.55)'
  return (
    <svg viewBox="0 0 520 360" className="w-full h-auto" role="img" aria-label="Side view: desk, chair and elliptical with clearance height and length markers">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#C8FF3D" />
        </marker>
      </defs>
      {/* floor */}
      <line x1="10" y1="320" x2="510" y2="320" stroke="rgba(255,255,255,0.18)" />
      {/* desk */}
      <rect x="190" y="110" width="300" height="12" rx="2" fill="none" stroke={stroke} strokeWidth="1.5" />
      <line x1="470" y1="122" x2="470" y2="320" stroke={stroke} strokeWidth="1.5" />
      {/* monitor */}
      <rect x="380" y="52" width="80" height="50" rx="4" fill="none" stroke="rgba(245,246,247,0.3)" strokeWidth="1.2" />
      <line x1="420" y1="102" x2="420" y2="110" stroke="rgba(245,246,247,0.3)" strokeWidth="1.2" />
      {/* chair */}
      <path d="M60 80 L72 200 L150 200" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="110" y1="200" x2="110" y2="290" stroke={stroke} strokeWidth="1.5" />
      <path d="M70 300 L110 290 L150 300" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      {/* person (minimal) */}
      <circle cx="96" cy="58" r="16" fill="none" stroke="rgba(245,246,247,0.35)" strokeWidth="1.2" />
      <path d="M92 76 L100 192 L196 186 L222 284" fill="none" stroke="rgba(245,246,247,0.35)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* elliptical (side) */}
      <rect x="196" y="300" width="130" height="16" rx="5" fill="#12151a" stroke="rgba(255,255,255,0.3)" />
      <rect x="236" y="268" width="50" height="34" rx="14" fill="#12151a" stroke="rgba(255,255,255,0.3)" />
      <rect x="200" y="280" width="64" height="9" rx="4" fill="#12151a" stroke="rgba(255,255,255,0.3)" transform="rotate(-8 232 284)" />
      <line x1="206" y1="314" x2="246" y2="314" stroke="#C8FF3D" strokeWidth="2" strokeLinecap="round" />
      {/* clearance height arrow */}
      <line x1="356" y1="126" x2="356" y2="316" stroke="#C8FF3D" strokeWidth="1.2" markerStart="url(#arr)" markerEnd="url(#arr)" />
      <text x="364" y="214" className="mono-label" fill="#C8FF3D" fontSize="11" fontFamily="JetBrains Mono, monospace">{labels.clearance.toUpperCase()}</text>
      {/* unit height arrow */}
      <line x1="336" y1="268" x2="336" y2="316" stroke="#FFB020" strokeWidth="1.2" markerStart="url(#arr)" markerEnd="url(#arr)" />
      <text x="290" y="258" fill="#FFB020" fontSize="11" fontFamily="JetBrains Mono, monospace">H {labels.height}</text>
      {/* length arrow */}
      <line x1="196" y1="340" x2="326" y2="340" stroke="#FFB020" strokeWidth="1.2" markerStart="url(#arr)" markerEnd="url(#arr)" />
      <text x="261" y="356" textAnchor="middle" fill="#FFB020" fontSize="11" fontFamily="JetBrains Mono, monospace">L {labels.length}</text>
    </svg>
  )
}

export default function DeskFit() {
  const f = d.deskFit
  return (
    <section className="section bg-ink-3" aria-labelledby="fit-title">
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <SectionHead id="fit-title" eyebrow={f.eyebrow} title={f.title} />
          <Reveal stagger delay={2}>
            <p className="lead mt-6">
              <Txt>{f.body}</Txt>
            </p>
            <ul className="mt-8 space-y-3">
              {f.tips.map((tip) => (
                <li key={tip} className="flex gap-3 text-fg-2">
                  <Icon name="check" size={18} className="text-lime mt-1 shrink-0" />
                  <span>
                    <Txt>{tip}</Txt>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="glass p-6 md:p-10">
          <FitDiagram labels={f.labels} />
        </Reveal>
      </div>
    </section>
  )
}
