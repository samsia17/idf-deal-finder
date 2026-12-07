import { d, t } from '../lib/content'
import { useCart } from '../lib/cart'
import { Reveal, Txt } from './ui'

export default function FinalCTA() {
  const f = d.finalCta
  const cart = useCart()
  return (
    <section className="relative overflow-hidden section text-center" aria-labelledby="final-title">
      <div
        aria-hidden="true"
        className="absolute left-1/2 bottom-[-40%] -translate-x-1/2 h-[720px] w-[1100px] max-w-[160%] rounded-full animate-glow"
        style={{ background: 'radial-gradient(closest-side, rgb(200 255 61 / 0.22), rgb(200 255 61 / 0.04) 60%, transparent)' }}
      />
      <svg aria-hidden="true" viewBox="0 0 1200 400" className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full opacity-40" preserveAspectRatio="none">
        <ellipse cx="600" cy="200" rx="560" ry="120" fill="none" stroke="rgba(255,255,255,0.12)" />
        <ellipse cx="600" cy="200" rx="420" ry="86" fill="none" stroke="rgba(200,255,61,0.3)" strokeDasharray="2 8" />
      </svg>
      <Reveal stagger className="container-x relative">
        <h2 id="final-title" className="h1">
          {f.title}
        </h2>
        <p className="lead mx-auto mt-6">
          <Txt>{f.text}</Txt>
        </p>
        <div className="mt-10">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => cart.add(d.offers.items[0].id)}>
            {t(f.cta)}
          </button>
        </div>
      </Reveal>
    </section>
  )
}
