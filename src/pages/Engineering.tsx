import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PreviewScene, { type PreviewConfig } from "@/three/PreviewScene";
import { hasWebGL } from "@/three/quality";
import { TechDiagram } from "@/components/TechDiagram";
import { Stat } from "@/components/Stat";
import { WebGLFallback } from "@/components/WebGLFallback";
import { useInView } from "@/hooks/useInView";
import { useReveal } from "@/hooks/useReveal";

interface Sec {
  id: string;
  n: string;
  title: string;
  kicker: string;
  body: string;
  kind: "aero" | "body" | "drive" | "suspension" | "interior" | "materials";
  stats: { value: number; unit: string; label: string; decimals?: number }[];
  preview: PreviewConfig;
  nodes: string;
}

const SECTIONS: Sec[] = [
  { id: "aero", n: "01", title: "Adaptive Aerodynamics", kicker: "Air, negotiated.", kind: "aero", body: "In ASTRAL lore the X-01 reads the wind and answers it: surfaces along the lower shell and rear assembly re-trim in milliseconds, trading drag for downforce as speed climbs.", stats: [{ value: 0.21, unit: "Cd", label: "Concept drag coefficient", decimals: 2 }, { value: 1100, unit: "kg", label: "Concept downforce" }], nodes: "Full vehicle", preview: { isolate: null, explode: 0, az: 1.1, r: 8.2, h: 1.1, target: [0, 0.55, 0] } },
  { id: "body", n: "02", title: "Titanium Composite Body", kicker: "Light as a rumour.", kind: "body", body: "The body shell is described as a woven titanium-carbon laminate over a honeycomb core. In the preview, the hood, glass, doors, roof and rear assembly lift away from the underbody tub.", stats: [{ value: 138, unit: "kg", label: "Concept body mass" }, { value: 42, unit: "%", label: "Concept stiffness gain" }], nodes: "Hood · doors · roof · rear · shell", preview: { isolate: ["hood", "windshield", "roof", "pillars", "doorL", "doorR", "rear", "shell", "chassis"], explode: 0.5, az: 0.9, r: 10.5, h: 3.0, target: [0, 0.8, 0] } },
  { id: "drive", n: "03", title: "Quantum Drive System", kicker: "Three motors, one thought.", kind: "drive", body: "The powertrain module at the nose is presented as the Quantum Drive: a fictional tri-motor architecture fed by a solid-state pack. The preview isolates it with the axle line and front wheels.", stats: [{ value: 1340, unit: "kW", label: "Concept peak output" }, { value: 1980, unit: "Nm", label: "Concept torque" }], nodes: "Powertrain module · axles", preview: { isolate: ["engine", "axles", "chassis", "wheelFL", "wheelFR"], explode: 1, az: 0.55, r: 6.4, h: 1.7, target: [0, 0.5, 2.2] } },
  { id: "suspension", n: "04", title: "Advanced Suspension Concept", kicker: "Four patches of contact.", kind: "suspension", body: "A wheel assembly here is four parts — rim, tire, brake disc and pad — hung from the axle line. The concept calls for active double-wishbone geometry with adaptive travel.", stats: [{ value: 38, unit: "mm", label: "Concept adaptive travel" }, { value: 4, unit: "×4", label: "Parts per wheel assembly" }], nodes: "Wheel assembly · axle line", preview: { isolate: ["wheelFL", "axles", "chassis"], explode: 1, az: 1.35, r: 5.4, h: 1.2, target: [1.8, 0.6, 0.9] } },
  { id: "interior", n: "05", title: "Interior Architecture", kicker: "A cockpit, not a cabin.", kind: "interior", body: "Dashboard, steering assembly, seats and cabin structure are modelled as separate layers. With the roof and glass removed, the preview looks down into the driver's space.", stats: [{ value: 2, unit: "seats", label: "Seating positions (front)" }, { value: 9.6, unit: "kg", label: "Concept mass per seat", decimals: 1 }], nodes: "Dash · steering · seats · floor", preview: { isolate: ["dash", "steering", "seats", "cabin", "pillars", "chassis"], explode: 0.35, az: 2.5, r: 6.2, h: 3.6, target: [0, 0.7, -0.2], fov: 38 } },
  { id: "materials", n: "06", title: "Future Materials", kicker: "Surfaces with memory.", kind: "materials", body: "Torched-graphite metallic paint with a clear-coat flake layer, transmissive glass and brushed hardware are rendered with physically-based materials. ASTRAL's fictional programme adds self-healing coatings.", stats: [{ value: 6, unit: "layers", label: "Concept coating stack" }, { value: 15, unit: "yr", label: "Concept coating life" }], nodes: "Full vehicle · surface", preview: { isolate: null, explode: 0, az: 0.55, r: 5.0, h: 0.95, target: [0.4, 0.6, 1.8], fov: 30 } },
];

