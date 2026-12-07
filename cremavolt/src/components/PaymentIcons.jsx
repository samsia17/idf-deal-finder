import data from "../lib/content";

/* Monochrome payment method placeholders. Replace with official marks from each
   network's brand center once your payment processor confirms the accepted methods. */
export default function PaymentIcons({ className = "", tone = "dark" }) {
  const pill =
    tone === "dark"
      ? "border-white/15 text-fg2"
      : "border-ink/15 text-ink/70";
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Accepted payment methods (placeholder)">
      {data.payments.map((p) => (
        <li key={p} className={`rounded-md border px-2 py-1 font-mono text-[10px] uppercase ${pill}`} style={{ letterSpacing: "0.08em" }}>
          {p}
        </li>
      ))}
    </ul>
  );
}
