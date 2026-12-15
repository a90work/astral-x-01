// usage: node tools/qa/shots.mjs <route> <w> <h> <outprefix> <q> <u1,u2,...>   (u = scroll position in viewport heights; or "px:NNN")
import { chromium } from '/tmp/pw/node_modules/playwright-core/index.mjs';
const [route='/', w='1440', h='900', out='/tmp/shot', q='mid', us='0'] = process.argv.slice(2);
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const ctx = await b.newContext({viewport:{width:+w,height:+h}, deviceScaleFactor:1, hasTouch: +w<800, isMobile: +w<800});
const p = await ctx.newPage();
const errs=[]; p.on('console',m=>{ if(['error','warning'].includes(m.type())) errs.push(m.type()+': '+m.text().slice(0,300)); }); p.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,300)));
await p.goto(`file:///home/user/sandbox/dist/index.html?q=${q}#${route}`);
await p.waitForFunction(()=>document.documentElement.classList.contains('is-ready'),null,{timeout:60000}).catch(()=>errs.push('loader never finished'));
await p.waitForTimeout(2500);
let i=0;
for (const u of us.split(',')) {
  const y = u.startsWith('px:') ? +u.slice(3) : Math.round(parseFloat(u)*(+h));
  await p.evaluate(y=>window.scrollTo(0,y), y);
  await p.waitForTimeout(+process.env.WAIT||3500);
  const f=`${out}_${i++}.jpg`; await p.screenshot({path:f, type:'jpeg', quality:72, timeout:150000}); console.log('shot',f,'y=',y);
}
const info = await p.evaluate(()=>({sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth, sh:document.documentElement.scrollHeight}));
console.log(JSON.stringify(info)); console.log('ERRORS:', errs.length? errs.join('\n'):'none');
await b.close();
