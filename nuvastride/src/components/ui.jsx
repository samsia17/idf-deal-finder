import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import { d, t } from '../lib/content'
import { useInView, useReducedMotion } from '../lib/hooks'

/** Renders a content string; any [BRACKETED] fragment becomes a visible placeholder tag. */
export function Txt({ children }) {
  const s = t(children)
  if (!/\[[^\]]+\]/.test(s)) return s
  const parts = s.split(/(\[[^\]]+\])/g).filter(Boolean)
  return parts.map((p, i) =>
    /^\[.*\]$/.test(p) ? (
      d.flags.showPlaceholderTags ? (
        <span key={i} className="ph" title="Placeholder — edit in src/data/product.json">
          {p}
        </span>
      ) : null
    ) : (
      <span key={i}>{p}</span>
    ),
  )
}

/** Fade + rise on enter. Children get a stagger index via --i when `stagger` is set. */
export function Reveal({ as: Tag = 'div', className = '', stagger = false, children, delay = 0, ...rest }) {
  const [ref, inView] = useInView()
  if (stagger) {
    let i = 0
    return (
      <Tag ref={ref} className={className} {...rest}>
        {Children.map(children, (child) =>
          isValidElement(child)
            ? cloneElement(child, {
                className: `${child.props.className || ''} reveal ${inView ? 'is-in' : ''}`,
                style: { ...(child.props.style || {}), '--i': delay + i++ },
              })
            : child,
        )}
      </Tag>
    )
  }
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ '--i': delay }} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHead({ id, eyebrow, title, subtitle, center = false, className = '' }) {
  return (
    <Reveal stagger className={`${center ? 'text-center mx-auto' : ''} max-w-[760px] ${className}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h2 id={id} className="h2">
        <Txt>{title}</Txt>
      </h2>
      {subtitle && (
        <p className={`lead mt-5 ${center ? 'mx-auto' : ''}`}>
          <Txt>{subtitle}</Txt>
        </p>
      )}
    </Reveal>
  )
}

/** Dashed placeholder box with label, ratio and recommended size. */
export function PlaceholderBox({ label, ratio = '1/1', size, className = '', children }) {
  return (
    <div className={`ph-box ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={`Media placeholder: ${label}`}>
      {children}
      <span className="relative z-10 font-mono text-[11px] md:text-xs uppercase tracking-[0.12em] text-amber px-4 max-w-[34ch] leading-relaxed">
        {label}
      </span>
      <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-2">
        Ratio {ratio.replace('/', ':')}
        {size ? ` · ${size}` : ''}
      </span>
    </div>
  )
}

/** Responsive image with optional AVIF/WebP <source>s. */
export function Picture({ media, className = '', priority = false, sizes = '100vw' }) {
  return (
    <picture>
      {(media.sources || []).map((s) => (
        <source key={s.type} type={s.type} srcSet={s.srcset} sizes={sizes} />
      ))}
      <img
        src={media.src}
        srcSet={media.srcset}
        sizes={media.srcset ? sizes : undefined}
        width={media.width}
        height={media.height}
        alt={media.alt || ''}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={className}
      />
    </picture>
  )
}

/**
 * Lazy looping video: muted, playsInline, preload="none", poster first.
 * The <source> is attached only once the element approaches the viewport.
 * Falls back to a placeholder box when `src` is empty.
 */
export function LazyVideo({ media, className = '', label }) {
  const [ref, near] = useInView({ rootMargin: '200px 0px', threshold: 0 })
  const vref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const v = vref.current
    if (!v || !near || !media.src) return
    v.load()
    if (!reduced) v.play().catch(() => {})
  }, [near, media.src, reduced])

  if (!media.src) {
    return (
      <div ref={ref} className={className}>
        <PlaceholderBox label={media.placeholder} ratio={media.ratio} size={media.size} className="h-full w-full" />
      </div>
    )
  }
  return (
    <div ref={ref} className={`overflow-hidden rounded-[16px] ${className}`} style={{ aspectRatio: media.ratio }}>
      <video
        ref={vref}
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={media.poster || undefined}
        aria-label={label || media.alt || 'Product video'}
        controls={reduced}
      >
        {near && <source src={media.src} type={media.type || 'video/mp4'} />}
      </video>
    </div>
  )
}

/** Count-up for numeric stats when they enter the viewport. */
export function CountUp({ to, duration = 1200, pad = 2 }) {
  const [ref, inView] = useInView({ threshold: 0.6 })
  const reduced = useReducedMotion()
  const [n, setN] = useState(to)
  const started = useRef(false)
  useEffect(() => {
    if (!inView || reduced || started.current) return
    started.current = true
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setN(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, to, duration])
  return (
    <span ref={ref}>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{String(n).padStart(pad, '0')}</span>
    </span>
  )
}

export function Wordmark({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10.5" ry="5" transform="rotate(-24 12 12)" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="16.6" cy="8.4" r="2" fill="#C8FF3D" />
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-[0.18em]">{d.site.wordmark}</span>
    </span>
  )
}
