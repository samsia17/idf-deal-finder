/* Thin line icons (1.5px stroke, 24px grid). Decorative: aria-hidden by default. */
const P = {
  heat: (
    <>
      <path d="M12 3c1.5 3-2.5 4.5-1 7.5.6 1.2 2 1.6 2.6.6.5-.9.2-2 .2-2 2.2 1.6 3.2 3.6 3.2 5.4A5 5 0 0 1 12 19.5a5 5 0 0 1-5-5c0-4 5-6.5 5-11.5Z" />
      <path d="M8 22h8" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
      <path d="m12 13 4-4.5" />
      <circle cx="12" cy="13.5" r="1.2" />
      <path d="M7 9.2 6 8.4M12 6.5V5.2M17 9.2l1-.8" />
    </>
  ),
  battery: (
    <>
      <rect x="3" y="7" width="16" height="10" rx="2.5" />
      <path d="M21 10.5v3" />
      <path d="m11.5 9-2 3.2h3l-2 2.8" />
    </>
  ),
  capsule: (
    <>
      <path d="M6 8h12l-1.6 9.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8L6 8Z" />
      <path d="M4.5 8h15" />
      <path d="M9 4.5h6L16 8H8l1-3.5Z" />
    </>
  ),
  grounds: (
    <>
      <ellipse cx="12" cy="12" rx="5" ry="7.5" transform="rotate(30 12 12)" />
      <path d="M9.2 17.2c2-1.6 2.4-3.4 2.2-5.4-.2-2 .6-3.8 2.6-5.2" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v4M15 3v4" />
      <path d="M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0V7Z" />
      <path d="M12 16v5" />
    </>
  ),
  car: (
    <>
      <path d="M4 15.5V12l2-4.5A2 2 0 0 1 7.8 6.3h8.4A2 2 0 0 1 18 7.5l2 4.5v3.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
      <path d="M4 12h16" />
      <circle cx="7.5" cy="14" r=".8" />
      <circle cx="16.5" cy="14" r=".8" />
      <path d="M6 16.5V19M18 16.5V19" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.8 7 9.5 4-1.7 7-5.2 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6.5h11v9H3z" />
      <path d="M14 9.5h3.6l3.4 3.4v2.6h-7" />
      <circle cx="7" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
    </>
  ),
  return: (
    <>
      <path d="M9 7 5 11l4 4" />
      <path d="M5 11h9.5a4.5 4.5 0 0 1 0 9H11" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M12 14.5v2" />
    </>
  ),
  cart: (
    <>
      <path d="M5 7h14l-1.3 10.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8L5 7Z" />
      <path d="M9 9.5V6a3 3 0 0 1 6 0v3.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  dash: <path d="M7 12h10" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />,
  bag: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  ),
  money: (
    <>
      <rect x="3" y="6.5" width="18" height="11" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6.5 9.5v.01M17.5 14.5v.01" />
    </>
  ),
  office: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M9 7.5h1.5M13.5 7.5H15M9 11h1.5M13.5 11H15M10.5 20.5V16h3v4.5" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18.5V6M3 14h18v4.5M21 14v-2.5a3 3 0 0 0-3-3h-7V14" />
      <circle cx="7" cy="10.5" r="1.8" />
    </>
  ),
  mountain: (
    <>
      <path d="m3 19.5 6.5-11 4 6.5 2-3 5.5 7.5H3Z" />
      <circle cx="17" cy="6" r="1.8" />
    </>
  ),
  cup: (
    <>
      <path d="M5 9h11v5.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" />
      <path d="M16 10.5h1.5a2.25 2.25 0 0 1 0 4.5H16M9 3.5c-.6 1 .6 1.8 0 3M12.5 3.5c-.6 1 .6 1.8 0 3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  plane: <path d="M10.5 4.5c0-1 .7-1.5 1.5-1.5s1.5.5 1.5 1.5V9l7 4.5v2l-7-2v4l2 1.5v1.5l-3.5-1-3.5 1v-1.5l2-1.5v-4l-7 2v-2l7-4.5V4.5Z" />,
  heart: <path d="M12 19.5s-7.5-4.4-7.5-9.7A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6c0 5.3-7.5 9.7-7.5 9.7Z" />,
  power: (
    <>
      <path d="M12 3.5v8" />
      <path d="M7 6.5a7 7 0 1 0 10 0" />
    </>
  ),
};

export default function Icon({ name, size = 24, className = "", strokeWidth = 1.5, label }) {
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
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {P[name]}
    </svg>
  );
}
