import { useId } from 'react'

/**
 * Vector stand-in render of the desk elliptical (top view, unbranded).
 * Used until real product photography is added in product.json.
 * Tilt it with CSS (.stage-tilt) to get the 3/4 "3D" hero look.
 */
export default function ProductArt({ showRemote = false, digits = '07', glow = true, className = '', title }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${n}-${uid}`
  const dots = []
  for (let r = 0; r < 15; r++) for (let c = 0; c < 6; c++) dots.push([c, r])

  const Plate = ({ x, rot }) => (
    <g transform={`rotate(${rot} ${x + 65} 300)`}>
      {/* thickness */}
      <rect x={x} y="128" width="130" height="350" rx="62" fill="#050607" />
      <rect x={x} y="112" width="130" height="350" rx="62" fill={`url(#${id('plate')})`} stroke="rgba(255,255,255,0.10)" />
      <rect x={x + 12} y="126" width="106" height="322" rx="52" fill="#0b0d10" stroke="rgba(255,255,255,0.06)" />
      <g fill="#1d2127">
        {dots.map(([c, r]) => (
          <circle key={`${c}-${r}`} cx={x + 30 + c * 14} cy={150 + r * 19.5} r="2.6" />
        ))}
      </g>
      <g fill="#262b33" stroke="rgba(255,255,255,0.05)">
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <circle cx={x + 34} cy={170 + r * 82} r="7" />
            <circle cx={x + 96} cy={170 + r * 82} r="7" />
          </g>
        ))}
      </g>
    </g>
  )

  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      <defs>
        <linearGradient id={id('body')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#262a31" />
          <stop offset="0.5" stopColor="#14171b" />
          <stop offset="1" stopColor="#0a0b0d" />
        </linearGradient>
        <linearGradient id={id('plate')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22262c" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
        <linearGradient id={id('base')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#181b20" />
          <stop offset="1" stopColor="#0c0d10" />
        </linearGradient>
        <linearGradient id={id('strip')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8FF3D" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#C8FF3D" />
          <stop offset="1" stopColor="#C8FF3D" stopOpacity="0.35" />
        </linearGradient>
        <filter id={id('blur')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* ground shadow */}
      <ellipse cx="300" cy="330" rx="250" ry="250" fill="#000" opacity="0.35" filter={`url(#${id('blur')})`} />

      {/* base — H frame */}
      <g>
        <path
          d="M118 372h364a20 20 0 0 1 20 20v170a22 22 0 0 1-22 22h-70a22 22 0 0 1-22-22v-96H212v96a22 22 0 0 1-22 22h-70a22 22 0 0 1-22-22V392a20 20 0 0 1 20-20z"
          fill="#050607"
          transform="translate(0 14)"
        />
        <path
          d="M118 372h364a20 20 0 0 1 20 20v170a22 22 0 0 1-22 22h-70a22 22 0 0 1-22-22v-96H212v96a22 22 0 0 1-22 22h-70a22 22 0 0 1-22-22V392a20 20 0 0 1 20-20z"
          fill={`url(#${id('base')})`}
          stroke="rgba(255,255,255,0.09)"
        />
        {/* power input */}
        <rect x="462" y="388" width="18" height="12" rx="3" fill="#050607" stroke="rgba(255,255,255,0.18)" />
        <circle cx="471" cy="394" r="2.2" fill="#3a3f47" />
        {/* rail slots + light strips */}
        {[138, 432].map((x) => (
          <g key={x}>
            <rect x={x} y="440" width="30" height="128" rx="15" fill="#050607" stroke="rgba(255,255,255,0.06)" />
            {glow && <rect x={x + 6} y="452" width="18" height="104" rx="9" fill="#C8FF3D" opacity="0.55" filter={`url(#${id('blur')})`} />}
            <rect x={x + 11} y="452" width="8" height="104" rx="4" fill={`url(#${id('strip')})`} />
          </g>
        ))}
      </g>

      {/* pedal arm pivots with lime rings */}
      {[
        [236, 142],
        [364, 142],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <rect x={cx - 14} y={cy - 6} width="28" height="70" rx="12" fill="#0e1013" stroke="rgba(255,255,255,0.08)" />
          {glow && <circle cx={cx} cy={cy} r="20" fill="#C8FF3D" opacity="0.45" filter={`url(#${id('blur')})`} />}
          <circle cx={cx} cy={cy} r="17" fill="#0b0c0e" stroke="#C8FF3D" strokeWidth="3" />
          <circle cx={cx} cy={cy} r="8" fill="#1a1d22" />
        </g>
      ))}

      {/* footplates */}
      <Plate x={88} rot={-5} />
      <Plate x={382} rot={5} />

      {/* central body */}
      <g>
        <rect x="242" y="96" width="116" height="392" rx="58" fill="#050607" transform="translate(0 16)" />
        <rect x="242" y="96" width="116" height="392" rx="58" fill={`url(#${id('body')})`} stroke="rgba(255,255,255,0.12)" />
        <rect x="252" y="106" width="96" height="372" rx="48" fill="none" stroke="rgba(255,255,255,0.05)" />
        {/* handle slots */}
        <rect x="268" y="140" width="64" height="34" rx="8" fill="#030304" stroke="rgba(255,255,255,0.06)" />
        <rect x="268" y="420" width="64" height="30" rx="8" fill="#030304" stroke="rgba(255,255,255,0.06)" />
        {/* console */}
        <rect x="256" y="236" width="88" height="150" rx="40" fill="#08090b" stroke="rgba(255,255,255,0.10)" />
        <rect x="268" y="270" width="64" height="30" rx="4" fill="#120c02" />
        <text x="300" y="293" textAnchor="middle" className="led" fontSize="22" fontWeight="600" fill="#FFB020" style={{ letterSpacing: '0.08em' }}>
          {digits}
        </text>
        {[262, 336].map((x, i) =>
          [276, 286, 296].map((y, j) => <circle key={`${i}${j}`} cx={x} cy={y} r="1.6" fill={i === 1 && j === 0 ? '#FFB020' : '#3a3f47'} />),
        )}
        {[280, 300, 320].map((x) => (
          <circle key={x} cx={x} cy="318" r="6" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        ))}
        <circle cx="285" cy="340" r="5.5" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <circle cx="315" cy="340" r="5.5" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <circle cx="300" cy="362" r="5" fill="none" stroke="#ff4d3d" strokeOpacity="0.8" strokeWidth="1.4" />
      </g>

      {showRemote && (
        <g transform="translate(500 22)">
          <rect x="0" y="8" width="72" height="150" rx="22" fill="#050607" />
          <rect x="0" y="0" width="72" height="150" rx="22" fill={`url(#${id('body')})`} stroke="rgba(255,255,255,0.12)" />
          {[
            [18, 22],
            [18, 44],
            [18, 66],
            [54, 22],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="#2a2e35" stroke="rgba(255,255,255,0.15)" />
          ))}
          <path d="M54 40l7 10h-14z" fill="#d7dbe0" />
          <path d="M54 70l7-10h-14z" fill="#d7dbe0" />
          <circle cx="36" cy="104" r="13" fill="#e2463a" />
        </g>
      )}
    </svg>
  )
}
