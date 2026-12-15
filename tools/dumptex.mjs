import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp'; import fs from 'fs';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('raw/CarConcept.glb');
const r=doc.getRoot();
// which material uses which texture
const out=[];
r.listMaterials().forEach(m=>{ const ts=[['base',m.getBaseColorTexture()],['norm',m.getNormalTexture()],['emi',m.getEmissiveTexture()],['occ',m.getOcclusionTexture()],['mr',m.getMetallicRoughnessTexture()]].filter(x=>x[1]).map(([k,t])=>k+'#'+r.listTextures().indexOf(t)); if(ts.length) out.push(m.getName()+': '+ts.join(',')); });
console.log(out.join('\n'));
fs.mkdirSync('/tmp/tex',{recursive:true});
const ts=r.listTextures(); const sel=[6,7,9,10,12,13,0,1,3];
const tiles=[]; for(const i of sel){ tiles.push({input: await sharp(Buffer.from(ts[i].getImage())).resize(256,256,{fit:'contain',background:'#444'}).flatten({background:'#444'}).png().toBuffer(), i}); }
const comp=sharp({create:{width:256*5,height:256*2,channels:3,background:'#222'}}).composite(tiles.map((t,k)=>({input:t.input,left:(k%5)*256,top:Math.floor(k/5)*256})));
await comp.png().toFile('/tmp/tex/sheet.png'); console.log('order',sel);
