import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EXPLODE_LIFT } from "@/config/vehicle";
import { quality, reducedMotion } from "./quality";
import { useCar } from "./useCar";
import { Floor, StudioEnvironment, StudioLights } from "./Studio";

export interface PreviewConfig {
  isolate: string[] | null;
  explode: number;
  az: number;
  r: number;
  h: number;
  target: [number, number, number];
  fov?: number;
}

function Preview({ cfg }: { cfg: PreviewConfig }) {
  const { scene, rig, setGlow } = useCar();
  const group = useRef<THREE.Group>(null);
  const level = useRef(1);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const glScene = useThree((s) => s.scene);
  const cur = useRef({ az: cfg.az, r: cfg.r, h: cfg.h, tx: cfg.target[0], ty: cfg.target[1], tz: cfg.target[2], e: cfg.explode, fov: cfg.fov ?? 32 });
  const spin = useRef(0);

  useEffect(() => {
    glScene.environmentIntensity = 1;
    setGlow(0.7, 0.7);
  }, [glScene, setGlow]);
  useEffect(() => {
    rig.isolate(cfg.isolate);
  }, [cfg.isolate, rig]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const k = reducedMotion ? 50 : 3.2;
    const c = cur.current;
    const d = THREE.MathUtils.damp;
    c.az = d(c.az, cfg.az, k, dt);
    c.r = d(c.r, cfg.r, k, dt);
    c.h = d(c.h, cfg.h, k, dt);
    c.tx = d(c.tx, cfg.target[0], k, dt);
    c.ty = d(c.ty, cfg.target[1], k, dt);
    c.tz = d(c.tz, cfg.target[2], k, dt);
    c.e = d(c.e, cfg.explode, k, dt);
    c.fov = d(c.fov, cfg.fov ?? 32, k, dt);
    if (!reducedMotion) spin.current += dt * 0.08;
    const az = c.az + Math.sin(spin.current) * 0.22;
    camera.position.set(c.tx + Math.sin(az) * c.r, c.h, c.tz + Math.cos(az) * c.r);
    camera.lookAt(c.tx, c.ty, c.tz);
    camera.fov = c.fov;
    camera.updateProjectionMatrix();
    rig.set(c.e < 0.0005 ? 0 : c.e);
    if (group.current) group.current.position.y = EXPLODE_LIFT * c.e;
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
    </>
  );
}

export default function PreviewScene({ cfg, active }: { cfg: PreviewConfig; active: boolean }) {
  return (
    <Canvas
      dpr={quality.dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 32, near: 0.1, far: 200, position: [6, 2, 6] }}
      gl={{ antialias: quality.antialias, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
    >
      <Suspense fallback={null}>
        <Preview cfg={cfg} />
      </Suspense>
    </Canvas>
  );
}