export default function Engineering() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, "0px");
  const gl = hasWebGL();
  useReveal();

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(`sec-${s.id}`)!);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(els.indexOf(e.target as HTMLElement))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((e) => e && io.observe(e));
    return () => io.disconnect();
  }, []);

  const cfg = useMemo(() => SECTIONS[active].preview, [active]);

  return (
    <div className="pt-[72px]">
      <header className="container-x pb-16 pt-20 md:pt-28">
        <div className="t-eyebrow mb-6">Engineering · fictional brand-world data</div>
        <h1 className="t-display t-huge text-[#f1f5f8]">
          Engineered <span className="outline-text">beyond</span>
          <br />
          the brief.
        </h1>
        <p className="t-body mt-8 max-w-xl">Six chapters on how the ASTRAL X-01 is imagined. Every figure on this page is concept fiction written for the ASTRAL world — none of it is measured, certified or a claim about a real vehicle. The 3D previews show the real parts of the model.</p>
      </header>

      <div className="relative grid lg:grid-cols-[1.05fr_1fr]">
        {/* sticky 3D preview */}
        <div className="order-first lg:order-last">
          <div ref={stageRef} className="sticky top-[72px] z-10 h-[46svh] border-y hairline bg-[#05070b] lg:h-[calc(100svh-72px)] lg:border-y-0 lg:border-l">
            {gl ? <PreviewScene cfg={cfg} active={inView} /> : <WebGLFallback compact />}
            <div className="pointer-events-none absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8997a5]">
              <span className="text-[#a9eaff]">{SECTIONS[active].n}</span> / 06 — {SECTIONS[active].nodes}
            </div>
            <div className="absolute bottom-5 left-5 flex gap-2">
              {SECTIONS.map((s, i) => (
                <a key={s.id} href={`#/engineering`} onClick={(e) => { e.preventDefault(); document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }} aria-label={`Go to ${s.title}`} className={`h-px transition-all duration-500 ${i === active ? "w-10 bg-[#a9eaff]" : "w-5 bg-[#b7c4d0]/30 hover:bg-[#b7c4d0]"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* sections */}
        <div className="container-x lg:pr-12">
          {SECTIONS.map((s) => (
            <section key={s.id} id={`sec-${s.id}`} className="flex min-h-[90svh] flex-col justify-center border-t hairline py-20 first:border-t-0">
              <div data-reveal>
                <div className="t-eyebrow mb-5 flex items-center gap-3"><span className="text-[#a9eaff]">{s.n}</span><span className="h-px w-8 bg-[#b7c4d0]/30" />{s.kicker}</div>
                <h2 className="t-display t-xl text-[#e8eef3]">{s.title}</h2>
                <p className="t-body mt-6 max-w-lg">{s.body}</p>
              </div>
              <div className="mt-10 max-w-lg" data-reveal><TechDiagram kind={s.kind} /></div>
              <div className="mt-10 grid max-w-lg grid-cols-2 gap-8">
                {s.stats.map((st) => (<Stat key={st.label} {...st} />))}
              </div>
              <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8997a5]/80">Fictional concept data · 3D preview: {s.nodes}</p>
            </section>
          ))}
        </div>
      </div>

      <section className="border-t hairline bg-[#0a1018] py-24">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="t-display t-xl max-w-2xl text-[#e8eef3]">Now take it apart <span className="t-ice">yourself.</span></h2>
          <Link to="/machine" className="btn btn-solid">Open the machine <ArrowRight size={14} /></Link>
        </div>
      </section>
    </div>
  );
}
