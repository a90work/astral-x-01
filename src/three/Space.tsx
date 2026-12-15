import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { quality } from "./quality";

const planetVert = /* glsl */ `
varying vec3 vObj; varying vec3 vWN; varying vec3 vWP;
void main(){
  vObj = normalize(position);
  vWN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position,1.0);
  vWP = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const planetFrag = /* glsl */ `
precision highp float;
varying vec3 vObj; varying vec3 vWN; varying vec3 vWP;
uniform vec3 uSun; uniform float uOpacity; uniform float uTime;
float hash(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<6;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
void main(){
  vec3 n = normalize(vObj);
  vec3 N = normalize(vWN);
  vec3 V = normalize(cameraPosition - vWP);
  float h = fbm(n*2.6 + 3.0);
  float h2 = fbm(n*9.0);
  float elev = h + (h2-.5)*.12;
  float lat = abs(n.y);
  float sea = 0.52;
  float land = smoothstep(sea-0.01, sea+0.015, elev);
  vec3 deep = vec3(0.01,0.06,0.17), shallow = vec3(0.03,0.22,0.36);
  vec3 ocean = mix(deep, shallow, smoothstep(sea-0.2, sea, elev));
  vec3 green = vec3(0.10,0.22,0.08), dry = vec3(0.42,0.33,0.2), rock = vec3(0.30,0.27,0.24);
  float aridity = fbm(n*3.5+11.0);
  vec3 ground = mix(green, dry, smoothstep(.35,.7,aridity));
  ground = mix(ground, rock, smoothstep(.62,.8,elev));
  vec3 surf = mix(ocean, ground, land);
  float ice = smoothstep(.78,.9, lat + (h2-.5)*.18);
  surf = mix(surf, vec3(.86,.92,.97), ice);
  float cl = smoothstep(.5,.78, fbm(n*4.2 + vec3(uTime*.01, 0., uTime*.006)));
  vec3 alb = mix(surf, vec3(1.), cl*.85);
  float ndl = dot(N, normalize(uSun));
  float day = smoothstep(-.06, .35, ndl);
  vec3 col = alb * (0.015 + day*1.15);
  // specular glint on water
  vec3 H = normalize(normalize(uSun)+V);
  float spec = pow(max(dot(N,H),0.), 90.) * (1.-land) * (1.-cl) * day;
  col += vec3(.7,.85,1.) * spec * .6;
  // city lights on night side land
  float cityMask = land * (1.-smoothstep(-.12,.02,ndl)) * smoothstep(.62,.8,fbm(n*26.)) * (1.-ice) * (1.-cl*.8);
  col += vec3(1.,.72,.35) * cityMask * .9;
  // atmosphere rim
  float fres = pow(1. - max(dot(N,V),0.), 3.0);
  vec3 atm = mix(vec3(.12,.32,.8), vec3(.55,.8,1.), day);
  col += atm * fres * (0.25 + day*1.1);
  col = col / (1. + col*.35);
  gl_FragColor = vec4(pow(col, vec3(0.92)), uOpacity);
}`;

const atmoFrag = /* glsl */ `
varying vec3 vWN; varying vec3 vWP; uniform float uOpacity; uniform vec3 uSun;
void main(){
  vec3 N = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  float f = pow(max(0.0, 0.62 - dot(N,V)), 2.2) * 2.4;
  float day = smoothstep(-.4, .5, dot(-N, normalize(uSun))*-1.0);
  gl_FragColor = vec4(vec3(.25,.55,1.)*f, f*uOpacity*(.35+day*.65));
}`;

export function Planet({ space, position = [-60, 26, -230], radius = 100 }: { space: MutableRefObject<number>; position?: [number, number, number]; radius?: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const atmo = useRef<THREE.ShaderMaterial>(null);
  const grp = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uSun: { value: new THREE.Vector3(0.9, 0.35, 0.55) }, uOpacity: { value: 0 }, uTime: { value: 0 } }), []);
  const aUniforms = useMemo(() => ({ uSun: uniforms.uSun, uOpacity: { value: 0 } }), [uniforms]);
  useFrame((s) => {
    const o = space.current;
    uniforms.uOpacity.value = o;
    aUniforms.uOpacity.value = o;
    uniforms.uTime.value = s.clock.elapsedTime;
    if (grp.current) {
      grp.current.visible = o > 0.001;
      grp.current.rotation.y = s.clock.elapsedTime * 0.004;
    }
  });
  return (
    <group ref={grp} position={position} visible={false}>
      <mesh>
        <sphereGeometry args={[radius, quality.planetSegments, quality.planetSegments]} />
        <shaderMaterial ref={mat} vertexShader={planetVert} fragmentShader={planetFrag} uniforms={uniforms} transparent depthWrite={false} />
      </mesh>
      <mesh scale={1.07}>
        <sphereGeometry args={[radius, 48, 48]} />
        <shaderMaterial ref={atmo} vertexShader={planetVert} fragmentShader={atmoFrag} uniforms={aUniforms} transparent side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function Stars({ opacity }: { opacity: MutableRefObject<number> }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = quality.stars;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    let seed = 1337;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < n; i++) {
      const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, r = Math.sqrt(1 - u * u);
      const R = 500 + rnd() * 100;
      pos.set([r * Math.cos(t) * R, u * R, r * Math.sin(t) * R], i * 3);
      const b = 0.35 + Math.pow(rnd(), 3) * 0.65;
      const tint = rnd();
      col.set([b * (0.8 + tint * 0.2), b * 0.92, b * (1 - tint * 0.15)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, []);
  useFrame(() => {
    const m = ref.current?.material as THREE.PointsMaterial | undefined;
    if (m) m.opacity = opacity.current;
  });
  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial size={1.6} sizeAttenuation={false} vertexColors transparent opacity={0} depthWrite={false} toneMapped={false} />
    </points>
  );
}

/** Thin ice-blue horizon rings around the car, visible in the BEYOND scene. */
export function HorizonRings({ space }: { space: MutableRefObject<number> }) {
  const grp = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = grp.current;
    if (!g) return;
    g.visible = space.current > 0.01;
    g.children.forEach((c, i) => ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = space.current * (0.5 - i * 0.12));
  });
  return (
    <group ref={grp} rotation-x={-Math.PI / 2} position-y={0.006} visible={false}>
      {[4.2, 7.5, 12, 19].map((r) => (
        <mesh key={r}>
          <ringGeometry args={[r, r + 0.025 + r * 0.004, 128]} />
          <meshBasicMaterial color="#a9eaff" transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
