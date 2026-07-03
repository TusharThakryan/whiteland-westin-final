"use client";

import { useState } from "react";
import Image from "next/image";
import { AMENITIES, AMENITY_GROUPS, IMAGES } from "@/lib/projectData";

const GALLERY = [IMAGES.amenity1, IMAGES.amenity2, IMAGES.exterior2, IMAGES.exterior3];

export default function Amenities() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? AMENITIES : AMENITIES.filter((a) => a.group === active);

  return (
    <section id="amenities" className="section-pad bg-parchment-soft py-24 md:py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">Resort-Style Living</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink-900 md:text-5xl">
            Over 100 amenities,
            <br />
            <span className="italic text-brass-500">one address.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-500">
            Set within a 1.75 lakh sq.ft. clubhouse — one of the largest in Delhi NCR — every
            amenity is maintained to Marriott&apos;s hospitality benchmark.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            <button
              onClick={() => setActive("All")}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest2 transition ${
                active === "All"
                  ? "border-brass-500 bg-brass-500 text-ink-900"
                  : "border-ink-700/15 text-ink-500 hover:border-brass-400"
              }`}
            >
              All
            </button>
            {AMENITY_GROUPS.map((g) => (
              <button
                key={g}
                onClick={() => setActive(g)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest2 transition ${
                  active === g
                    ? "border-brass-500 bg-brass-500 text-ink-900"
                    : "border-ink-700/15 text-ink-500 hover:border-brass-400"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {list.map((a) => (
              <li
                key={a.name}
                className="flex items-start gap-2.5 border-b border-ink-700/10 pb-3 text-sm text-ink-700"
              >
                <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-brass-500" />
                {a.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-7">
          {GALLERY.map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden rounded-sm ${
                i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"
              }`}
            >
              <Image
                src={src}
                alt="Whiteland Westin Residences amenity"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
