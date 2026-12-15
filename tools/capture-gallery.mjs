// Renders gallery stills from the real model. Requires: npm run build, and playwright-core + chromium (see README "Regenerating gallery").
import { chromium } from '/tmp/pw/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const views = process.argv.length > 2 ? process.argv.slice(2) : ['front','side','rear','interior','wheel','materials','night','space'];
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
fs.mkdirSync('src/assets/gallery',{recursive:true});
for (const v of views) {
  await p.goto('about:blank');
  await p.goto(`file://${process.cwd()}/dist/index.html?q=mid#/capture?v=${v}`);
  await p.waitForFunction(()=>window.__captureReady===true,null,{timeout:170000});
  await p.screenshot({path:`src/assets/gallery/${v}.jpg`,type:'jpeg',quality:80,timeout:120000});
  console.log('captured',v);
  await p.evaluate(()=>{window.__captureReady=false});
}
await b.close();
