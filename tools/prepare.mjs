import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, KHRMaterialsVariants } from '@gltf-transform/extensions';
import { prune, dedup, textureCompress, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const VARIANT = process.argv[2] || 'Torched Graphite';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const doc = await io.read('raw/CarConcept.glb');
const root = doc.getRoot();
const tex = root.listTextures();
// 1) Replace third-party (Khronos) branding with ASTRAL branding
const plate = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="128"><rect width="512" height="128" fill="#0a0d12"/><rect x="6" y="6" width="500" height="116" fill="none" stroke="#b7c4d0" stroke-width="2"/><text x="256" y="78" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="58" letter-spacing="14" fill="#e8eef3" text-anchor="middle">ASTRAL</text><text x="256" y="108" font-family="Helvetica,Arial,sans-serif" font-size="16" letter-spacing="9" fill="#a9eaff" text-anchor="middle">X-01</text></svg>`;
tex[3].setImage(new Uint8Array(await sharp(Buffer.from(plate)).png().toBuffer()));
const side = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#1e1e1e"/><g transform="translate(95 512) rotate(-90)"><text x="0" y="0" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="34" letter-spacing="10" fill="#8a949c" text-anchor="middle">ASTRAL</text></g></svg>`;
tex[10].setImage(new Uint8Array(await sharp(Buffer.from(side)).png().toBuffer()));
// 2) Bake chosen paint variant, strip variants extension
const vext = root.listExtensionsUsed().find(e=>e.extensionName==='KHR_materials_variants');
const variant = vext.listVariants().find(v=>v.getName()===VARIANT);
if(!variant) throw new Error('variant not found');
let baked=0;
root.listMeshes().forEach(m=>m.listPrimitives().forEach(p=>{
  const ext = p.getExtension('KHR_materials_variants'); if(!ext) return;
  ext.listMappings().forEach(map=>{ if(map.listVariants().includes(variant)){ p.setMaterial(map.getMaterial()); baked++; } });
  p.setExtension('KHR_materials_variants', null);
}));
vext.dispose();
console.log('baked primitives', baked);
await doc.transform(prune(), dedup(), reorder({encoder: MeshoptEncoder, level:'medium'}),
  textureCompress({encoder: sharp, targetFormat:'webp', resize:[1024,1024], quality:82}), prune());
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method: EXTMeshoptCompression.EncoderMethod.QUANTIZE});
fs.mkdirSync('out',{recursive:true});
await io.write('out/astral-x01.glb', doc);
console.log('size KB', Math.round(fs.statSync('out/astral-x01.glb').size/1024));
