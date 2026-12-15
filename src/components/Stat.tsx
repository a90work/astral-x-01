import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "@/three/quality";

/** Counts up when scrolled into view. */
export function Stat({ value, unit, label, decimals = 0, prefix = "" }: { value: number; unit?: string; label: string; decimals?: number; prefix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(reducedMotion ? value : 0);
  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const run = (t: number) => {
        const p = Math.min(1, (t - t0) / 1800);
        setV(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <div ref={ref} className="border-t hairline pt-5">
      <div className="font-display text-5xl font-medium tracking-tight text-[#e8eef3] md:text-6xl">
        {prefix}
        {v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        {unit && <span className="ml-1 text-xl text-[#a9eaff] md:text-2xl">{unit}</span>}
      </div>
      <div className="t-eyebrow mt-3">{label}</div>
    </div>
  );
}
