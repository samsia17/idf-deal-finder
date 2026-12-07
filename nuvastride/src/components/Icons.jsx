/* Thin line icon set — 24px grid, 1.5 stroke, currentColor. */
const P = {
  truck: <><path d="M3 6.5h10.5v9H3z" /><path d="M13.5 9.5h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.75" /><circle cx="17" cy="17.5" r="1.75" /></>,
  return: <><path d="M4 9h11a5 5 0 0 1 0 10H9" /><path d="M7.5 5.5 4 9l3.5 3.5" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><path d="M12 14.5v2" /></>,
  motion: <><path d="M3 12c2.5-5 5.5-5 9 0s6.5 5 9 0" /><circle cx="12" cy="12" r="1.25" /></>,
  remote: <><rect x="7.5" y="2.75" width="9" height="18.5" rx="3" /><circle cx="12" cy="15.5" r="1.75" /><path d="M10.25 7h.01M13.75 7h.01M10.25 10h.01M13.75 10h.01" strokeWidth="2.2" strokeLinecap="round" /></>,
  desk: <><path d="M2.5 8h19" /><path d="M4.5 8v12M19.5 8v12" /><path d="M8 20l1.5-4h5l1.5 4" /></>,
  gauge: <><path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0" /><path d="M12 13.5l4-4.5" /><circle cx="12" cy="13.5" r="1.25" /></>,
  display: <><rect x="3" y="5.5" width="18" height="11" rx="2.5" /><path d="M7 9.5v3M10 9.5v3M14 9.5h3v3h-3z" /><path d="M9 20h6" /></>,
  direction: <><path d="M4 9h14l-3.5-3.5" /><path d="M20 15H6l3.5 3.5" /></>,
  grip: <><rect x="5" y="3" width="14" height="18" rx="7" /><path d="M9.5 8h.01M14.5 8h.01M9.5 12h.01M14.5 12h.01M9.5 16h.01M14.5 16h.01" strokeWidth="2.2" strokeLinecap="round" /></>,
  layers: <><path d="M3 15.5h18" /><path d="M5 15.5V12h14v3.5" /><path d="M8 12V9.5h8V12" /><path d="M3 19.5h18" opacity=".5" /></>,
  cart: <><path d="M3 4h2.2l2.1 11h10.4l2-8H7" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  minus: <><path d="M5 12h14" /></>,
  check: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  dash: <><path d="M7 12h10" /></>,
  play: <><circle cx="12" cy="12" r="9" /><path d="M10.25 8.75v6.5l5-3.25z" /></>,
  arrow: <><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" /></>,
  chevron: <><path d="M6 9.5l6 6 6-6" /></>,
  bolt: <><path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z" /></>,
}

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.5, title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {P[name] || P.bolt}
    </svg>
  )
}

/** Monochrome payment-method placeholders (text badges — swap for official marks from your checkout provider). */
export function PaymentBadges({ items, light = false }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
      {items.map((p) => (
        <li
          key={p}
          className={`h-7 min-w-[52px] px-2.5 rounded-md inline-flex items-center justify-center font-mono text-[10px] uppercase tracking-[0.08em] border ${
            light ? 'border-black/15 text-paper-ink/70' : 'border-white/12 text-fg-2'
          }`}
        >
          {p}
        </li>
      ))}
    </ul>
  )
}
