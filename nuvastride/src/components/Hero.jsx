import { useEffect, useRef, useState } from 'react'
import { d, money, t } from '../lib/content'
import { useCart } from '../lib/cart'
import { useReducedMotion } from '../lib/hooks'
import { Picture, Txt } from './ui'
import ProductArt from './ProductArt'
import Icon from './Icons'

/** Hero media priority: video (poster first, source attached after load) → image → vector stage. */
function HeroMedia() {
  const { video, image } = d.hero.media
  const reduced = useReducedMotion()
  const [attach, setAttach] = useState(false)
  const vref = useRef(null)

  useEffect(() => {
    if (!video.src) return
    const go = () => ('requestIdleCallback' in window ? requestIdleCallback(() => setAttach(true)) : setTimeout(() => setAttach(true), 200))
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
  }, [video.src])
  useEffect(() => {
    if (attach && vref.current) {
      vref.current.load()
      if (!reduced) vref.current.play().catch(() => {})
    }
  }, [attach, reduced])

  if (video.src) {
    return (
      <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[24px] border border-line-2" style={{ aspectRatio: video.ratio }}>
        <video
          ref={vref}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          poster={video.poster}
          aria-label={image.alt}
        >
          {attach && <source src={video.src} type="video/mp4" />}
        </video>
      </div>
    )
  }
  if (image.src) {
    return <Picture media={image} priority sizes="(min-width: 1024px) 560px, 90vw" className="mx-auto w-full max-w-[560px] h-auto animate-float" />
  }
  return <ProductStage />
}

function ProductStage() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return
    let raf = 0
    const on = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 16 // max ±8px
        const y = (e.clientY / window.innerHeight - 0.5) * 16
        el.style.setProperty('--px', `${x.toFixed(1)}px`)
        el.style.setProperty('--py', `${y.toFixed(1)}px`)
      })
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => {
      window.removeEventListener('pointermove', on)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div className="relative mx-auto w-full max-w-[560px] aspect-[1/0.62] lg:aspect-square">
      {/* glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full animate-glow"
        style={{ background: 'radial-gradient(closest-side, rgb(200 255 61 / 0.28), rgb(200 255 61 / 0.06) 55%, transparent 72%)' }}
      />
      {/* orbit ring */}
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-60">
        <ellipse cx="200" cy="215" rx="190" ry="74" fill="none" stroke="rgba(255,255,255,0.10)" />
        <ellipse cx="200" cy="215" rx="150" ry="56" fill="none" stroke="rgba(200,255,61,0.25)" strokeDasharray="2 6" />
      </svg>
      <div ref={ref} className="parallax absolute inset-0 stage grid place-items-center">
        <div className="animate-float w-[96%] lg:w-[84%]">
          <div className="stage-tilt" style={{ '--rx': '52deg', '--rz': '-30deg' }}>
            <ProductArt title={d.hero.media.image.alt} />
          </div>
        </div>
      </div>
      {/* LED readout chip */}
      <div className="absolute right-[4%] top-[10%] glass px-3 py-2 hidden sm:block" aria-hidden="true">
        <p className="mono-label text-fg-2 text-[9px]">{d.hero.console.label}</p>
        <p className="led text-xl leading-none mt-1">
          {d.hero.console.value}
          <span className="text-fg-3 text-xs"> / {d.hero.console.max}</span>
        </p>
      </div>
      {d.flags.showPlaceholderTags && (
        <p className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 w-max max-w-full ph text-[9px] sm:text-[10px] text-center">
          Render — replace with {d.hero.media.image.placeholder}
        </p>
      )}
    </div>
  )
}

export default function Hero() {
  const cart = useCart()
  const h = d.hero
  const firstOffer = d.offers.items[0]
  return (
    <section id="top" className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* background layers */}
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-20%] h-[640px] w-[640px] rounded-full opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgb(200 255 61 / 0.10), transparent)' }}
      />
      <div aria-hidden="true" className="motion-safe-only absolute inset-x-0 top-[38%] h-px overflow-hidden">
        <div className="h-px w-1/3 animate-streak" style={{ background: 'linear-gradient(90deg, transparent, rgb(200 255 61 / 0.7), transparent)' }} />
      </div>
      <div aria-hidden="true" className="motion-safe-only absolute inset-x-0 top-[72%] h-px overflow-hidden">
        <div className="h-px w-1/4 animate-streak" style={{ animationDelay: '1.6s', background: 'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.35), transparent)' }} />
      </div>

      <div className="container-x relative hero-grid min-h-[calc(100svh-96px)] pt-4 pb-6 md:py-16">
        <div className="flex flex-col [grid-area:copy] lg:self-end">
          <p className="eyebrow hero-in" style={{ '--i': 0 }}>
            {h.eyebrow}
          </p>
          <h1 id="hero-title" className="h1 mt-3 md:mt-6">
            {h.title}
          </h1>
          <p className="lead mt-3 md:mt-6 hero-in text-[15px] leading-normal md:text-lg md:leading-relaxed" style={{ '--i': 1 }}>
            {h.subtitle}
          </p>
        </div>

        {/* Single media instance: between copy and buy box on mobile, right column on desktop */}
        <div className="[grid-area:media] hero-in hero-media" style={{ '--i': 2 }}>
          <HeroMedia />
        </div>

        <div className="[grid-area:buy] lg:self-start hero-in" style={{ '--i': 3 }}>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl md:text-3xl text-fg tabular-nums">{money(d.pricing.price)}</span>
              {d.pricing.compareAtPrice && <s className="font-mono text-fg-2">{money(d.pricing.compareAtPrice)}</s>}
              <span className="mono-label text-lime text-[10px] sm:text-[11px]">
                · <Txt>{h.priceNote}</Txt>
              </span>
            </div>
            <div className="mt-3 md:mt-4 flex flex-col sm:flex-row gap-3">
              <button type="button" className="btn btn-primary btn-lg w-full sm:w-auto" onClick={() => cart.add(firstOffer.id)}>
                {t(h.primaryCta)}
              </button>
              <a href={h.secondaryHref} className="btn btn-ghost btn-lg w-full sm:w-auto hidden sm:inline-flex">
                <Icon name="play" size={18} />
                {h.secondaryCta}
              </a>
            </div>
            <ul className="mt-3 md:mt-6 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] md:text-[13px] text-fg-2">
              {h.trust.map((tr) => (
                <li key={tr.text} className="inline-flex items-center gap-1.5">
                  <Icon name={tr.icon} size={15} className="text-lime" />
                  <Txt>{tr.text}</Txt>
                </li>
              ))}
            </ul>
            <a href={h.secondaryHref} className="sm:hidden mt-3 inline-flex items-center gap-2 text-sm text-fg-2 underline-offset-4 hover:underline">
              <Icon name="play" size={16} /> {h.secondaryCta}
            </a>
        </div>
      </div>
    </section>
  )
}
