"use client";

import Image from "next/image";
import { FLOOR_PLANS, PROJECT } from "@/lib/projectData";

export default function FloorPlans({ onRequestPlan }) {
  return (
    <section id="residences" className="bg-ink-900 py-24 md:py-32">
      <div className="section-pad">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Residences</span>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-parchment md:text-5xl">
              3 &amp; 4 BHK, built for how you actually live
            </h2>
          </div>
          <button onClick={onRequestPlan} className="btn-outline">
            Get Full Floor Plan Set
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {FLOOR_PLANS.map((fp) => (
            <div key={fp.type} className="group overflow-hidden rounded-sm border border-parchment/10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={fp.image}
                  alt={`${fp.type} at Whiteland Westin Residences`}
                  fill
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
              </div>
              <div className="flex items-center justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl text-parchment">{fp.type}</h3>
                  <p className="mt-1 text-sm text-parchment/55">{fp.size}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">Starting</p>
                  <p className="font-display text-2xl text-brass-300">{fp.price}</p>
                </div>
              </div>
              <button
                onClick={onRequestPlan}
                className="w-full border-t border-parchment/10 py-4 text-xs uppercase tracking-widest2 text-parchment/70 transition hover:bg-ink-800 hover:text-brass-300"
              >
                Request {fp.type} Layout →
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-parchment/10 md:grid-cols-3">
          {[
            ["Payment Plan", PROJECT.paymentPlan],
            ["RERA", PROJECT.rera],
            ["Status", `${PROJECT.status} · Possession ${PROJECT.possession.split(" ")[0]}`],
          ].map(([label, value]) => (
            <div key={label} className="bg-ink-900 p-6">
              <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">{label}</p>
              <p className="mt-2 text-sm text-parchment/80">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
