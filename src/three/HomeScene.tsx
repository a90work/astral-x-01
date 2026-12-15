import { Suspense, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EXPLODE_LIFT } from "@/config/vehicle";
import type { StoryState } from "@/animation/storyTimeline";
import { quality, reducedMotion } from "./quality";
import { useCar } from "./useCar";
import { Floor, StudioEnvironment, StudioLights } from "./Studio";
import { HorizonRings, Planet, Stars } from "./Space";

export interface LabelSpec {
  id: string;
  from: number;
  to: number;
}

const _v = new THREE.Vector3();
const fade = (u: number, a: number, b: number) => {
  const k = 0.35;
  return Math.max(0, Math.min(1, Math.min((u - a) / k, (b - u) / k)));
};

function StoryCar({ state, labels, labelEls }: { state: StoryState; labels: LabelSpec[]; labelEls: MutableRefObject<(HTMLElement | null)[]> }) {
  const { scene, rig, setGlow } = useCar();
  const group = useRef<THREE.Group>(null);
  const level = useRef(0);
  const space = useRef(0);
  const starOpacity = useRef(0.15);
  const cur = useRef({ ...state.cam, yaw: 0, explode: 0 });
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const glScene = useThree((s) => s.scene);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const k = reducedMotion ? 60 : 7;
    const c = cur.current;
    const d = THREE.MathUtils.damp;
    c.az = d(c.az, state.cam.az, k, dt);
    c.r = d(c.r, state.cam.r, k, dt);
    c.h = d(c.h, state.cam.h, k, dt);
    c.tx = d(c.tx, state.cam.tx, k, dt);
    c.ty = d(c.ty, state.cam.ty, k, dt);
    c.tz = d(c.tz, state.cam.tz, k, dt);
    c.fov = d(c.fov, state.cam.fov, k, dt);
    c.yaw = d(c.yaw, state.yaw, k, dt);
    c.explode = d(c.explode, state.explode, k, dt);

    camera.position.set(c.tx + Math.sin(c.az) * c.r, c.h, c.tz + Math.cos(c.az) * c.r);
    camera.lookAt(c.tx, c.ty, c.tz);
    if (Math.abs(camera.fov - c.fov) > 0.001) {
      camera.fov = c.fov;
      camera.updateProjectionMatrix();
    }
    const g = group.current;
    if (!g) return;
    g.rotation.y = c.yaw;
    g.position.y = EXPLODE_LIFT * c.explode;
    rig.set(c.explode < 0.0005 ? 0 : c.explode);
    level.current = Math.max(state.level, state.intro * 0.42);
    space.current = state.space;
    starOpacity.current = 0.12 + 0.88 * state.space;
    glScene.environmentIntensity = Math.max(state.env, state.intro * 0.3);
    setGlow(Math.max(state.head, state.intro * 0.5), Math.max(state.tail, state.intro * 0.5));

    // technical labels (DOM overlay anchored to real part positions)
    g.updateMatrixWorld(true);
    labels.forEach((l, i) => {
      const el = labelEls.current[i];
      if (!el) return;
      const a = rig.anchor(l.id, _v);
      const o = a ? fade(state.u, l.from, l.to) : 0;
      if (!a || o <= 0.001) {
        el.style.opacity = "0";
        return;
      }
      _v.project(camera);
      el.style.opacity = String(_v.z < 1 ? o : 0);
      el.style.transform = `translate3d(${(_v.x * 0.5 + 0.5) * size.width}px, ${(-_v.y * 0.5 + 0.5) * size.height}px, 0)`;
    });
  });

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <group ref={group}>
        <primitive object={scene} />
      </group>
      <StudioEnvironment />
      <StudioLights level={level} />
      <Floor />
      <Planet space={space} position={[-70, 18, -260]} radius={70} />
      <Stars opacity={starOpacity} />
      <HorizonRings space={space} />
    </>
  );
}

export default function HomeScene({ state, labels, labelEls, active }: { state: StoryState; labels: LabelSpec[]; labelEls: MutableRefObject<(HTMLElement | null)[]>; active: boolean }) {
  return (
    <Canvas
      dpr={quality.dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 30, near: 0.1, far: 2000, position: [1.5, 0.75, 10] }}
      gl={{ antialias: quality.antialias, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
    >
      <Suspense fallback={null}>
        <StoryCar state={state} labels={labels} labelEls={labelEls} />
      </Suspense>
    </Canvas>
  );
}
