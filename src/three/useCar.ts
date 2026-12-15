import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import modelUrl from "@/assets/models/astral-x01.glb?url";
import { ExplodeRig } from "./ExplodeRig";
import { quality } from "./quality";

export const MODEL_URL = modelUrl;
// Load the GLB when a scene actually mounts instead of prefetching it as soon
// as a route module is evaluated. This avoids unnecessary downloads on pages
// that do not render the vehicle. Meshopt decoding remains enabled.

export interface CarHandle {
  scene: THREE.Group;
  rig: ExplodeRig;
  /** 0..1 — headlight / taillight emissive strength */
  setGlow: (head: number, tail: number) => void;
}

let tuned = false;
function tuneMaterials(root: THREE.Object3D) {
  if (tuned) return;
  tuned = true;
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.frustumCulled = true;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats as THREE.MeshPhysicalMaterial[]) {
      if (m.name === "Glass") {
        if (quality.transmission) {
          m.transmission = 0.92;
          m.thickness = 0.05;
          m.roughness = 0.04;
          m.ior = 1.45;
        } else {
          m.transmission = 0;
          m.transparent = true;
          m.opacity = 0.28;
          m.color = new THREE.Color("#0b1118");
          m.roughness = 0.05;
          m.metalness = 0.6;
        }
        m.envMapIntensity = 1.4;
      }
      if (m.name === "Headlight") m.emissive = new THREE.Color("#cdf3ff");
      if (m.name === "Brakelight") m.emissive = new THREE.Color("#ff1a2a");
      if (m.name === "Signallight") m.emissive = new THREE.Color("#ff7a1a");
      if (m.map) m.map.anisotropy = 4;
    }
  });
}

/** Loads the real ASTRAL X-01 GLB and builds an independent rig for this instance. */
export function useCar(): CarHandle {
  const gltf = useGLTF(MODEL_URL, false, true);
  const handle = useMemo<CarHandle>(() => {
    tuneMaterials(gltf.scene);
    const scene = gltf.scene.clone(true) as THREE.Group;
    const rig = new ExplodeRig(scene);
    const mats: Record<string, THREE.MeshPhysicalMaterial | undefined> = {};
    scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshPhysicalMaterial | THREE.MeshPhysicalMaterial[] | undefined;
      if (!m) return;
      for (const mm of Array.isArray(m) ? m : [m]) if (["Headlight", "Brakelight", "Signallight"].includes(mm.name)) mats[mm.name] = mm;
    });
    return {
      scene,
      rig,
      setGlow: (head, tail) => {
        if (mats.Headlight) mats.Headlight.emissiveIntensity = head * 6;
        if (mats.Brakelight) mats.Brakelight.emissiveIntensity = tail * 4;
        if (mats.Signallight) mats.Signallight.emissiveIntensity = tail * 1.2;
      },
    };
  }, [gltf]);
  useEffect(() => () => handle.rig.dispose(), [handle]);
  return handle;
}
