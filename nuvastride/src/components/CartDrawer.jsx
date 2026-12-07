import { useEffect, useRef, useState } from 'react'
import { checkoutUrlFor, d, money } from '../lib/content'
import { useCart } from '../lib/cart'
import { trackBeginCheckout } from '../lib/tracking'
import { Txt } from './ui'
import ProductArt from './ProductArt'
import Icon from './Icons'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function CartDrawer() {
  const cart = useCart()
  const c = d.cart
  const panel = useRef(null)
  const lastFocus = useRef(null)
  const [notice, setNotice] = useState('')

  // focus trap, Esc to close, scroll lock, focus restore
  useEffect(() => {
    if (!cart.open) return
    lastFocus.current = document.activeElement
    const el = panel.current
    const t = setTimeout(() => el?.querySelector(FOCUSABLE)?.focus(), 50)
    const onKey = (e) => {
      if (e.key === 'Escape') cart.setOpen(false)
      if (e.key === 'Tab' && el) {
        const f = [...el.querySelectorAll(FOCUSABLE)]
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prev
      lastFocus.current?.focus?.()
      setNotice('')
    }
  }, [cart.open]) // eslint-disable-line react-hooks/exhaustive-deps

  const offer = cart.offer
  const url = offer ? checkoutUrlFor(offer, cart.line.qty) : null

  const onCheckout = (e) => {
    if (!offer) return
    trackBeginCheckout(offer, cart.line.qty, cart.subtotal)
    if (!url) {
      e.preventDefault()
      setNotice(d.checkout.notConnectedMessage)
    }
  }

  return (
    <div className={`fixed inset-0 z-50 ${cart.open ? '' : 'pointer-events-none'}`} aria-hidden={!cart.open} inert={!cart.open}>
      <div className={`scrim absolute inset-0 bg-black/60 ${cart.open ? 'opacity-100' : 'opacity-0'}`} onClick={() => cart.setOpen(false)} />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`drawer absolute right-0 top-0 h-full w-full max-w-[440px] flex flex-col border-l border-line-2 bg-ink-2/90 ${
          cart.open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ WebkitBackdropFilter: 'blur(20px)', backdropFilter: 'blur(20px)' }}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b hairline">
          <h2 id="cart-title" className="font-display text-lg font-medium">
            {c.title}
          </h2>
          <button type="button" onClick={() => cart.setOpen(false)} className="h-10 w-10 grid place-items-center rounded-full hover:bg-white/5" aria-label={c.close}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!offer ? (
            <p className="text-fg-2">{c.empty}</p>
          ) : (
            <div className="flex gap-4">
              <div className="h-20 w-20 shrink-0 rounded-xl bg-ink border border-line grid place-items-center" aria-hidden="true">
                <ProductArt glow={false} className="h-16 w-16" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">{d.site.productName}</p>
                <p className="text-sm text-fg-2">{offer.title}</p>
                {offer.priceIsPlaceholder && (
                  <p className="mt-1 text-xs">
                    <Txt>{offer.priceLabel}</Txt>
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-line-2">
                    <button type="button" className="h-9 w-9 grid place-items-center" onClick={() => cart.setQty(cart.line.qty - 1)} aria-label="Decrease quantity">
                      <Icon name="minus" size={14} />
                    </button>
                    <span className="w-8 text-center font-mono text-sm" aria-live="polite" aria-label={`Quantity ${cart.line.qty}`}>
                      {cart.line.qty}
                    </span>
                    <button type="button" className="h-9 w-9 grid place-items-center" onClick={() => cart.setQty(cart.line.qty + 1)} aria-label="Increase quantity">
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                  <p className="font-mono tabular-nums">{money(offer.price * cart.line.qty)}</p>
                </div>
                <button type="button" onClick={cart.remove} className="mt-3 text-xs text-fg-2 underline underline-offset-4 hover:text-fg">
                  Remove
                </button>
              </div>
            </div>
          )}
          {offer && d.flags.showAddOn && cart.addOn && (
            <div className="mt-5 pt-5 border-t hairline flex justify-between text-sm">
              <span>
                <Txt>{d.offers.addOn.title}</Txt>
              </span>
              <span className="font-mono">{money(d.offers.addOn.price)}</span>
            </div>
          )}
        </div>

        {offer && (
          <div className="border-t hairline px-6 py-6" style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-fg-2">{c.subtotal}</dt>
                <dd className="font-mono tabular-nums text-fg">{money(cart.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-2">{c.shipping}</dt>
                <dd className="font-mono text-lime">{c.shippingValue}</dd>
              </div>
            </dl>
            {/*
              <!-- CHECKOUT: connect Shopify Buy Button / Shopify Storefront API checkout URL, or Stripe Payment Link -->
              The href comes from product.json → checkout.url (or offers[].checkoutUrl).
              Shopify cart permalink example:  https://YOURSTORE.myshopify.com/cart/VARIANT_ID:{qty}
              Stripe Payment Link example:      https://buy.stripe.com/XXXXXXXX   (enable quantity adjustment in Stripe)
            */}
            <a href={url || '#checkout-not-connected'} onClick={onCheckout} className="btn btn-primary btn-lg w-full mt-5" rel="nofollow">
              {c.checkout} · {money(cart.subtotal)}
            </a>
            {notice && (
              <p role="status" className="mt-3 text-xs text-amber text-center">
                {notice}
              </p>
            )}
            <p className="mt-3 text-center text-xs text-fg-2">{c.note}</p>
          </div>
        )}
      </aside>
    </div>
  )
}
