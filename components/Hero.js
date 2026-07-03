"use client";

import Image from "next/image";
import { IMAGES, PROJECT, SALES_WHATSAPP } from "@/lib/projectData";

export default function Hero({ onEnquire, onBookVisit }) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink-900">
      <Image
        src={IMAGES.hero}
        alt="Whiteland Westin Residences — tower exterior at Sector 103, Gurugram"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-transparent to-ink-900/40" />

      <div className="section-pad relative z-10 w-full pb-16 pt-40 md:pb-24">
        <div className="mb-6 flex flex-wrap items-center gap-3 animate-fadeUp">
          <span className="eyebrow rounded-full border border-brass-400/40 px-4 py-1.5 text-brass-300">
            {PROJECT.tagline}
          </span>
          <span className="eyebrow rounded-full border border-parchment/20 px-4 py-1.5 text-parchment/70">
            By Marriott International × Whiteland
          </span>
        </div>

        <h1 className="max-w-3xl font-display text-5xl leading-[1.05] text-parchment sm:text-6xl md:text-7xl animate-fadeUp [animation-delay:120ms]">
          Wake up to
          <span className="block italic text-brass-300">Westin, at home.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-parchment/75 md:text-lg animate-fadeUp [animation-delay:220ms]">
          {PROJECT.configurations} residences from {PROJECT.sizeRange}, on {PROJECT.landArea} along
          Dwarka Expressway — every home fitted out to Westin&apos;s standard, every day run to
          Marriott&apos;s. Starting {PROJECT.startingPrice}.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fadeUp [animation-delay:320ms]">
          <button onClick={onEnquire} className="btn-primary">
            Get Today&apos;s Best Price
          </button>
          <button onClick={onBookVisit} className="btn-outline">
            Book a Site Visit
          </button>
          <a
            href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(
              `Hi, I'm interested in ${PROJECT.name}. Please share the price list and floor plans.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-parchment/80 underline decoration-brass-400/50 underline-offset-4 transition hover:text-brass-300"
          >
            or chat on WhatsApp →
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-parchment/15 pt-8 sm:grid-cols-4 animate-fadeUp [animation-delay:420ms]">
          {[
            ["Configurations", PROJECT.configurations],
            ["Sizes", "2,673–4,328 sq.ft."],
            ["Land Parcel", PROJECT.landArea],
            ["Possession", "2031"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[10px] uppercase tracking-widest2 text-parchment/50">{label}</dt>
              <dd className="mt-1.5 font-display text-lg text-parchment">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="absolute bottom-8 right-8 hidden flex-col items-center gap-2 text-parchment/50 md:flex">
        <span className="text-[10px] uppercase tracking-widest2 [writing-mode:vertical-rl]">Scroll</span>
        <span className="h-10 w-px animate-drift bg-gradient-to-b from-brass-400 to-transparent" />
      </div>
    </section>
  );
}
