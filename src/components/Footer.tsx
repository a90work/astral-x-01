import { Link } from "react-router-dom";
import { Wordmark } from "./Logo";
import { LINKS } from "./Nav";
import { isLite, reducedMotion, setMotionPreference, setQualityPreference, tier } from "@/three/quality";

export function Footer() {
  return (
    <footer className="relative border-t hairline bg-[#05070b] pt-20 pb-10">
      <div className="container-x grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="t-display t-lg mt-10 max-w-md text-[#e8eef3]">
            Engineering the <span className="t-ice">impossible.</span>
          </p>
          <p className="t-body mt-6 max-w-sm">ASTRAL is a fictional marque founded in 2089. The X-01 is a concept: every specification on this site is brand-world fiction.</p>
        </div>
        <div>
          <div className="t-eyebrow mb-6">Navigate</div>
          <ul className="space-y-3">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-[#b7c4d0] transition-colors hover:text-[#a9eaff]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="t-eyebrow mb-6">Experience</div>
          <div className="flex flex-col items-start gap-3">
            <button className="btn btn-sm" data-active={reducedMotion} onClick={() => setMotionPreference(!reducedMotion)} aria-pressed={reducedMotion}>
              Reduced motion: {reducedMotion ? "On" : "Off"}
            </button>
            <button className="btn btn-sm" data-active={isLite} onClick={() => setQualityPreference(isLite ? "auto" : "low")} aria-pressed={isLite}>
              Graphics: {isLite ? "Lite" : `Auto · ${tier}`}
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8997a5]">Sound: none — no audio is shipped</p>
          </div>
        </div>
      </div>
      <div className="container-x mt-16 flex flex-col gap-3 border-t hairline pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8997a5] md:flex-row md:justify-between">
        <span>© 2089 ASTRAL Motor Works — fictional</span>
        <span>
          3D model: “Car Concept” by Eric Chadwick / Darmstadt Graphics Group, CC BY 4.0 — modified
        </span>
      </div>
    </footer>
  );
}
