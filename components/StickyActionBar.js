"use client";

import { PROJECT, SALES_PHONE_TEL, SALES_WHATSAPP } from "@/lib/projectData";

export default function StickyActionBar({ onBookVisit }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink-700/10 bg-ink-900 md:hidden">
      <a
        href={`tel:${SALES_PHONE_TEL}`}
        className="flex flex-col items-center gap-1 py-3 text-parchment"
      >
        <span aria-hidden>📞</span>
        <span className="text-[10px] uppercase tracking-widest2">Call</span>
      </a>
      <a
        href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(
          `Hi, I'm interested in ${PROJECT.name}. Please share more details.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-ink-700/40 py-3 text-parchment"
      >
        <span aria-hidden>💬</span>
        <span className="text-[10px] uppercase tracking-widest2">WhatsApp</span>
      </a>
      <button onClick={onBookVisit} className="flex flex-col items-center gap-1 py-3 text-brass-300">
        <span aria-hidden>📍</span>
        <span className="text-[10px] uppercase tracking-widest2">Site Visit</span>
      </button>
    </div>
  );
}
