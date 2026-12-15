import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { hasWebGL } from "@/three/quality";
import { Wordmark } from "./Logo";
import { markReady } from "@/hooks/useReady";

/** Full-screen loader driven by REAL loading progress of the 3D model (three.js loading manager). */
export function Loader() {
  const { progress, active } = useProgress();
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const t0 = useRef(performance.now());
  const target = useRef(0);
  target.current = hasWebGL() ? (progress === 0 && !active ? 0 : progress) : 100;

  useEffect(() => {
    document.getElementById("boot")?.remove();
    let raf = 0;
    const tick = () => {
      setShown((s) => {
        const n = s + (target.current - s) * 0.08 + 0.15;
        return Math.min(target.current, n);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (shown >= 99.4 && !done) {
      const wait = Math.max(0, 1500 - (performance.now() - t0.current));
      const id = setTimeout(() => {
        setDone(true);
        markReady();
        setTimeout(() => setGone(true), 1100);
      }, wait);
      return () => clearTimeout(id);
    }
  }, [shown, done]);

  // safety: never block the site forever
  useEffect(() => {
    const id = setTimeout(() => {
      setDone(true);
      markReady();
      setTimeout(() => setGone(true), 1100);
    }, 20000);
    return () => clearTimeout(id);
  }, []);

  if (gone) return null;
  return (
    <div
      role="status"
      aria-label="Loading ASTRAL X-01"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070b] transition-all duration-1000 ${done ? "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]" : "opacity-100 [clip-path:inset(0)]"}`}
    >
      <Wordmark className="scale-125" />
      <div className="mt-14 h-px w-[min(280px,60vw)] overflow-hidden bg-[#b7c4d0]/15">
        <div className="h-full bg-[#a9eaff] transition-[width] duration-200" style={{ width: `${shown}%` }} />
      </div>
      <div className="mt-5 font-mono text-[11px] tracking-[0.3em] text-[#8997a5]">
        {Math.floor(shown).toString().padStart(3, "0")} <span className="opacity-50">/ 100</span>
      </div>
      <div className="absolute bottom-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[#8997a5]/70">Initialising X-01 · Beyond the horizon</div>
    </div>
  );
}
