"use client";

import { PROJECT, SALES_PHONE_TEL, SALES_PHONE_DISPLAY, SALES_WHATSAPP } from "@/lib/projectData";

export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 left-6 z-50 hidden flex-col gap-4 md:bottom-8 md:left-8 md:flex">
      {/* Call */}
      <a
        href={`tel:${SALES_PHONE_TEL}`}
        aria-label={`Call our sales team at ${SALES_PHONE_DISPLAY}`}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brass-500 text-ink-900 shadow-brass transition hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full border border-brass-400 animate-pulseRing" />
        <PhoneIcon className="h-6 w-6" />
        <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-sm bg-ink-900 px-3 py-2 text-xs text-parchment opacity-0 shadow-panel transition group-hover:opacity-100">
          Call Now · {SALES_PHONE_DISPLAY}
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(
          `Hi, I'm interested in ${PROJECT.name}. Please share more details.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with our sales team on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-forest-500 text-parchment shadow-panel transition hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-sm bg-ink-900 px-3 py-2 text-xs text-parchment opacity-0 shadow-panel transition group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

function PhoneIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M6.6 10.8c1.3 2.6 3.4 4.6 6 6l2-2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.8c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2 2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.2-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4z" />
      <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.6 1.4 5.1L2 22l5-1.3c1.5.8 3.2 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3 .8.8-2.9-.2-.3C4 15.1 3.5 13.6 3.5 12 3.5 7.3 7.3 3.5 12 3.5S20.5 7.3 20.5 12 16.7 20.2 12 20.2z" />
    </svg>
  );
}
