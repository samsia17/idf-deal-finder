import { useId } from "react";

/**
 * Stylized vector render of the product (black cylinder, copper ring, two-tone cup)
 * with a glass of espresso and optional steam. Used until real photography exists —
 * swap in a photo via product.json (hero.media.image / hero.gallery[].src).
 */
export default function ProductRender({ className = "", steam = true, glass = true, centered = false, title }) {
  const u = useId().replace(/:/g, "");
  const id = (n) => `${u}-${n}`;
  const url = (n) => `url(#${id(n)})`;

  // Geometry
  const cx = 165, rx = 54, ry = 11;
  const L = cx - rx, R = cx + rx;
  const top = 66, split = 114, cupEnd = 162, ringTop = 292, ringBot = 312, bottom = 474;
  const band = (y1, y2) => `M${L} ${y1} V${y2} A${rx} ${ry} 0 0 0 ${R} ${y2} V${y1} A${rx} ${ry} 0 0 1 ${L} ${y1} Z`;
  const arc = (y) => `M${L} ${y} A${rx} ${ry} 0 0 0 ${R} ${y}`;

  return (
    <svg
      viewBox={centered ? "-35 0 400 520" : "0 0 400 520"}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <defs>
        <linearGradient id={id("body")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#030303" />
          <stop offset="0.14" stopColor="#1b1815" />
          <stop offset="0.3" stopColor="#3a342e" />
          <stop offset="0.42" stopColor="#16130f" />
          <stop offset="0.72" stopColor="#0b0a09" />
          <stop offset="0.9" stopColor="#262019" />
          <stop offset="1" stopColor="#040404" />
        </linearGradient>
        <linearGradient id={id("bodyV")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={id("matte")} x1="0" x2="1">
          <stop offset="0" stopColor="#060606" />
          <stop offset="0.3" stopColor="#25211d" />
          <stop offset="0.5" stopColor="#14120f" />
          <stop offset="0.88" stopColor="#1d1915" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={id("copper")} x1="0" x2="1">
          <stop offset="0" stopColor="#3a2212" />
          <stop offset="0.16" stopColor="#7d4b2b" />
          <stop offset="0.32" stopColor="#f0b585" />
          <stop offset="0.44" stopColor="#c98a5b" />
          <stop offset="0.7" stopColor="#7b4a2a" />
          <stop offset="0.9" stopColor="#a86c43" />
          <stop offset="1" stopColor="#2e1a0d" />
        </linearGradient>
        <linearGradient id={id("glassBody")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="0.34" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.93" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={id("espresso")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3b1f0f" />
          <stop offset="1" stopColor="#120804" />
        </linearGradient>
        <linearGradient id={id("crema")} x1="0" x2="1">
          <stop offset="0" stopColor="#8a5530" />
          <stop offset="0.35" stopColor="#e8c49a" />
          <stop offset="0.7" stopColor="#c98a5b" />
          <stop offset="1" stopColor="#7b4a2a" />
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2B1E16" stopOpacity="0.4" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("led")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8FD3FF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#8FD3FF" stopOpacity="0" />
        </radialGradient>
        <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>

      {/* floor shadows */}
      <ellipse cx={cx} cy={bottom + 8} rx="96" ry="14" fill={url("shadow")} />
      {glass && <ellipse cx="284" cy="480" rx="56" ry="8" fill={url("shadow")} />}

      {/* main body */}
      <path d={`M${L} ${cupEnd} V${bottom} A${rx} ${ry} 0 0 0 ${R} ${bottom} V${cupEnd} Z`} fill={url("body")} />
      <path d={`M${L} ${cupEnd} V${bottom} A${rx} ${ry} 0 0 0 ${R} ${bottom} V${cupEnd} Z`} fill={url("bodyV")} />

      {/* copper ring */}
      <path d={band(ringTop, ringBot)} fill={url("copper")} />
      <path d={arc(ringTop)} stroke="#f6d2b0" strokeOpacity="0.5" strokeWidth="0.8" />
      <path d={arc(ringBot)} stroke="#000" strokeOpacity="0.5" strokeWidth="1" />

      {/* power button + volt LED */}
      <circle cx={cx} cy="372" r="13" fill="#0c0b0a" stroke="#fff" strokeOpacity="0.14" />
      <circle cx={cx} cy="372" r="9" fill="#151310" />
      <path d={`M${cx} 366.5v5`} stroke="#B8ADA2" strokeWidth="1.4" strokeLinecap="round" />
      <path d={`M${cx - 3.6} 368.4a5 5 0 1 0 7.2 0`} stroke="#B8ADA2" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx={cx} cy="346" r="7" fill={url("led")} className="volt-blink" />
      <circle cx={cx} cy="346" r="1.8" fill="#8FD3FF" className="volt-blink" />

      {/* charging port */}
      <rect x={cx - 7} y="452" width="14" height="4" rx="2" fill="#000" stroke="#fff" strokeOpacity="0.12" strokeWidth="0.6" />

      {/* cup — matte base */}
      <path d={band(split, cupEnd)} fill={url("matte")} />
      <path d={arc(cupEnd)} stroke="#fff" strokeOpacity="0.1" strokeWidth="1" />

      {/* cup — transparent upper half */}
      <path d={band(top, split)} fill="#1a1512" fillOpacity="0.55" />
      <path d={band(top, split)} fill={url("glassBody")} />
      <path d={arc(split)} stroke="#fff" strokeOpacity="0.22" strokeWidth="0.8" />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="#0f0c0a" fillOpacity="0.8" stroke="#fff" strokeOpacity="0.38" strokeWidth="1" />
      <ellipse cx={cx} cy={top + 1} rx={rx - 6} ry={ry - 3} stroke="#fff" strokeOpacity="0.08" />

      {/* specular highlights */}
      <rect x={L + 16} y={top + 8} width="5" height={bottom - top - 16} rx="2.5" fill="#fff" fillOpacity="0.07" />
      <rect x={R - 15} y={cupEnd + 10} width="2" height={bottom - cupEnd - 24} rx="1" fill="#fff" fillOpacity="0.05" />

      {glass && (
        <g>
          {/* espresso */}
          <path d="M249.5 404 L257.6 466 Q258.6 472 265 472 L303 472 Q309.4 472 310.4 466 L318.5 404 Z" fill={url("espresso")} />
          <path d="M249.5 404 L251 415 L317 415 L318.5 404 Z" fill={url("crema")} opacity="0.95" />
          <ellipse cx="284" cy="404" rx="34.5" ry="5" fill="#e8c49a" />
          <ellipse cx="280" cy="403.4" rx="18" ry="2.2" fill="#f5dcbc" opacity="0.7" />
          {/* glass */}
          <path d="M244 372 L254.6 468 Q256 478 266 478 L302 478 Q312 478 313.4 468 L324 372" stroke="#5E4A3C" strokeOpacity="0.45" strokeWidth="1.2" fill="#fff" fillOpacity="0.3" />
          <ellipse cx="284" cy="372" rx="40" ry="6" stroke="#5E4A3C" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M251 382 L259 462" stroke="#fff" strokeOpacity="0.85" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M316 384 L311 440" stroke="#fff" strokeOpacity="0.12" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}

      {glass && steam && (
        <g className="steam" filter={url("blur")} stroke="#A88B76" strokeWidth="3.2" strokeLinecap="round">
          <path d="M272 360c-8-14 8-22 0-36s6-22 2-34" />
          <path d="M286 362c7-12-6-22 2-34s-4-20 3-32" />
          <path d="M298 360c-6-10 6-18 0-28" />
        </g>
      )}
    </svg>
  );
}
