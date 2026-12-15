import gsap from "gsap";

/** Chapter index == timeline time (a chapter is 100vh; chapter i is centred when u = i). */
export const CHAPTERS = 10;
export const LAST = CHAPTERS - 1;

export interface StoryState {
  /** polar camera around a target: azimuth (0 = nose, π/2 = left flank, π = tail) */
  cam: { az: number; r: number; h: number; tx: number; ty: number; tz: number; fov: number };
  yaw: number;
  explode: number;
  level: number; // key-light level (0 = black)
  env: number; // environment intensity
  space: number; // 0 studio → 1 deep space
  head: number;
  tail: number;
  u: number; // current timeline position in chapters
  intro: number; // auto-played intro glimmer before the first scroll
}

export const createStoryState = (): StoryState => ({
  cam: { az: 0.15, r: 10.5, h: 0.75, tx: 0, ty: 0.65, tz: 1.0, fov: 30 },
  yaw: 0,
  explode: 0,
  level: 0,
  env: 0,
  space: 0,
  head: 0,
  tail: 0,
  u: 0,
  intro: 0,
});

type Cam = StoryState["cam"];
const kf = (t: number, c: Partial<Cam>) => ({ t, c });

const CAMERA = [
  kf(0.0, { az: 0.15, r: 10.5, h: 0.75, tx: 0, ty: 0.65, tz: 1.0, fov: 30 }), // SCENE 01 — darkness, far front
  kf(1.2, { az: 0.28, r: 6.4, h: 0.6, tx: 0, ty: 0.6, tz: 0.9, fov: 30 }), //   slow approach to the nose
  kf(1.9, { az: 0.78, r: 7.2, h: 1.0, tx: 0, ty: 0.55, tz: 0.3, fov: 32 }), // SCENE 02 — front three-quarter
  kf(2.7, { az: 1.57, r: 7.6, h: 0.85, tx: 0, ty: 0.55, tz: 0, fov: 30 }), //   side profile
  kf(3.3, { az: 2.75, r: 8.0, h: 1.3, tx: 0, ty: 0.55, tz: -0.3, fov: 32 }), //   rear three-quarter
  kf(4.8, { az: 0.6, r: 10.2, h: 3.4, tx: 0, ty: 0.95, tz: 0.2, fov: 34 }), // SCENE 03 — exploded orbit
  kf(5.5, { az: 0.35, r: 6.4, h: 1.5, tx: 0, ty: 0.8, tz: 2.8, fov: 30 }), //  SCENE 04 — powertrain
  kf(6.2, { az: 1.35, r: 7.2, h: 1.4, tx: 1.4, ty: 0.65, tz: 0.9, fov: 30 }), //   running gear
  kf(6.3, { az: 1.35, r: 7.2, h: 1.4, tx: 1.4, ty: 0.65, tz: 0.9, fov: 30 }), //   hold
  kf(7.2, { az: 0.9, r: 9.0, h: 2.2, tx: 0, ty: 0.6, tz: 0, fov: 32 }), //  SCENE 05 — reassembly
  kf(8.0, { az: 0.55, r: 6.2, h: 0.55, tx: 0, ty: 0.75, tz: 0, fov: 34 }), // SCENE 06 — beyond
  kf(9.0, { az: 0.12, r: 7.8, h: 0.9, tx: -0.4, ty: 1.15, tz: -0.6, fov: 36 }),
];

export function buildStoryTimeline(s: StoryState): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
  // camera path
  for (let i = 1; i < CAMERA.length; i++) {
    const a = CAMERA[i - 1];
    const b = CAMERA[i];
    if (b.t === a.t) continue;
    tl.fromTo(s.cam, { ...a.c }, { ...b.c, duration: b.t - a.t, ease: "sine.inOut", immediateRender: i === 1 }, a.t);
  }
  // SCENE 01 — the awakening: black → lit
  tl.fromTo(s, { level: 0 }, { level: 1, duration: 1.1, ease: "power2.inOut" }, 0.05);
  tl.fromTo(s, { env: 0 }, { env: 1, duration: 1.2, ease: "power2.inOut" }, 0.0);
  tl.fromTo(s, { head: 0, tail: 0 }, { head: 1, tail: 1, duration: 0.9, ease: "power1.in" }, 0.5);
  // SCENE 02 — vehicle rotation
  tl.fromTo(s, { yaw: 0 }, { yaw: 0.4, duration: 2.1, ease: "sine.inOut" }, 1.2);
  tl.to(s, { yaw: 0.0, duration: 0.9, ease: "sine.inOut" }, 6.3);
  // SCENE 03 — exploded view (staggering is per-part inside the rig)
  tl.fromTo(s, { explode: 0 }, { explode: 1, duration: 1.5, ease: "power2.inOut" }, 3.3);
  // SCENE 05 — reassembly: exact reverse
  tl.to(s, { explode: 0, duration: 0.9, ease: "power2.inOut" }, 6.3);
  // SCENE 06 — beyond
  tl.fromTo(s, { space: 0 }, { space: 1, duration: 0.9, ease: "power1.inOut" }, 7.2);
  tl.set({}, {}, LAST); // fix total duration at LAST (chapter index space)
  return tl;
}
