"use client";

import { useState } from "react";
import { FAQS } from "@/lib/projectData";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section-pad bg-parchment py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="eyebrow">Good to Know</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink-900 md:text-5xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-14 divide-y divide-ink-700/10 border-t border-ink-700/10">
          {FAQS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg text-ink-900">{f.q}</span>
                  <span
                    className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border border-brass-300 text-brass-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden text-sm leading-relaxed text-ink-500">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
