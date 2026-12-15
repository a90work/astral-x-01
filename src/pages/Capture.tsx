import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useSearchParams } from "react-router-dom";
import * as THREE from "three";
import { useCar } from "@/three/useCar";
import { Floor, StudioEnvironment, StudioLights } from "@/three/Studio";
import { HorizonRings, Planet, Stars } from "@/three/Space";

type V3 = [number, number, number];
interface View { pos: V3; target: V3; fov: number; isolate?: string[]; level?: number; env?: number; space?: number; glow?: number }

/** Fixed camera presets used to render the gallery stills (tools/capture-gallery.mjs). */
export const VIEWS: Record<string, View> = {
  front: { pos: [3.6, 0.7, 6.0], target: [0, 0.6, 0.8], fov: 30 },
  side: { pos: [8.6, 0.85, 0.2], target: [0, 0.58, 0], fov: 26 },
  rear: { pos: [-3.8, 1.0, -6.0], target: [0, 0.65, -0.5], fov: 30 },
  interior: { pos: [0.3, 3.1, -3.3], target: [0, 0.45, 0.35], fov: 46, isolate: ["dash", "steering", "seats", "cabin", "pillars", "chassis"] },
  wheel: { pos: [3.7, 0.5, 3.4], target: [1.0, 0.42, 1.5], fov: 26 },
  materials: { pos: [1.5, 1.0, 4.0], target: [0.3, 0.65, 2.2], fov: 28 },
  night: { pos: [2.8, 0.5, 6.2], target: [0, 0.55, 1.0], fov: 30, level: 0.28, env: 0.22, glow: 1 },
  space: { pos: [2.4, 0.6, 6.6], target: [-0.8, 1.3, -2.0], fov: 36, space: 1, glow: 1 },
};

function Shot({ v }: { v: View }) {
  const { scene, rig, setGlow } = useCar();
  const level = useRef(v.level ?? 1);
  const space = useRef(v.space ?? 0);
  const stars = useRef(0.2 + (v.space ?? 0) * 0.8);
  const { camera, scene: gl, setFrameloop } = useThree();
  const n = useRef(0);
  useEffect(() => {
    rig.isolate(v.isolate ?? null);
    gl.environmentIntensity = v.env ?? 1;
    setGlow(v.glow ?? 0.6, v.glow ?? 0.6);
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...v.pos);
    c.fov = v.fov;
    c.lookAt(...v.target);
    c.updateProjectionMatrix();
  }, [v, rig, gl, setGlow, camera]);
  useFrame(() => {
    if (++n.current === 6) {
      (window as unknown as { __captureReady: boolean }).__captureReady = true;
      setFrameloop("never");
    }
  });
  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <primitive object={scene} />
      <StudioEnvironment />
      <StudioLights level={level} />
      <Floor shadowFrames={3} />
      <Planet space={space} position={[-70, 18, -260]} radius={70} />
      <Stars opacity={stars} />
      <HorizonRings space={space} />
    </>
  );
}

export default function Capture() {
  useEffect(() => { document.getElementById("boot")?.remove(); }, []);
  const [q] = useSearchParams();
  const v = VIEWS[q.get("v") ?? "front"] ?? VIEWS.front;
  return (
    <div className="fixed inset-0 z-[150] bg-black">
      <Canvas dpr={1} camera={{ near: 0.1, far: 2000 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1, preserveDrawingBuffer: true }}>
        <Suspense fallback={null}>
          <Shot v={v} />
        </Suspense>
      </Canvas>
    </div>
  );
}
