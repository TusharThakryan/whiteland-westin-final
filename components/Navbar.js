"use client";

import { useEffect, useState } from "react";
import { SALES_PHONE_DISPLAY, SALES_PHONE_TEL } from "@/lib/projectData";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#highlights", label: "Highlights" },
  { href: "#amenities", label: "Amenities" },
  { href: "#residences", label: "Residences" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ onEnquire, onBookVisit }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-ink-900/95 backdrop-blur-md shadow-panel" : "bg-transparent"
      }`}
    >
      <div className="section-pad flex h-20 items-center justify-between">
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-display text-lg tracking-wide text-parchment">
            Whiteland <span className="text-brass-400 italic">Westin</span>
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-widest2 text-ink-200">
            Residences · Sector 103
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-widest2 text-parchment/80 transition hover:text-brass-400"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${SALES_PHONE_TEL}`}
            className="text-xs uppercase tracking-widest2 text-parchment/80 transition hover:text-brass-400"
          >
            {SALES_PHONE_DISPLAY}
          </a>
          <button onClick={onEnquire} className="btn-primary !px-5 !py-2.5 !text-xs">
            Enquire Now
          </button>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center text-parchment lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            <path d="M0 1H22" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 8H22" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 15H22" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-parchment/10 bg-ink-900/98 px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-5">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-widest2 text-parchment/90"
              >
                {l.label}
              </a>
            ))}
            <a href={`tel:${SALES_PHONE_TEL}`} className="text-sm text-brass-400">
              {SALES_PHONE_DISPLAY}
            </a>
            <div className="flex gap-3 pt-2">
              <button onClick={onEnquire} className="btn-primary flex-1 !text-xs">
                Enquire
              </button>
              <button onClick={onBookVisit} className="btn-outline flex-1 !text-xs !text-parchment">
                Site Visit
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
