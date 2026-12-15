import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { img } from "@/assets/gallery";
import { useReveal } from "@/hooks/useReveal";

const SHOTS = [
  { id: "front", title: "Front view", cap: "The nose, lit from above. Headlight blades cut into the surface.", span: "md:col-span-8" },
  { id: "side", title: "Side profile", cap: "One uninterrupted line from nose to tail.", span: "md:col-span-4" },
  { id: "rear", title: "Rear view", cap: "Single-blade tail signature and floating roof.", span: "md:col-span-5" },
  { id: "interior", title: "Interior", cap: "Cockpit seen from above with roof and glass removed.", span: "md:col-span-7" },
  { id: "wheel", title: "Wheel details", cap: "Rim, tire, brake disc and pad — four separate parts.", span: "md:col-span-6" },
  { id: "materials", title: "Body materials", cap: "Torched-graphite metallic with a clear-coat flake layer.", span: "md:col-span-6" },
  { id: "night", title: "Night environment", cap: "Low light. The car answers with its own.", span: "md:col-span-7" },
  { id: "space", title: "Space environment", cap: "Beyond the atmosphere, under a procedural planet.", span: "md:col-span-5" },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useReveal();

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + SHOTS.length) % SHOTS.length)), []);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      opener.current?.focus();
    };
  }, [open, step]);

  return (
    <div className="pt-[72px]">
      <header className="container-x pb-14 pt-20 md:pt-28">
        <div className="t-eyebrow mb-6">Gallery · 8 stills</div>
        <h1 className="t-display t-huge text-[#f1f5f8]">
          Seen in <span className="outline-text">every</span> light.
        </h1>
        <p className="t-body mt-8 max-w-xl">Every frame is a real-time render of the ASTRAL X-01 model used on this site — captured from the same scene, lighting and materials, not stock photography.</p>
      </header>

      <div className="container-x grid gap-4 pb-28 md:grid-cols-12 md:gap-5">
        {SHOTS.map((s, i) => (
          <figure key={s.id} className={`group relative overflow-hidden border hairline bg-[#0a1018] ${s.span}`} data-reveal style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}>
            <button
              className="block w-full text-left"
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
              aria-label={`Open ${s.title} in lightbox`}
            >
              <div className="aspect-[16/10] overflow-hidden md:aspect-auto md:h-[min(46vw,520px)]">
                <img src={img(s.id)} alt={`ASTRAL X-01 — ${s.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-cine)] group-hover:scale-[1.045]" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#05070b]/90 via-[#05070b]/40 to-transparent p-4 md:p-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a9eaff]">{String(i + 1).padStart(2, "0")}</div>
                  <div className="font-display text-lg uppercase tracking-tight text-[#e8eef3] md:text-xl">{s.title}</div>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#8997a5] opacity-0 transition-opacity group-hover:opacity-100 md:block">Enlarge</span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={SHOTS[open].title} className="page-enter fixed inset-0 z-[120] flex flex-col bg-[#05070b]/96 backdrop-blur-md" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between p-5 md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#8997a5]"><span className="text-[#a9eaff]">{String(open + 1).padStart(2, "0")}</span> / {String(SHOTS.length).padStart(2, "0")} — {SHOTS[open].title}</div>
            <button ref={closeBtn} onClick={() => setOpen(null)} aria-label="Close lightbox" className="p-2 text-[#e8eef3] hover:text-[#a9eaff]"><X size={22} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 z-10 p-3 text-[#e8eef3] hover:text-[#a9eaff] md:left-6"><ChevronLeft size={30} /></button>
            <img key={open} src={img(SHOTS[open].id)} alt={`ASTRAL X-01 — ${SHOTS[open].title}`} className="page-enter max-h-full max-w-full object-contain" />
            <button onClick={() => step(1)} aria-label="Next image" className="absolute right-2 z-10 p-3 text-[#e8eef3] hover:text-[#a9eaff] md:right-6"><ChevronRight size={30} /></button>
          </div>
          <p className="p-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#8997a5] md:p-8" onClick={(e) => e.stopPropagation()}>{SHOTS[open].cap}</p>
        </div>
      )}
    </div>
  );
}
