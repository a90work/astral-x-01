import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { buildStoryTimeline, CHAPTERS, createStoryState, LAST } from "@/animation/storyTimeline";
import HomeScene, { type LabelSpec } from "@/three/HomeScene";
import { hasWebGL, reducedMotion } from "@/three/quality";
import { StoryChapters } from "@/components/StoryChapters";
import { WebGLFallback } from "@/components/WebGLFallback";
import { Stat } from "@/components/Stat";
import { useInView } from "@/hooks/useInView";
import { useReady } from "@/hooks/useReady";
import { useReveal } from "@/hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

const SCENES = [
  { from: 0, name: "The Awakening" },
  { from: 1.35, name: "The Reveal" },
  { from: 3.3, name: "Exploded View" },
  { from: 5.0, name: "Engineering" },
  { from: 6.4, name: "Reassembly" },
  { from: 7.4, name: "Beyond" },
];

const LABELS: (LabelSpec & { text: string; sub: string })[] = [
  { id: "hood", from: 3.9, to: 5.0, text: "Hood assembly", sub: "Grille · inner skins · headlights" },
  { id: "doorL", from: 4.2, to: 5.5, text: "Door assembly", sub: "Skins · glass · mirror · cards" },
  { id: "rear", from: 4.0, to: 5.0, text: "Rear assembly", sub: "Hatch · glass · tail lights" },
  { id: "engine", from: 4.9, to: 6.1, text: "Powertrain module", sub: "Quantum Drive · concept" },
  { id: "axles", from: 5.1, to: 6.4, text: "Axle & suspension line", sub: "Active double-wishbone · concept" },
  { id: "wheelFL", from: 5.5, to: 6.6, text: "Wheel assembly", sub: "Rim · disc · pad · tire" },
];

export default function Home() {
  const state = useMemo(createStoryState, []);
  const storyRef = useRef<HTMLDivElement>(null);
  const labelEls = useRef<(HTMLElement | null)[]>([]);
  const [scene, setScene] = useState(0);
  const inView = useInView(storyRef, "0px");
  const ready = useReady();
  const gl = hasWebGL();
  useReveal();

  useLayoutEffect(() => {
    if (!gl) return;
    const ctx = gsap.context(() => {
      const tl = buildStoryTimeline(state);
      ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: reducedMotion ? true : 1.0,
        animation: tl,
        onUpdate: (self) => {
          state.u = self.progress * LAST;
          let idx = 0;
          SCENES.forEach((s, i) => state.u >= s.from && (idx = i));
          setScene((p) => (p === idx ? p : idx));
        },
      });
      gsap.utils.toArray<HTMLElement>(".chapter").forEach((sec) => {
        const copy = sec.querySelector(".chapter-copy");
        ScrollTrigger.create({ trigger: sec, start: "top 62%", end: "bottom 38%", toggleClass: { targets: copy!, className: "on" } });
      });
    }, storyRef);
    const r = () => ScrollTrigger.refresh();
    const id = setTimeout(r, 400);
    return () => {
      clearTimeout(id);
      ctx.revert();
    };
  }, [state, gl]);

  // intro: the car begins to glimmer out of the dark as soon as the loader finishes
  useEffect(() => {
    if (!ready) return;
    const t = gsap.to(state, { intro: 1, duration: reducedMotion ? 0.01 : 4, delay: 0.5, ease: "power2.out" });
    return () => {
      t.kill();
    };
  }, [ready, state]);

  const next = () => window.scrollTo({ top: window.innerHeight * 1.0, behavior: reducedMotion ? "auto" : "smooth" });

  return (
    <div>
      {/* THE STORY */}
      <div ref={storyRef} className="relative" style={{ height: `${CHAPTERS * 100}vh` }}>
        <div className="sticky top-0 z-0 h-screen w-full overflow-hidden bg-[#05070b]">
          {gl ? <HomeScene state={state} labels={LABELS} labelEls={labelEls} active={inView} /> : <WebGLFallback />}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,7,11,0.75)_100%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05070b]/70 to-transparent md:hidden" />

          {/* technical labels, anchored to real part positions */}
          {gl &&
            LABELS.map((l, i) => (
              <div key={l.id} ref={(el) => { labelEls.current[i] = el; }} className="pointer-events-none absolute left-0 top-0 z-10 opacity-0 will-change-transform">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#a9eaff]/60" />
                    <span className="relative h-2.5 w-2.5 rounded-full border border-[#a9eaff] bg-[#05070b]" />
                  </span>
                  <span className="h-px w-8 bg-[#a9eaff]/60 md:w-14" />
                  <span className="glass px-3 py-2">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#e8eef3]">{l.text}</span>
                    <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-[#8997a5] md:block">{l.sub}</span>
                  </span>
                </div>
              </div>
            ))}

          {/* HUD */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden items-end justify-between pb-8 md:flex container-x">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8997a5]">
              <span className="text-[#a9eaff]">Scene {String(scene + 1).padStart(2, "0")}</span> / 06 — {SCENES[scene].name}
            </div>
            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#8997a5]">
              Scroll
              <span className="scroll-cue relative block h-10 w-px overflow-hidden bg-[#b7c4d0]/20" />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-10 pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <StoryChapters onNext={next} />
        </div>
      </div>

      {/* PERFORMANCE */}
      <section className="relative border-t hairline bg-[#05070b] py-28 md:py-40">
        <div className="container-x">
          <div className="grid gap-14 md:grid-cols-[1fr_1.4fr]">
            <div data-reveal>
              <div className="t-eyebrow mb-6">Performance · concept targets</div>
              <h2 className="t-display t-xl text-[#e8eef3]">
                The numbers
                <br />
                of a <span className="t-ice">future</span>
                <br />
                machine.
              </h2>
              <p className="t-body mt-8 max-w-sm">All figures are fictional brand-world targets for the ASTRAL X-01 concept. They are not measurements and not claims about any real vehicle.</p>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              <div data-reveal style={{ "--d": "0ms" } as React.CSSProperties}><Stat value={1.9} decimals={1} unit="s" label="0–100 km/h" /></div>
              <div data-reveal style={{ "--d": "80ms" } as React.CSSProperties}><Stat value={480} unit="km/h" label="Top speed" /></div>
              <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties}><Stat value={1340} unit="kW" label="Peak output" /></div>
              <div data-reveal style={{ "--d": "240ms" } as React.CSSProperties}><Stat value={1180} unit="kg" label="Concept mass" /></div>
              <div data-reveal style={{ "--d": "320ms" } as React.CSSProperties}><Stat value={780} unit="km" label="Concept range" /></div>
              <div data-reveal style={{ "--d": "400ms" } as React.CSSProperties}><Stat value={1100} unit="kg" label="Downforce @ 300 km/h" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t hairline bg-[#0a1018] py-28 md:py-36">
        <div aria-hidden className="absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(169,234,255,0.12),transparent_65%)]" />
        <div className="container-x relative grid items-end gap-10 md:grid-cols-[1.6fr_1fr]">
          <h2 className="t-display t-xl text-[#e8eef3]" data-reveal>
            Hold it in <span className="outline-text">your hands.</span>
            <br />
            Turn it. Take it apart.
          </h2>
          <div className="flex flex-col items-start gap-4" data-reveal>
            <p className="t-body">Open the interactive machine: rotate 360°, explode the car, select any component, read its story.</p>
            <Link to="/machine" className="btn btn-solid">
              The Machine <ArrowRight size={14} />
            </Link>
            <Link to="/gallery" className="btn">
              Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
