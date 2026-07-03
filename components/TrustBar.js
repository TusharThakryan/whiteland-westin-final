const ITEMS = [
  { label: "RERA Registered", detail: "Nos. 65, 66 & 67 of 2024" },
  { label: "Zero-Debt Developer", detail: "Whiteland Corporation" },
  { label: "Marriott-Operated", detail: "Westin brand standard" },
  { label: "Zero Brokerage", detail: "Direct developer pricing" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-ink-700/10 bg-parchment-soft">
      <div className="section-pad grid grid-cols-2 divide-x divide-ink-700/10 py-8 md:grid-cols-4">
        {ITEMS.map((item, i) => (
          <div key={item.label} className={`px-4 text-center md:px-6 ${i >= 2 ? "mt-6 md:mt-0" : ""}`}>
            <p className="font-display text-sm text-ink-800 md:text-base">{item.label}</p>
            <p className="mt-1 text-xs text-stone">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
