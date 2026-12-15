import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const doc = await io.read(process.argv[2]);
const root = doc.getRoot();
function bbox(n){ try{ const m=n.getMesh(); return m? m.listPrimitives().map(p=>p.getAttribute('POSITION').getCount()).reduce((a,b)=>a+b,0):0;}catch{return 0} }
function walk(n,d){ const t=n.getTranslation().map(v=>+v.toFixed(2)); const r=n.getRotation().map(v=>+v.toFixed(2)); const s=n.getScale().map(v=>+v.toFixed(2));
 console.log(' '.repeat(d*2)+(n.getName()||'(noname)')+(n.getMesh()?` [mesh ${n.getMesh().getName()} v=${bbox(n)} mat=${n.getMesh().listPrimitives().map(p=>p.getMaterial()?.getName()).join(',')}]`:'')+` T=${t} R=${r} S=${s}`);
 n.listChildren().forEach(c=>walk(c,d+1)); }
root.listScenes().forEach(s=>s.listChildren().forEach(n=>walk(n,0)));
console.log('textures',root.listTextures().map(t=>t.getName()+':'+t.getMimeType()+':'+t.getSize()?.join('x')+':'+Math.round(t.getImage().byteLength/1024)+'KB'));
console.log('anims',root.listAnimations().length,'ext',root.listExtensionsUsed().map(e=>e.extensionName));
