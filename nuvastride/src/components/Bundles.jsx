import { d, money } from '../lib/content'
import { useCart } from '../lib/cart'
import { Reveal, SectionHead, Txt } from './ui'
import ProductArt from './ProductArt'
import Icon, { PaymentBadges } from './Icons'

function Thumb({ qty }) {
  return (
    <div className="relative hidden sm:grid h-16 w-16 shrink-0 rounded-xl bg-ink border border-line place-items-center overflow-hidden" aria-hidden="true">
      {qty > 1 && <ProductArt glow={false} className="absolute h-12 w-12 translate-x-2 -translate-y-1 opacity-60" />}
      <ProductArt glow={false} className={`relative h-12 w-12 ${qty > 1 ? '-translate-x-1.5 translate-y-1' : ''}`} />
    </div>
  )
}

export function OfferPrice({ offer }) {
  const savings = offer.discountConfirmed && offer.compareAtPrice > offer.price ? offer.compareAtPrice - offer.price : 0
  return (
    <div className="text-right">
      {offer.priceIsPlaceholder ? (
        <p className="text-xs sm:text-sm max-w-[130px] sm:max-w-[180px]">
          <Txt>{offer.priceLabel}</Txt>
        </p>
      ) : (
        <p className="font-mono text-lg tabular-nums">{money(offer.price)}</p>
      )}
      {savings > 0 && (
        <>
          <p className="font-mono text-xs text-fg-2 line-through">{money(offer.compareAtPrice)}</p>
          <p className="mono-label text-lime text-[10px] mt-0.5">Save {money(savings)}</p>
        </>
      )}
    </div>
  )
}

export default function Bundles() {
  const o = d.offers
  const cart = useCart()
  return (
    <section id="buy" className="section bg-ink-2 relative overflow-hidden" aria-labelledby="buy-title">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -translate-x-1/2 h-[480px] w-[900px] max-w-full rounded-full opacity-70"
        style={{ background: 'radial-gradient(closest-side, rgb(200 255 61 / 0.08), transparent)' }}
      />
      <div className="container-x relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <SectionHead id="buy-title" eyebrow={o.eyebrow} title={o.title} />
          <Reveal className="mt-10 hidden lg:block stage max-w-[440px]">
            <div className="stage-tilt animate-float" style={{ '--rx': '50deg', '--rz': '-24deg' }}>
              <ProductArt />
            </div>
          </Reveal>
        </div>

        <Reveal className="glass p-4 sm:p-6 md:p-8">
          <fieldset>
            <legend className="mono-label text-fg-2 mb-4">Select an option</legend>
            <div className="space-y-3">
              {o.items.map((offer) => {
                const checked = cart.selectedOfferId === offer.id
                return (
                  <label
                    key={offer.id}
                    className={`relative flex items-center gap-4 rounded-[16px] border p-4 cursor-pointer transition-[border-color,background-color] duration-200 ${
                      checked ? 'border-lime/70 bg-lime/[0.04]' : 'border-line-2 hover:border-white/25'
                    }`}
                  >
                    <input
                      type="radio"
                      name="offer"
                      value={offer.id}
                      checked={checked}
                      onChange={() => cart.setSelectedOfferId(offer.id)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 rounded-full border grid place-items-center peer-focus-visible:outline-2 peer-focus-visible:outline-lime peer-focus-visible:outline-offset-2 ${
                        checked ? 'border-lime' : 'border-white/30'
                      }`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full bg-lime transition-transform ${checked ? 'scale-100' : 'scale-0'}`} />
                    </span>
                    <Thumb qty={offer.qty} />
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium">{offer.title}</span>
                      <span className="block text-xs text-fg-2 mt-0.5">{offer.priceNote}</span>
                      {offer.badge && (
                        <span className="inline-block mt-2 mono-label text-[9px] text-black bg-lime rounded-full px-2 py-0.5 whitespace-nowrap">{offer.badge}</span>
                      )}
                    </span>
                    <OfferPrice offer={offer} />
                  </label>
                )
              })}
            </div>
          </fieldset>

          {d.flags.showAddOn && (
            <label className="mt-3 flex items-center gap-4 rounded-[16px] border border-dashed border-line-2 p-4 cursor-pointer">
              <input type="checkbox" checked={cart.addOn} onChange={(e) => cart.setAddOn(e.target.checked)} className="h-5 w-5 accent-[#C8FF3D]" />
              <span className="flex-1">
                <span className="block font-medium">
                  <Txt>{o.addOn.title}</Txt>
                </span>
                <span className="block text-xs text-fg-2">{o.addOn.text}</span>
              </span>
              <span className="font-mono">+{money(o.addOn.price)}</span>
            </label>
          )}

          <button type="button" className="btn btn-primary btn-lg w-full mt-6" onClick={() => cart.add(cart.selectedOfferId)}>
            {o.cta}
            <Icon name="arrow" size={18} />
          </button>
          <p className="mt-4 text-center text-xs text-fg-2 inline-flex w-full justify-center items-center gap-1.5">
            <Icon name="lock" size={13} /> {o.secureNote}
          </p>
          <div className="mt-4 flex justify-center">
            <PaymentBadges items={d.payments} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
