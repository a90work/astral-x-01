export type Tier = "high" | "mid" | "low";

const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
const stored = typeof window !== "undefined" ? window.localStorage.getItem("astral-quality") : null;

function detect(): Tier {
  const forced = params.get("q") || stored;
  if (forced === "low" || forced === "mid" || forced === "high") return forced;
  if (typeof window === "undefined") return "mid";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 820;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  if ((coarse && small) || mem <= 2 || cores <= 2) return "low";
  if (coarse || small || mem <= 4 || cores <= 4) return "mid";
  return "high";
}

export const tier: Tier = detect();
export const isLite = stored === "low";

export const quality = {
  tier,
  dpr: (tier === "high" ? [1, 1.75] : tier === "mid" ? [1, 1.4] : [1, 1.1]) as [number, number],
  antialias: tier !== "low",
  envRes: tier === "high" ? 256 : tier === "mid" ? 192 : 128,
  contactRes: tier === "high" ? 1024 : tier === "mid" ? 512 : 256,
  transmission: tier !== "low",
  stars: tier === "high" ? 2600 : tier === "mid" ? 1400 : 700,
  planetSegments: tier === "low" ? 48 : 96,
};

export const setQualityPreference = (v: "auto" | "low") => {
  if (v === "low") window.localStorage.setItem("astral-quality", "low");
  else window.localStorage.removeItem("astral-quality");
  window.location.reload();
};

export const reducedMotion =
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.localStorage.getItem("astral-motion") === "reduced");

export const setMotionPreference = (reduced: boolean) => {
  if (reduced) window.localStorage.setItem("astral-motion", "reduced");
  else window.localStorage.removeItem("astral-motion");
  window.location.reload();
};

let _gl: boolean | null = null;
export function hasWebGL(): boolean {
  if (_gl !== null) return _gl;
  try {
    const c = document.createElement("canvas");
    _gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    _gl = false;
  }
  return _gl;
}
