/**
 * ASTRAL X-01 — vehicle configuration.
 * Node names come from the REAL hierarchy of the Car Concept model (see docs/licenses/ASSET_ATTRIBUTION.md
 * and tools/out/hierarchy.txt). Names have whitespace replaced by "_" (three.js GLTFLoader sanitising).
 * World frame of the car: +X = left side, +Y = up, +Z = forward (nose).
 * All technical figures are FICTIONAL brand-world concept data.
 */
export type V3 = [number, number, number];

export interface ExplodeDef {
  /** world-space displacement (metres) at full explosion, relative to the parent's own displacement */
  o: V3;
  /** optional world-space Euler rotation (radians) at full explosion */
  r?: V3;
  /** start of this part's window (0..0.4) on the 0..1 explode scalar — creates the stagger */
  s: number;
}

const mx = (o: V3): V3 => [-o[0], o[1], o[2]];
const mr = (r: V3): V3 => [r[0], -r[1], -r[2]];
const door = (side: "L" | "R"): Record<string, ExplodeDef> => {
  const f = side === "L" ? (v: V3) => v : mx;
  const g = side === "L" ? (v: V3) => v : mr;
  const n = (s: string) => `BodyDoor${side}${s}`;
  const i = (k: number) => `InteriorDoor${side}0${k}`;
  return {
    [n("Color1")]: { o: f([1.6, 0.1, 0.3]), r: g([0, -0.12, 0]), s: 0.08 },
    [n("Color2")]: { o: f([0.35, 0, 0]), s: 0.22 },
    [n("Window")]: { o: f([0.5, 0.6, 0]), s: 0.18 },
    [n("WindowGasket")]: { o: f([0.5, 0.6, 0]), s: 0.18 },
    [n("Mirror")]: { o: f([0.35, 0.3, 0.6]), s: 0.26 },
    [n("MirrorColor1")]: { o: f([0.35, 0.3, 0.6]), s: 0.26 },
    [n("MirrorColor2")]: { o: f([0.35, 0.3, 0.6]), s: 0.26 },
    [n("Handle01")]: { o: f([0.4, 0, 0.2]), s: 0.3 },
    [n("Handle02")]: { o: f([0.4, 0, 0.2]), s: 0.3 },
    [i(1)]: { o: f([-0.55, -0.1, -0.1]), s: 0.2 },
    [i(2)]: { o: f([-0.75, 0.05, -0.05]), s: 0.24 },
    [i(3)]: { o: f([-0.5, 0.25, 0.1]), s: 0.28 },
    [i(4)]: { o: f([-0.45, 0.3, -0.1]), s: 0.28 },
    [i(5)]: { o: f([-0.5, 0.1, 0.2]), s: 0.28 },
    [i(6)]: { o: f([-0.65, -0.2, 0.0]), s: 0.3 },
  };
};
const wheel = (end: "Front" | "Rear", side: "L" | "R"): Record<string, ExplodeDef> => {
  const f = side === "L" ? (v: V3) => v : mx;
  const z = end === "Front" ? 0.75 : -0.85;
  const p = `Wheel${end}${side}`;
  return {
    [p]: { o: f([1.45, 0.05, z]), s: end === "Front" ? 0.02 : 0.1 },
    [`${p}Rim`]: { o: f([0.5, 0, 0]), s: 0.3 },
    [`${p}BrakeDisc`]: { o: f([-0.4, 0, 0]), s: 0.32 },
    [`${p}BrakePad`]: { o: f([-0.78, 0.12, 0]), s: 0.36 },
  };
};

