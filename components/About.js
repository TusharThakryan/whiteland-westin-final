import Image from "next/image";
import { IMAGES, PROJECT } from "@/lib/projectData";

export default function About() {
  return (
    <section id="about" className="section-pad bg-parchment py-24 md:py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <span className="eyebrow">The Address</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink-900 md:text-5xl">
            A hotel brand,
            <br />
            <span className="italic text-brass-500">built as a home.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-500">
            Whiteland Corporation built {PROJECT.name} together with Marriott International —
            {" "}{PROJECT.landArea} on Dwarka Expressway, rising as {PROJECT.towers}, among the
            tallest residential addresses in Gurugram. This is a purely residential development
            where Marriott manages operations from day one, not just the amenities.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Every one of the {PROJECT.configurations} homes — {PROJECT.sizeRange} — is delivered
            to the Westin fit-out standard. Residents draw on a {PROJECT.clubhouse}, a spa, a
            private theatre and over 100 lifestyle amenities, maintained to Marriott&apos;s
            international hospitality benchmark.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-ink-700/10 pt-8">
            <div>
              <p className="font-display text-3xl text-ink-900">{PROJECT.landArea}</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-stone">Master Plan</p>
            </div>
            <div>
              <p className="font-display text-3xl text-ink-900">G+49</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-stone">Tower Height</p>
            </div>
            <div>
              <p className="font-display text-3xl text-ink-900">100+</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-stone">Lifestyle Amenities</p>
            </div>
            <div>
              <p className="font-display text-3xl text-ink-900">2031</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-stone">Possession</p>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm md:aspect-[16/11]">
            <Image
              src={IMAGES.exterior1}
              alt="Whiteland Westin Residences master-planned towers"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-6 hidden w-64 rounded-sm border border-brass-200 bg-ink-900 p-6 shadow-panel sm:block">
            <p className="font-display text-2xl italic text-brass-300">&quot;Every unit, not just the lobby.&quot;</p>
            <p className="mt-2 text-xs text-parchment/60">Westin fit-out standard, applied across all residences.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
