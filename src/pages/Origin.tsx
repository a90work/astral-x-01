import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { img } from "@/assets/gallery";
import { useReveal } from "@/hooks/useReveal";

const TIMELINE = [
  { y: "2089", t: "The first sketch", d: "Three engineers and a designer, a borrowed wind tunnel in the Atacama, and a single sentence on the wall: build the car the horizon would choose." },
  { y: "2091", t: "The Quantum Drive study", d: "A tri-motor architecture is drawn up on paper. It does not yet exist, and that is the point." },
  { y: "2093", t: "Clay under the dome", d: "The X-01 silhouette is frozen: low, wide, and finished with a floating roof." },
  { y: "2096", t: "First light", d: "The graphite shell is unveiled in near-total darkness, lit only by its own headlight blades." },
  { y: "2099", t: "Beyond", d: "The marque announces its next horizon: a machine proven for places without roads." },
];

const PRINCIPLES = [
  { n: "01", t: "Subtract until it sings", d: "Every line must earn its place. What remains is held in tension." },
  { n: "02", t: "Honest materials", d: "Titanium looks like titanium. Glass shows what is behind it." },
  { n: "03", t: "Performance is a feeling", d: "Numbers matter only when they change how it feels to move." },
  { n: "04", t: "Designed to be disassembled", d: "A great machine can be taken apart and understood — and put back." },
];

export default function Origin() {
  useReveal();
  return (
    <div className="pt-[72px]">
      {/* intro */}
      <section className="relative isolate overflow-hidden">
        <img src={img("space")} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#05070b]/40 via-[#05070b]/70 to-[#05070b]" />
        <div className="container-x flex min-h-[86svh] flex-col justify-end pb-20 pt-32">
          <div className="t-eyebrow mb-6">Our origin · 2089</div>
          <h1 className="t-display t-huge text-[#f1f5f8]">
            Born where
            <br />
            the road <span className="outline-text">ends.</span>
          </h1>
          <p className="t-body mt-8 max-w-xl">ASTRAL is a fictional marque from a fictional 2089 — a thought experiment about what a hypercar might become if no one told it where to stop.</p>
        </div>
      </section>

      {/* founding story */}
      <section className="container-x grid gap-14 border-t hairline py-28 md:grid-cols-[0.8fr_1.2fr] md:py-40">
        <div data-reveal>
          <div className="t-eyebrow mb-5">The founding story</div>
          <h2 className="t-display t-xl text-[#e8eef3]">A sentence on a wall.</h2>
        </div>
        <div className="space-y-6" data-reveal>
          <p className="t-body">In 2089, in a rented hangar at the edge of a salt flat, a handful of engineers set out to answer one question: what would a car look like if it were designed from the horizon backwards?</p>
          <p className="t-body">They had no factory, no brand and no customers. They had a wind tunnel for four hours a week and a rule: nothing on the car without a reason. The result was the X-01 — a body drawn in one gesture, a drivetrain imagined as three motors acting as one, and a promise to show every part honestly.</p>
          <p className="t-body text-[#8997a5]/80">This story is fiction written for the ASTRAL concept. No real company, person or event is depicted.</p>
        </div>
      </section>

      {/* philosophy image band */}
      <section className="relative isolate overflow-hidden border-y hairline">
        <img src={img("night")} alt="ASTRAL X-01 at night" loading="lazy" className="h-[70svh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070b]/90 via-[#05070b]/30 to-transparent" />
        <div className="container-x absolute inset-0 flex flex-col justify-center" data-reveal>
          <div className="t-eyebrow mb-5">Philosophy</div>
          <p className="t-display t-lg max-w-2xl text-[#e8eef3]">We do not chase the horizon. We <span className="t-ice">redraw it.</span></p>
        </div>
      </section>

      {/* design principles */}
      <section className="container-x py-28 md:py-40">
        <div className="mb-14 flex items-end justify-between" data-reveal>
          <h2 className="t-display t-xl text-[#e8eef3]">Design principles</h2>
          <span className="t-eyebrow hidden md:block">Four rules</span>
        </div>
        <div className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <div key={p.n} className="border-b border-r hairline p-7 transition-colors duration-700 hover:bg-[#a9eaff]/[0.04] md:p-9" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#a9eaff]">{p.n}</div>
              <h3 className="t-display mt-16 text-2xl text-[#e8eef3]">{p.t}</h3>
              <p className="t-body mt-4 text-sm">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="border-t hairline bg-[#0a1018] py-28 md:py-40">
        <div className="container-x grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal className="md:sticky md:top-32 md:self-start">
            <div className="t-eyebrow mb-5">Timeline · fictional</div>
            <h2 className="t-display t-xl text-[#e8eef3]">Ten years, one car.</h2>
          </div>
          <ol className="relative border-l hairline pl-8 md:pl-12">
            {TIMELINE.map((e, i) => (
              <li key={e.y} className="relative pb-16 last:pb-0" data-reveal style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full border border-[#a9eaff] bg-[#0a1018] md:-left-[53px]" />
                <div className="font-display text-5xl tracking-tight text-[#a9eaff]/90 md:text-6xl">{e.y}</div>
                <h3 className="mt-4 font-display text-xl uppercase tracking-tight text-[#e8eef3]">{e.t}</h3>
                <p className="t-body mt-3 max-w-md">{e.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* future vision */}
      <section className="relative isolate overflow-hidden">
        <img src={img("rear")} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05070b] via-[#05070b]/70 to-[#05070b]" />
        <div className="container-x py-32 text-center md:py-48" data-reveal>
          <div className="t-eyebrow mb-6">Future vision</div>
          <h2 className="t-display t-xl mx-auto max-w-4xl text-[#f1f5f8]">A machine for the places <span className="t-ice">roads have not reached.</span></h2>
          <div className="mt-12 flex justify-center gap-4">
            <Link to="/machine" className="btn btn-solid">Meet the X-01 <ArrowRight size={14} /></Link>
            <Link to="/gallery" className="btn">Gallery</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
