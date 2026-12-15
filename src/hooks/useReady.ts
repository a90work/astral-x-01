import { useEffect, useState } from "react";

export function markReady() {
  document.documentElement.classList.add("is-ready");
  window.dispatchEvent(new Event("astral:ready"));
}

export function useReady() {
  const [r, set] = useState(() => document.documentElement.classList.contains("is-ready"));
  useEffect(() => {
    const f = () => set(true);
    window.addEventListener("astral:ready", f);
    return () => window.removeEventListener("astral:ready", f);
  }, []);
  return r;
}
