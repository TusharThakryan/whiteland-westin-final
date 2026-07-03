"use client";

import { useState } from "react";
import { LOCATION_POINTS } from "@/lib/projectData";

function polarToXY(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export default function Location() {
  const [hovered, setHovered] = useState(null);
  const cx = 200;
  const cy = 200;
  const r = 150;

  return (
    <section id="location" className="bg-ink-900 py-24 md:py-32">
      <div className="section-pad grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">On Dwarka Expressway</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-parchment md:text-5xl">
            Minutes from
            <br />
            <span className="italic text-brass-300">everywhere that matters.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-parchment/60">
            Sector 103 sits at the meeting point of NH-48, IGI Airport and the upcoming
            Diplomatic Enclave II — hover a point on the dial to see drive times.
          </p>

          <ul className="mt-10 space-y-3">
            {LOCATION_POINTS.map((p) => (
              <li
                key={p.label}
                onMouseEnter={() => setHovered(p.label)}
                onMouseLeave={() => setHovered(null)}
                className={`flex items-center justify-between rounded-sm border px-4 py-3 text-sm transition ${
                  hovered === p.label
                    ? "border-brass-400 bg-ink-800 text-brass-300"
                    : "border-parchment/10 text-parchment/70"
                }`}
              >
                <span>{p.label}</span>
                <span className="font-display">{p.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center lg:col-span-7">
          <svg viewBox="0 0 400 400" className="w-full max-w-md">
            <circle cx={cx} cy={cy} r={150} fill="none" stroke="#B4884A" strokeOpacity="0.15" />
            <circle cx={cx} cy={cy} r={100} fill="none" stroke="#B4884A" strokeOpacity="0.15" />
            <circle cx={cx} cy={cy} r={50} fill="none" stroke="#B4884A" strokeOpacity="0.15" />

            {/* pulse rings around the project pin */}
            <circle cx={cx} cy={cy} r="10" fill="none" stroke="#B4884A" strokeWidth="1.5" className="origin-center animate-pulseRing" />
            <circle cx={cx} cy={cy} r={9} fill="#B4884A" />
            <circle cx={cx} cy={cy} r={4} fill="#0C110D" />

            {LOCATION_POINTS.map((p) => {
              const { x, y } = polarToXY(cx, cy, r, p.angle);
              const isActive = hovered === p.label;
              return (
                <g
                  key={p.label}
                  onMouseEnter={() => setHovered(p.label)}
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-pointer"
                >
                  <line
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke="#B4884A"
                    strokeOpacity={isActive ? 0.8 : 0.25}
                    strokeWidth={isActive ? 1.5 : 1}
                  />
                  <circle cx={x} cy={y} r={isActive ? 7 : 5} fill={isActive ? "#D3A968" : "#F2EEE4"} fillOpacity={isActive ? 1 : 0.6} />
                  <text
                    x={x}
                    y={y - 14}
                    textAnchor="middle"
                    fontSize="10"
                    fill={isActive ? "#D3A968" : "#F2EEE4"}
                    fillOpacity={isActive ? 1 : 0.5}
                    className="uppercase tracking-widest"
                  >
                    {p.time}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
