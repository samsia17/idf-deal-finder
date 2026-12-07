import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/hooks'

/** Thin orbit line that draws itself (stroke-dashoffset) as the page scrolls. Desktop only, decorative. */
export default function OrbitLine() {
  const path = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const p = path.current
    if (!p) return
    if (reduced) {
      p.style.strokeDashoffset = '0'
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const prog = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      p.style.strokeDashoffset = String(1 - prog)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-0 z-0 hidden xl:block w-[72px]">
      <svg className="h-full w-full" viewBox="0 0 72 1000" preserveAspectRatio="none">
        <path d="M36 0 C 70 160, 2 340, 36 500 S 70 840, 36 1000" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path
          ref={path}
          d="M36 0 C 70 160, 2 340, 36 500 S 70 840, 36 1000"
          fill="none"
          stroke="#C8FF3D"
          strokeOpacity="0.7"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
    </div>
  )
}
