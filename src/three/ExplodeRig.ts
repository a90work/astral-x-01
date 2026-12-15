import * as THREE from "three";
import { COMPONENTS, EXPLODE, NODE_TO_COMPONENT } from "@/config/vehicle";

interface Entry {
  name: string;
  node: THREE.Object3D;
  restPos: THREE.Vector3;
  restQuat: THREE.Quaternion;
  /** displacement expressed in the parent's local space */
  localOffset: THREE.Vector3;
  /** world-space rotation at full explosion (as quaternion) converted into the parent's local frame */
  localRot: THREE.Quaternion | null;
  start: number;
}

const WINDOW = 0.6; // each part travels during 60% of the global scalar
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _e = new THREE.Euler();
const IDENT = new THREE.Quaternion();

/**
 * Drives the exploded view on the REAL imported model hierarchy.
 * Every part has its own start/offset/rotation; `set(0)` restores the rest transforms exactly.
 */
export class ExplodeRig {
  readonly scene: THREE.Object3D;
  readonly root: THREE.Mesh;
  private entries: Entry[] = [];
  private value = -1;
  private anchors = new Map<string, { node: THREE.Object3D; delta: THREE.Vector3 }>();
  private hiddenMat = new THREE.MeshBasicMaterial({ visible: false });
  private rootMat: THREE.Material | THREE.Material[];
  readonly missing: string[] = [];

  constructor(scene: THREE.Object3D) {
    this.scene = scene;
    // name the anonymous tire nodes after their wheel so they are addressable
    scene.traverse((o) => {
      if (!o.name && o.parent && /^Wheel/.test(o.parent.name)) o.name = `${o.parent.name}Tire`;
    });
    this.root = scene.children[0] as THREE.Mesh;
    this.rootMat = this.root.material;
    scene.updateWorldMatrix(true, true);
    const sceneQ = scene.getWorldQuaternion(new THREE.Quaternion());

    for (const [name, def] of Object.entries(EXPLODE)) {
      const node = scene.getObjectByName(name);
      if (!node || !node.parent) {
        this.missing.push(name);
        continue;
      }
      // parent's orientation relative to the model scene
      const parentQ = node.parent.getWorldQuaternion(new THREE.Quaternion()).premultiply(sceneQ.clone().invert());
      const inv = parentQ.clone().invert();
      const localOffset = new THREE.Vector3(...def.o).applyQuaternion(inv);
      let localRot: THREE.Quaternion | null = null;
      if (def.r) {
        const wr = new THREE.Quaternion().setFromEuler(_e.set(def.r[0], def.r[1], def.r[2]));
        localRot = inv.clone().multiply(wr).multiply(parentQ);
      }
      this.entries.push({ name, node, restPos: node.position.clone(), restQuat: node.quaternion.clone(), localOffset, localRot, start: def.s });
    }

    // anchors for technical labels (component centre at rest, relative to the first node)
    for (const c of COMPONENTS) {
      const node = c.root ? this.root : scene.getObjectByName(c.nodes[0]);
      if (!node) continue;
      const box = this.boxFor(c.id);
      const centre = box.getCenter(new THREE.Vector3());
      const delta = centre.sub(node.getWorldPosition(new THREE.Vector3()));
      this.anchors.set(c.id, { node, delta });
    }
  }

  /** 0 = assembled (exact rest transforms), 1 = fully exploded */
  set(e: number) {
    e = Math.min(1, Math.max(0, e));
    if (Math.abs(e - this.value) < 1e-5) return;
    this.value = e;
    for (const en of this.entries) {
      const p = ease(Math.min(1, Math.max(0, (e - en.start) / WINDOW)));
      if (p <= 0) {
        en.node.position.copy(en.restPos);
        en.node.quaternion.copy(en.restQuat);
        continue;
      }
      en.node.position.copy(en.restPos).addScaledVector(en.localOffset, p);
      if (en.localRot) {
        _q.copy(IDENT).slerp(en.localRot, p);
        en.node.quaternion.copy(_q).multiply(en.restQuat);
      } else en.node.quaternion.copy(en.restQuat);
    }
    this.scene.updateMatrixWorld(true);
  }

  get current() {
    return Math.max(0, this.value);
  }

  /** World-space bounding box of a component at its current state. */
  boxFor(id: string): THREE.Box3 {
    const c = COMPONENTS.find((x) => x.id === id)!;
    const box = new THREE.Box3();
    if (c.root) {
      this.root.updateWorldMatrix(true, false);
      box.setFromObject(this.root, false);
      // root has children, so only use its own geometry
      const g = this.root.geometry;
      g.computeBoundingBox();
      box.copy(g.boundingBox!).applyMatrix4(this.root.matrixWorld);
      return box;
    }
    for (const n of c.nodes) {
      const o = this.scene.getObjectByName(n);
      if (o) box.expandByObject(o);
    }
    return box;
  }

  /** Current world position of a component's visual anchor. */
  anchor(id: string, out: THREE.Vector3): THREE.Vector3 | null {
    const a = this.anchors.get(id);
    if (!a) return null;
    return a.node.getWorldPosition(out).add(a.delta);
  }

  /** Which component does a picked object belong to? */
  componentOf(obj: THREE.Object3D | null): string | null {
    let o: THREE.Object3D | null = obj;
    while (o && o.parent && o.parent !== this.scene) o = o.parent;
    if (!o) return null;
    if (o === this.root) return "chassis";
    return NODE_TO_COMPONENT[o.name] ?? null;
  }

  /** Show only the given components (null = show everything). */
  isolate(ids: string[] | null) {
    const set = ids ? new Set(ids) : null;
    for (const child of this.root.children) {
      child.visible = !set || set.has(NODE_TO_COMPONENT[child.name] ?? "");
    }
    this.root.material = !set || set.has("chassis") ? this.rootMat : this.hiddenMat;
  }

  dispose() {
    this.hiddenMat.dispose();
  }
}

export const tmpVec = _v;
