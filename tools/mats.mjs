import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(process.argv[2]);
const r=doc.getRoot();
console.log(r.listMaterials().map(m=>m.getName()+' c='+m.getBaseColorFactor().map(v=>+v.toFixed(2))+' m='+m.getMetallicFactor()+' r='+m.getRoughnessFactor()+' bt='+(m.getBaseColorTexture()?'y':'n')).join('\n'));
const v=r.listExtensionsUsed().find(e=>e.extensionName==='KHR_materials_variants'); console.log('variants', v?.listVariants?.().map(x=>x.getName()));
console.log(r.listTextures().map((t,i)=>i+':'+t.getURI()+t.getSize()+':'+Math.round(t.getImage().byteLength/1024)+'KB').join(' | '));
console.log('cams',r.listCameras().length,'lights?');