export const EXPLODE: Record<string, ExplodeDef> = {
  // front end
  BodyHood: { o: [0, 1.05, 1.3], r: [0.16, 0, 0], s: 0.04 },
  BodyHeadlights: { o: [0, 0.1, 0.6], s: 0.2 },
  BodyHoodTopgrill: { o: [0, 0.55, 0.15], s: 0.22 },
  BodyHoodUnder: { o: [0, -0.2, 0.3], s: 0.25 },
  Engine: { o: [0, -0.6, 0.95], s: 0.0 },
  // glasshouse
  BodyWindshield: { o: [0, 0.85, 0.65], r: [-0.1, 0, 0], s: 0.1 },
  BodyWindshieldGasket: { o: [0, 0.85, 0.65], r: [-0.1, 0, 0], s: 0.1 },
  BodyWindshieldWipers: { o: [0, 1.2, 0.9], s: 0.2 },
  BodyWindshieldWipersBase: { o: [0, 0.7, 0.75], s: 0.18 },
  BodyRoofPanel: { o: [0, 1.5, -0.15], s: 0.0 },
  BodyPillars: { o: [0, 0.75, -0.6], s: 0.08 },
  InteriorPillar: { o: [0, 0.3, -1.0], s: 0.14 },
  // rear
  BodyRearPanelsColor1: { o: [0, 0.35, -1.7], r: [0.1, 0, 0], s: 0.06 },
  BodyRearwindow: { o: [0, 0.55, -0.25], s: 0.22 },
  BodyWindowsRearSides: { o: [0, 0.5, 0], s: 0.22 },
  BodyTaillights: { o: [0, 0, -0.55], s: 0.28 },
  BodyTaillightsPanels: { o: [0, 0, -0.3], s: 0.26 },
  BodyTurnsignalsRear: { o: [0, 0, -0.7], s: 0.3 },
  InteriorRearHatch: { o: [0, 0.2, 0.7], s: 0.26 },
  InteriorRearPanels: { o: [0, -0.35, 0.4], s: 0.26 },
  License_Plate: { o: [0, -0.05, -2.3], s: 0.2 },
  // lower shell + running gear
  BodyPanelsColor2: { o: [0, -0.65, 0], s: 0.2 },
  Axles: { o: [0, -0.75, 0.1], s: 0.1 },
  // interior
  InteriorDashMid: { o: [0, 0.55, 0.85], s: 0.12 },
  InteriorDashSides: { o: [0, 0.2, 0.45], s: 0.14 },
  InteriorSteeringCylinder: { o: [0, 0.5, -0.95], s: 0.18 },
  InteriorSteeringBase: { o: [0, 0.3, -0.5], s: 0.16 },
  InteriorSteeringDash: { o: [0, 0.65, -0.2], s: 0.16 },
  InteriorSteeringDashColumn: { o: [0, 0.2, -0.3], s: 0.2 },
  InteriorSteeringHandleL: { o: [0.2, 0.3, -1.05], s: 0.26 },
  InteriorSteeringHandleR: { o: [-0.2, 0.3, -1.05], s: 0.26 },
  InteriorSeatsColor1: { o: [0, 0.9, -0.55], s: 0.14 },
  InteriorSeatsFrame1: { o: [0, 0.35, -0.7], s: 0.2 },
  InteriorSeatsColor2: { o: [0, 0.75, -1.05], s: 0.16 },
  InteriorSeatsFrame2: { o: [0, 0.2, -1.15], s: 0.22 },
  InteriorFloor: { o: [0, -0.45, 0], s: 0.18 },
  InteriorFloormats: { o: [0, -0.2, 0], s: 0.24 },
  InteriorCage: { o: [0, 0.2, 0.1], s: 0.12 },
  InteriorMid: { o: [0, 0.3, 0], s: 0.14 },
  InteriorPedalAccel: { o: [0, -0.3, 0.6], s: 0.3 },
  InteriorPedalAccelArm: { o: [0, -0.15, 0.75], s: 0.3 },
  InteriorPedalBrake: { o: [0, -0.3, 0.6], s: 0.3 },
  InteriorPedalBrakeArm: { o: [0, -0.15, 0.75], s: 0.3 },
  // doors & wheels
  ...door("L"),
  ...door("R"),
  ...wheel("Front", "L"),
  ...wheel("Front", "R"),
  ...wheel("Rear", "L"),
  ...wheel("Rear", "R"),
};

