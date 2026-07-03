import { PROJECT, SALES_EMAIL, SALES_PHONE_DISPLAY } from "@/lib/projectData";

export default function Footer() {
  return (
    <footer className="bg-ink-900 pt-16 text-parchment/60">
      <div className="section-pad grid grid-cols-1 gap-10 border-b border-parchment/10 pb-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-lg text-parchment">
            Whiteland <span className="italic text-brass-400">Westin</span> Residences
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            {PROJECT.location}. An independent informational website for prospective buyers of
            Whiteland Westin Residences — not the official Whiteland Corporation or Marriott
            International site.
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">Contact</p>
          <p className="mt-3 text-sm">{SALES_PHONE_DISPLAY}</p>
          <p className="mt-1 text-sm">{SALES_EMAIL}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">Compliance</p>
          <p className="mt-3 text-sm">{PROJECT.rera}</p>
          <p className="mt-1 text-sm">{PROJECT.status}</p>
        </div>
      </div>
      <div className="section-pad flex flex-col gap-3 py-6 text-xs text-parchment/30 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Whiteland Westin Residences. All imagery and information sourced for illustrative purposes.</p>
        <p>*Prices, sizes and possession dates are indicative and subject to change. This is not an offer, terms of sale, or investment advice.</p>
      </div>
    </footer>
  );
}
