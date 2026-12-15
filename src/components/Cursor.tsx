import { useEffect, useRef } from "react";

/** Custom cursor ring — only for fine pointers (desktop). */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ring.current!;
    el.style.display = "block";
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest("a,button,[role=button],input,[data-cursor]");
      el.dataset.hot = hot ? "1" : "0";
      el.style.opacity = "1";
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", () => (el.style.opacity = "0"));
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ring}
      aria-hidden
      style={{ display: "none", opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border border-[#a9eaff]/60 mix-blend-difference transition-[width,height,background] duration-300 data-[hot='1']:h-14 data-[hot='1']:w-14 data-[hot='1']:bg-[#a9eaff]/15"
    />
  );
}