/** Extra lift applied to the whole car in exploded state so the lower parts stay above the floor. */
export const EXPLODE_LIFT = 0.75;

export type Category = "Body" | "Powertrain" | "Running gear" | "Interior";

export interface VehicleComponent {
  id: string;
  label: string;
  category: Category;
  /** top-level children of the model root that belong to this component ([] with `root` = chassis mesh) */
  nodes: string[];
  root?: boolean;
  /** camera direction (from component centre) and distance multiplier for focus */
  view: V3;
  desc: string;
  specs: [string, string][];
}

const wheelSpecs: [string, string][] = [
  ["Assembly", "Rim · tire · disc · caliper pad"],
  ["Concept diameter", "21 in forged ring"],
  ["Concept mass", "17.8 kg per corner"],
];
const wheelDesc = (pos: string) =>
  `${pos} wheel assembly. The model carries an independent rim, tire, brake disc and brake pad — all four separate on the exploded axis.`;

export const COMPONENTS: VehicleComponent[] = [
  { id: "hood", label: "Hood & Light Signature", category: "Body", nodes: ["BodyHood"], view: [0.6, 0.7, 1], desc: "Clamshell hood carrying the grille insert, inner structure and the headlight blades as one assembly.", specs: [["Concept material", "Titanium-composite laminate"], ["Concept mass", "11.4 kg"], ["Sub-parts", "Grille · inner skins · headlights"]] },
  { id: "windshield", label: "Windshield & Wipers", category: "Body", nodes: ["BodyWindshield", "BodyWindshieldGasket", "BodyWindshieldWipers", "BodyWindshieldWipersBase"], view: [0.4, 0.8, 1], desc: "Laminated glass canopy with gasket and wiper linkage, rendered with a transmissive glass material.", specs: [["Concept glass", "Laminated, solar-reflective"], ["Rake", "Fictional 61° concept"], ["Sub-parts", "Gasket · wipers · wiper base"]] },
  { id: "roof", label: "Roof Panel", category: "Body", nodes: ["BodyRoofPanel"], view: [0.5, 1, -0.4], desc: "A single sculpted roof skin that closes the glasshouse.", specs: [["Concept material", "Woven titanium-carbon"], ["Concept mass", "6.9 kg"]] },
  { id: "pillars", label: "Pillar Frame", category: "Body", nodes: ["BodyPillars", "InteriorPillar"], view: [1, 0.6, 0.4], desc: "The structural pillar frame around the cabin, with its inner trim.", specs: [["Role", "Cabin rigidity · roll protection"], ["Concept material", "Ti-composite section"]] },
  { id: "doorL", label: "Left Door", category: "Body", nodes: ["BodyDoorLColor1"], view: [1, 0.35, 0.3], desc: "Door shell with outer accent skin, window glass, mirror, handles and inner door cards — all independently modelled.", specs: [["Sub-parts", "Skins · window · mirror · handles · cards"], ["Concept mass", "14.2 kg"]] },
  { id: "doorR", label: "Right Door", category: "Body", nodes: ["BodyDoorRColor1"], view: [-1, 0.35, 0.3], desc: "Mirrored door assembly with its own window, mirror, handles and inner cards.", specs: [["Sub-parts", "Skins · window · mirror · handles · cards"], ["Concept mass", "14.2 kg"]] },
  { id: "rear", label: "Rear Assembly", category: "Body", nodes: ["BodyRearPanelsColor1", "License_Plate"], view: [0.5, 0.5, -1], desc: "Rear body section with hatch, rear glass, taillight blades, indicators and plate.", specs: [["Sub-parts", "Hatch · glass · tail lights · indicators"], ["Light signature", "Single-blade, red"]] },
  { id: "shell", label: "Lower Body Panels", category: "Body", nodes: ["BodyPanelsColor2"], view: [1, 0.2, 0.8], desc: "The dark accent shell — sills, bumper surfaces and lower aerodynamic skin — in one continuous piece.", specs: [["Role", "Aerodynamic lower skin"], ["Note", "Bumpers are part of this shell, not separate meshes"]] },
  { id: "engine", label: "Powertrain Module", category: "Powertrain", nodes: ["Engine"], view: [0.8, 0.5, 1], desc: "The model's powertrain block, presented in the ASTRAL story as the Quantum Drive concept module.", specs: [["Concept output", "1,340 kW (fictional)"], ["Concept architecture", "Tri-motor, solid-state pack"], ["Status", "Fictional brand-world data"]] },
  { id: "axles", label: "Axle & Suspension Line", category: "Running gear", nodes: ["Axles"], view: [0.3, 0.2, 1], desc: "Front and rear axle line that connects the four wheel assemblies to the chassis.", specs: [["Concept system", "Active double-wishbone"], ["Concept travel", "±38 mm adaptive"]] },
  { id: "wheelFL", label: "Front-Left Wheel", category: "Running gear", nodes: ["WheelFrontL"], view: [1, 0.2, 0.3], desc: wheelDesc("Front-left"), specs: wheelSpecs },
  { id: "wheelFR", label: "Front-Right Wheel", category: "Running gear", nodes: ["WheelFrontR"], view: [-1, 0.2, 0.3], desc: wheelDesc("Front-right"), specs: wheelSpecs },
  { id: "wheelRL", label: "Rear-Left Wheel", category: "Running gear", nodes: ["WheelRearL"], view: [1, 0.2, -0.3], desc: wheelDesc("Rear-left"), specs: wheelSpecs },
  { id: "wheelRR", label: "Rear-Right Wheel", category: "Running gear", nodes: ["WheelRearR"], view: [-1, 0.2, -0.3], desc: wheelDesc("Rear-right"), specs: wheelSpecs },
  { id: "dash", label: "Dashboard", category: "Interior", nodes: ["InteriorDashMid", "InteriorDashSides"], view: [0.2, 1, -1], desc: "Dashboard body with centre fascia and side sections.", specs: [["Concept display", "Single-pane instrument hood"], ["Materials", "Leather · satin metal"]] },
  { id: "steering", label: "Steering Assembly", category: "Interior", nodes: ["InteriorSteeringBase", "InteriorSteeringCylinder", "InteriorSteeringDash", "InteriorSteeringDashColumn", "InteriorSteeringHandleL", "InteriorSteeringHandleR"], view: [0.2, 0.8, -1], desc: "Steering wheel, column, instrument cluster and paddles as an assembly.", specs: [["Sub-parts", "Wheel · emblem · column · cluster · handles"]] },
  { id: "seats", label: "Seats", category: "Interior", nodes: ["InteriorSeatsColor1", "InteriorSeatsColor2", "InteriorSeatsFrame1", "InteriorSeatsFrame2"], view: [0.8, 1, -0.6], desc: "Seat upholstery and underlying frames, modelled as separate layers.", specs: [["Layers", "Upholstery · frame"], ["Concept mass", "9.6 kg per seat"]] },
  { id: "cabin", label: "Cabin Floor & Structure", category: "Interior", nodes: ["InteriorFloor", "InteriorFloormats", "InteriorCage", "InteriorMid", "InteriorPedalAccel", "InteriorPedalAccelArm", "InteriorPedalBrake", "InteriorPedalBrakeArm"], view: [0.4, 1, 0.2], desc: "Cabin floor, mats, inner structure panels and pedal group.", specs: [["Sub-parts", "Floor · mats · cage · panels · pedals"]] },
  { id: "chassis", label: "Chassis Underbody", category: "Running gear", nodes: [], root: true, view: [0.7, -0.2, 1], desc: "The underbody tub is the root of the model hierarchy, so it stays fixed as the anchor while every other part moves relative to it.", specs: [["Role", "Structural anchor"], ["Concept material", "Titanium-composite tub"]] },
];

/** Camera-friendly lookup: top-level node → component id (used for click picking) */
export const NODE_TO_COMPONENT: Record<string, string> = Object.fromEntries(
  COMPONENTS.flatMap((c) => c.nodes.map((n) => [n, c.id] as const)),
);
