import { d } from '../lib/content'
import { useInView } from '../lib/hooks'
import { Picture, SectionHead, Txt } from './ui'
import ProductArt from './ProductArt'

/*
 * Callout coordinates (x, y) in product.json are percentages of the product image.
 * Desktop: the image occupies the middle 60% of a 5:3 stage; labels sit in the side gutters.
 */
const IMG_L = 20
const IMG_W = 60

export default function Anatomy() {
  const a = d.anatomy
  const [ref, inView] = useInView({ threshold: 0.3 })
  const img = a.media.src ? (
    <Picture media={a.media} sizes="(min-width: 1024px) 720px, 92vw" className="h-full w-full object-contain" />
  ) : (
    <ProductArt showRemote title={a.media.alt} className="h-full w-full" />
  )

  return (
    <section className="section relative overflow-hidden" aria-labelledby="anatomy-title">
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-60" />
      <div className="container-x relative">
        <SectionHead id="anatomy-title" eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} center />

        {/* Desktop stage with callout lines */}
        <div ref={ref} className="relative mt-16 hidden lg:block aspect-[5/3]">
          <div className="absolute top-0 bottom-0" style={{ left: `${IMG_L}%`, width: `${IMG_W}%` }}>
            <div
              aria-hidden="true"
              className="absolute inset-[12%] rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgb(200 255 61 / 0.12), transparent)' }}
            />
            {img}
          </div>
          <svg aria-hidden="true" viewBox="0 0 100 60" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
            {a.callouts.map((c, i) => {
              const px = IMG_L + (c.x / 100) * IMG_W
              const py = (c.y / 100) * 60
              const ex = c.side === 'left' ? 17.5 : 82.5
              const elbow = c.side === 'left' ? Math.min(px - 4, 22) : Math.max(px + 4, 78)
              return (
                <g key={c.id}>
                  <path
                    d={`M${px} ${py} L${elbow} ${py} L${ex} ${py}`}
                    fill="none"
                    stroke="rgba(200,255,61,0.55)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                    pathLength="1"
                    strokeDasharray="1"
                    style={{
                      strokeDashoffset: inView ? 0 : 1,
                      transition: `stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1) ${200 + i * 90}ms`,
                    }}
                  />
                </g>
              )
            })}
          </svg>
          {a.callouts.map((c, i) => {
            const px = IMG_L + (c.x / 100) * IMG_W
            return (
              <div key={c.id}>
                <span
                  className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_0_4px_rgba(200,255,61,0.18),0_0_16px_rgba(200,255,61,0.7)]"
                  style={{ left: `${px}%`, top: `${c.y}%` }}
                  aria-hidden="true"
                />
                <div
                  className={`absolute w-[17%] -translate-y-1/2 reveal ${inView ? 'is-in' : ''} ${c.side === 'left' ? 'left-0 text-right pr-3' : 'right-0 pl-3'}`}
                  style={{ top: `${c.y}%`, '--i': 3 + i }}
                >
                  <p className="mono-label text-lime">
                    {String(i + 1).padStart(2, '0')} · {c.label}
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-fg-2">
                    <Txt>{c.detail}</Txt>
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile / tablet: numbered markers + list */}
        <div className="lg:hidden mt-12">
          <div className="relative mx-auto max-w-[520px] aspect-square">
            {img}
            {a.callouts.map((c, i) => (
              <span
                key={c.id}
                aria-hidden="true"
                className="absolute -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-ink border border-lime text-lime font-mono text-[10px] grid place-items-center"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <ol className="mt-10 grid sm:grid-cols-2 gap-x-8 border-t hairline">
            {a.callouts.map((c, i) => (
              <li key={c.id} className="flex gap-4 py-5 border-b hairline">
                <span className="font-mono text-xs text-lime pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-medium">{c.label}</p>
                  <p className="text-sm text-fg-2 mt-1">
                    <Txt>{c.detail}</Txt>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {!a.media.src && d.flags.showPlaceholderTags && (
          <p className="mt-8 text-center">
            <span className="ph text-[10px]">Render — replace with {a.media.placeholder}</span>
          </p>
        )}
      </div>
    </section>
  )
}
