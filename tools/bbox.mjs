import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const doc = await io.read('out/astral-x01.glb');
const f=v=>v.toFixed(2);
const rows=[];
doc.getRoot().listNodes().forEach(n=>{ const m=n.getMesh(); if(!m) return; const W=n.getWorldMatrix(); let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
 m.listPrimitives().forEach(p=>{ const a=p.getAttribute('POSITION'); const lo=a.getMin([]),hi=a.getMax([]);
  for(const x of [lo[0],hi[0]])for(const y of [lo[1],hi[1]])for(const z of [lo[2],hi[2]]){ const w=[W[0]*x+W[4]*y+W[8]*z+W[12], W[1]*x+W[5]*y+W[9]*z+W[13], W[2]*x+W[6]*y+W[10]*z+W[14]]; for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],w[i]);mx[i]=Math.max(mx[i],w[i]);} } });
 // root rotates -90 about X : world (x, z, -y)
 const R=(v)=>v; rows.push(`${(n.getName()||'(tire)').padEnd(28)} par=${(n.getParentNode()?.getName()||'-').padEnd(22)} x[${f(mn[0])},${f(mx[0])}] y[${f(mn[2])},${f(mx[2])}] z[${f(-mx[1])},${f(-mn[1])}]`); });
console.log(rows.join('\n'));
