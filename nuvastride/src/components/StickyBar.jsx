import { useEffect, useRef, useState } from 'react'
import { d, money } from '../lib/content'
import { useCart } from '../lib/cart'
import ProductArt from './ProductArt'

/**
 * Mobile: always visible. Desktop: appears once the hero leaves the viewport.
 * Publishes its height as --sticky-h on <body> so page content (footer) is never covered.
 */
export default function StickyBar() {
  const cart = useCart()
  const ref = useRef(null)
  const [pastHero, setPastHero] = useState(false)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => setDesktop(mq.matches)
    on()
    mq.addEventListener('change', on)
    const hero = document.getElementById('top')
    let io
    if (hero && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 })
      io.observe(hero)
    }
    return () => {
      mq.removeEventListener('change', on)
      io?.disconnect()
    }
  }, [])

  const visible = (!desktop || pastHero) && !cart.open

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const set = () => document.body.style.setProperty('--sticky-h', desktop ? '0px' : `${el.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [desktop])

  const offer = d.offers.items.find((o) => o.id === cart.selectedOfferId) || d.offers.items[0]

  return (
    <div
      ref={ref}
      className={`fixed inset-x-0 bottom-0 z-30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div
        className="border-t border-line-2 bg-ink/80"
        style={{ WebkitBackdropFilter: 'blur(16px)', backdropFilter: 'blur(16px)', paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="container-x h-[72px] flex items-center gap-3">
          <div className="h-11 w-11 shrink-0 rounded-lg bg-ink-3 border border-line grid place-items-center" aria-hidden="true">
            <ProductArt glow={false} className="h-9 w-9" />
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-sm font-medium truncate">{d.stickyBar.label}</p>
            <p className="font-mono text-sm text-fg-2 tabular-nums">
              {offer.priceIsPlaceholder ? money(d.pricing.price) : money(offer.price)}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm !min-h-[44px]"
            onClick={() => cart.add(offer.priceIsPlaceholder ? d.offers.items[0].id : offer.id)}
          >
            {d.stickyBar.cta}
          </button>
        </div>
      </div>
    </div>
  )
}
