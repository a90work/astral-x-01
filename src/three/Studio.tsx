import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { quality } from "./quality";

/** Procedural studio HDRI: softboxes and strip lights rendered once into a PMREM cube map (no external file). */
export function StudioEnvironment() {
  return (
    <Environment resolution={quality.envRes} frames={1}>
      <color attach="background" args={["#020306"]} />
      <Lightformer form="rect" intensity={1.6} color="#dfeaf5" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 7, 1]} />
      <Lightformer form="rect" intensity={5} color="#e6f1ff" position={[-6.5, 2.2, 0]} rotation-y={Math.PI / 2} scale={[14, 0.7, 1]} />
      <Lightformer form="rect" intensity={4.5} color="#a9eaff" position={[6.5, 1.6, 0]} rotation-y={-Math.PI / 2} scale={[14, 0.6, 1]} />
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 0.9, 9]} rotation-y={Math.PI} scale={[9, 0.5, 1]} />
      <Lightformer form="rect" intensity={4} color="#a9eaff" position={[0, 2.4, -9]} scale={[11, 0.8, 1]} />
      <Lightformer form="ring" intensity={2} color="#ffffff" position={[3, 4.5, 5]} rotation-x={Math.PI / 3} scale={2.5} />
      <Lightformer form="rect" intensity={1.2} color="#8aa4ba" position={[-5, 4, -5]} rotation-y={Math.PI / 4} scale={[6, 2, 1]} />
    </Environment>
  );
}

/** Key / rim lights whose intensity follows the `level` ref (0 = black, 1 = fully lit). */
export function StudioLights({ level }: { level: MutableRefObject<number> }) {
  const key = useRef<THREE.DirectionalLight>(null);
  const rimL = useRef<THREE.SpotLight>(null);
  const rimR = useRef<THREE.SpotLight>(null);
  const kick = useRef<THREE.PointLight>(null);
  useFrame(() => {
    const l = level.current;
    if (key.current) key.current.intensity = 1.5 * l;
    if (rimL.current) rimL.current.intensity = 150 * l;
    if (rimR.current) rimR.current.intensity = 110 * l;
    if (kick.current) kick.current.intensity = 4 * l;
  });
  return (
    <>
      <directionalLight ref={key} position={[4, 7, 5]} color="#f2f7ff" intensity={0} />
      <spotLight ref={rimL} position={[-6, 3.5, -5]} angle={0.55} penumbra={1} decay={2} distance={30} color="#a9eaff" intensity={0} />
      <spotLight ref={rimR} position={[6, 3, -4]} angle={0.5} penumbra={1} decay={2} distance={30} color="#dfeaff" intensity={0} />
      <pointLight ref={kick} position={[0, 2.6, 6.5]} color="#a9eaff" distance={12} decay={2} intensity={0} />
    </>
  );
}

function radialTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "#fff");
  grd.addColorStop(0.45, "#aaa");
  grd.addColorStop(1, "#000");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  return t;
}

/** Dark glossy studio floor with soft falloff + live contact shadows (follow the exploded parts). */
export function Floor({ shadowFrames = Infinity }: { shadowFrames?: number }) {
  const alpha = useMemo(radialTexture, []);
  useEffect(() => () => alpha.dispose(), [alpha]);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.002, 0]}>
        <circleGeometry args={[34, 64]} />
        <meshStandardMaterial color="#04060a" roughness={0.9} metalness={0.1} transparent alphaMap={alpha} envMapIntensity={0.16} />
      </mesh>
      <ContactShadows position={[0, 0.004, 0]} opacity={0.85} scale={14} blur={2.4} far={3.2} resolution={quality.contactRes} frames={shadowFrames} color="#000000" />
    </>
  );
}
