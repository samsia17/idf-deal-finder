import { useEffect, useState } from 'react'
import { d } from '../lib/content'
import { useCart } from '../lib/cart'
import { Wordmark } from './ui'
import Icon from './Icons'

export default function Header() {
  const cart = useCart()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 border-b ${
        scrolled ? 'border-line bg-ink/70' : 'border-transparent bg-ink/30'
      }`}
      style={{ WebkitBackdropFilter: 'blur(16px) saturate(140%)', backdropFilter: 'blur(16px) saturate(140%)' }}
    >
      <div className="container-x h-16 md:h-[72px] flex items-center justify-between gap-6">
        <a href="#top" className="text-fg rounded-md" aria-label={`${d.site.brandName} — home`}>
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {d.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-fg-2 hover:text-fg transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            className="relative h-11 w-11 grid place-items-center rounded-full text-fg hover:bg-white/5"
            aria-label={`Open cart${cart.count ? `, ${cart.count} item${cart.count > 1 ? 's' : ''}` : ''}`}
          >
            <Icon name="cart" size={20} />
            {cart.count > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-lime text-black text-[10px] font-mono font-semibold grid place-items-center">
                {cart.count}
              </span>
            )}
          </button>
          <a href="#buy" className="btn btn-primary btn-sm hidden md:inline-flex">
            {d.headerCta}
          </a>
        </div>
      </div>
    </header>
  )
}
