import { Suspense, useEffect, useImperativeHandle, useMemo, useRef, type Ref } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import gsap from "gsap";
import { COMPONENTS, EXPLODE_LIFT } from "@/config/vehicle";
import { quality, reducedMotion } from "./quality";
import { useCar } from "./useCar";
import { Floor, StudioEnvironment, StudioLights } from "./Studio";

export interface MachineApi {
  setExploded: (on: boolean) => void;
  focus: (id: string | null) => void;
  resetCamera: () => void;
}

const HOME_POS = new THREE.Vector3(6.6, 2.3, 7.4);
const HOME_TARGET = new THREE.Vector3(0, 0.6, 0.1);

function Machine({ apiRef, selected, onPick, autoRotate, onInteract, onExplodeChange }: { apiRef: Ref<MachineApi>; selected: string | null; onPick: (id: string | null) => void; autoRotate: boolean; onInteract: () => void; onExplodeChange: (v: number) => void }) {
  const { scene, rig, setGlow } = useCar();
  const group = useRef<THREE.Group>(null);
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((s) => s.camera);
  const st = useRef({ explode: 0 });
  const level = useRef(1);
  const glScene = useThree((s) => s.scene);
  const helper = useMemo(() => {
    const h = new THREE.Box3Helper(new THREE.Box3(), new THREE.Color("#a9eaff"));
    h.visible = false;
    return h;
  }, []);
  const lastSel = useRef<string | null>(null);

  useEffect(() => {
    glScene.environmentIntensity = 1;
    setGlow(0.8, 0.8);
  }, [glScene, setGlow]);

  const tweenCam = (pos: THREE.Vector3, target: THREE.Vector3, d = 1.4) => {
    const c = controls.current;
    if (!c) return;
    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(c.target);
    const dur = reducedMotion ? 0.01 : d;
    gsap.to(camera.position, { x: pos.x, y: pos.y, z: pos.z, duration: dur, ease: "power3.inOut" });
    gsap.to(c.target, { x: target.x, y: target.y, z: target.z, duration: dur, ease: "power3.inOut" });
  };

  useImperativeHandle(apiRef, () => ({
    setExploded: (on) => {
      // dolly out so the whole exploded span stays in frame (and back in on reassembly)
      const c = controls.current;
      if (c) {
        const dir = camera.position.clone().sub(c.target);
        const dist = Math.min(15.5, Math.max(on ? 14 : 9, 0.1));
        tweenCam(c.target.clone().addScaledVector(dir.normalize(), dist), c.target.clone(), 2.2);
      }
      gsap.to(st.current, { explode: on ? 1 : 0, duration: reducedMotion ? 0.01 : 2.6, ease: "power2.inOut", onUpdate: () => onExplodeChange(st.current.explode) });
    },
    focus: (id) => {
      if (!id) return tweenCam(HOME_POS, HOME_TARGET);
      group.current?.updateMatrixWorld(true);
      const comp = COMPONENTS.find((c) => c.id === id)!;
      const box = rig.boxFor(id);
      const centre = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const dist = Math.max(size.x, size.y, size.z) * 1.9 + 1.6;
      const dir = new THREE.Vector3(...comp.view).normalize();
      tweenCam(centre.clone().addScaledVector(dir, dist), centre);
    },
    resetCamera: () => tweenCam(HOME_POS, HOME_TARGET),
  }));

  useFrame(() => {
    const e = st.current.explode;
    rig.set(e < 0.0005 ? 0 : e);
    if (group.current) group.current.position.y = EXPLODE_LIFT * e;
    controls.current?.update();
    if (selected !== lastSel.current) lastSel.current = selected;
    if (selected) {
      group.current?.updateMatrixWorld(true);
      helper.box.copy(rig.boxFor(selected));
      helper.visible = true;
    } else helper.visible = false;
  });

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <group
        ref={group}
        onClick={(ev) => {
          ev.stopPropagation();
          onPick(rig.componentOf(ev.object));
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <primitive object={scene} />
      </group>
      <primitive object={helper} />
      <StudioEnvironment />
      <StudioLights level={level} />
      <Floor />
      <OrbitControls
        ref={controls}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        minDistance={2.2}
        maxDistance={16}
        maxPolarAngle={Math.PI * 0.495}
        autoRotate={autoRotate && !reducedMotion}
        autoRotateSpeed={0.7}
        onStart={onInteract}
      />
    </>
  );
}

export default function MachineScene(props: { apiRef: Ref<MachineApi>; selected: string | null; onPick: (id: string | null) => void; autoRotate: boolean; onInteract: () => void; onExplodeChange: (v: number) => void }) {
  return (
    <Canvas
      dpr={quality.dpr}
      camera={{ fov: 32, near: 0.1, far: 200, position: HOME_POS.toArray() }}
      gl={{ antialias: quality.antialias, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      onPointerMissed={() => props.onPick(null)}
    >
      <Suspense fallback={null}>
        <Machine {...props} />
      </Suspense>
    </Canvas>
  );
}
