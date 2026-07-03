import { HIGHLIGHTS } from "@/lib/projectData";

export default function Highlights() {
  return (
    <section id="highlights" className="bg-ink-900 py-24 md:py-32">
      <div className="section-pad">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Project Highlights</span>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-parchment md:text-5xl">
              What sets it apart
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-parchment/60">
            Six reasons investors and end-users alike are placing Whiteland Westin Residences
            at the top of their Gurugram shortlist.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-parchment/10 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.title} className="group relative bg-ink-900 p-8 transition duration-500 hover:bg-ink-800">
              <span className="font-display text-sm text-brass-500/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-xl text-parchment">{h.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-parchment/55">{h.body}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-brass-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
