/** CREMAVOLT wordmark + coffee-drop lightning mark. */
export function Mark({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2.5C9 6.6 6.2 10 6.2 13.6a5.8 5.8 0 0 0 11.6 0C17.8 10 15 6.6 12 2.5Z" stroke="#C98A5B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12.9 9 10 14h2.4l-1 4 3.2-5.4h-2.4l.7-3.6Z" fill="#8FD3FF" />
    </svg>
  );
}

export default function Wordmark({ className = "", withMark = true }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {withMark && <Mark />}
      <span className="font-display text-[15px] font-semibold text-fg" style={{ letterSpacing: "0.16em" }}>
        CREMAVOLT
      </span>
    </span>
  );
}
