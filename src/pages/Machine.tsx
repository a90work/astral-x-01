import { useRef, useState } from "react";
import { Box, Boxes, Compass, RotateCw, X } from "lucide-react";
import MachineScene, { type MachineApi } from "@/three/MachineScene";
import { COMPONENTS, type Category } from "@/config/vehicle";
import { hasWebGL } from "@/three/quality";
import { WebGLFallback } from "@/components/WebGLFallback";

const CATS: Category[] = ["Body", "Powertrain", "Running gear", "Interior"];

export default function Machine() {
  const api = useRef<MachineApi>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [exploded, setExploded] = useState(false);
  const [auto, setAuto] = useState(true);
  const [prog, setProg] = useState(0);
  const comp = COMPONENTS.find((c) => c.id === sel) ?? null;

  const pick = (id: string | null) => {
    setSel(id);
    setAuto(false);
    api.current?.focus(id);
  };
  const toggle = (on: boolean) => {
    setExploded(on);
    api.current?.setExploded(on);
  };
  const complete = () => {
    setSel(null);
    api.current?.focus(null);
  };

  return (
    <div className="pt-[72px]">
      <div className="grid lg:h-[calc(100svh-72px)] lg:grid-cols-[1fr_390px]">
        {/* viewport */}
        <div className="relative h-[62svh] min-h-[380px] overflow-hidden bg-[#05070b] lg:h-full">
          {hasWebGL() ? (
            <MachineScene apiRef={api} selected={sel} onPick={pick} autoRotate={auto} onInteract={() => setAuto(false)} onExplodeChange={setProg} />
          ) : (
            <WebGLFallback compact />
          )}
          <div className="pointer-events-none absolute left-0 top-0 p-5 md:p-8">
            <div className="t-eyebrow mb-3">The Machine · interactive</div>
            <h1 className="t-display t-lg text-[#e8eef3]">ASTRAL X-01</h1>
            <p className="mt-3 hidden max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-[#8997a5] md:block">Drag to rotate 360° · scroll / pinch to zoom · click any part</p>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 md:bottom-6 md:left-8">
            <button className="btn btn-sm" data-active={!exploded} onClick={() => toggle(false)} aria-pressed={!exploded}>
              <Box size={13} /> Assemble
            </button>
            <button className="btn btn-sm" data-active={exploded} onClick={() => toggle(true)} aria-pressed={exploded}>
              <Boxes size={13} /> Exploded view
            </button>
            <button className="btn btn-sm" onClick={() => { api.current?.resetCamera(); setSel(null); }}>
              <Compass size={13} /> Reset camera
            </button>
            <button className="btn btn-sm" data-active={auto} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
              <RotateCw size={13} /> Auto-rotate
            </button>
            <span className="ml-auto hidden font-mono text-[10px] tracking-[0.2em] text-[#8997a5] md:block">EXPLODE {Math.round(prog * 100).toString().padStart(3, "0")}%</span>
          </div>
        </div>

        {/* panel */}
        <aside className="glass border-0 border-l hairline lg:h-full lg:overflow-y-auto" aria-label="Components">
          {comp ? (
            <div className="page-enter border-b hairline p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="t-eyebrow mb-2 text-[#a9eaff]">{comp.category}</div>
                  <h2 className="t-display text-3xl text-[#e8eef3]">{comp.label}</h2>
                </div>
                <button onClick={complete} aria-label="Close panel" className="p-1 text-[#8997a5] hover:text-white"><X size={18} /></button>
              </div>
              <p className="t-body mt-4">{comp.desc}</p>
              <dl className="mt-5">
                {comp.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-t hairline py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                    <dt className="text-[#8997a5]">{k}</dt>
                    <dd className="text-right text-[#e8eef3]">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex gap-3">
                <button className="btn btn-sm" onClick={() => api.current?.focus(comp.id)}>Focus</button>
                <button className="btn btn-sm btn-solid" onClick={complete}>Complete vehicle</button>
              </div>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8997a5]/80">Specifications are fictional brand-world concept data.</p>
            </div>
          ) : (
            <div className="border-b hairline p-6">
              <div className="t-eyebrow mb-2">Select a component</div>
              <p className="t-body">Every part below is a real, separate node of the 3D model. Pick one to focus the camera and read its details.</p>
            </div>
          )}
          <div className="p-6 pb-10">
            {CATS.map((cat) => (
              <div key={cat} className="mb-6">
                <div className="t-eyebrow mb-3">{cat}</div>
                <ul>
                  {COMPONENTS.filter((c) => c.category === cat).map((c) => (
                    <li key={c.id}>
                      <button
                        onClick={() => pick(c.id)}
                        aria-pressed={sel === c.id}
                        className={`flex w-full items-center justify-between border-t hairline py-3 text-left text-sm transition-colors ${sel === c.id ? "text-[#a9eaff]" : "text-[#b7c4d0] hover:text-white"}`}
                      >
                        {c.label}
                        <span className={`h-1.5 w-1.5 rounded-full transition-all ${sel === c.id ? "bg-[#a9eaff] shadow-[0_0_10px_#a9eaff]" : "bg-[#b7c4d0]/25"}`} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
