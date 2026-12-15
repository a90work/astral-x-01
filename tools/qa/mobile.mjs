import { chromium } from '/tmp/pw/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const mk=async(w,h,m)=>{const p=await (await b.newContext({viewport:{width:w,height:h},hasTouch:m,isMobile:m})).newPage(); p.errs=[]; p.on('console',x=>{if(x.type()==='error')p.errs.push(x.text().slice(0,160))}); p.on('pageerror',e=>p.errs.push('PAGEERROR '+e.message.slice(0,160))); return p;};
const open=async(p,r)=>{ await p.goto('about:blank'); await p.goto(`file:///home/user/sandbox/dist/index.html?q=low#${r}`); await p.waitForFunction(()=>document.documentElement.classList.contains('is-ready'),null,{timeout:90000}); await p.waitForTimeout(1200); };
const out=[];
const m=await mk(390,800,true);
for (const r of ['/','/machine','/engineering','/origin','/gallery']) { await open(m,r); const [sw,cw]=await m.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]); out.push(`mobile ${r}: scrollWidth=${sw} clientWidth=${cw} ${sw>cw?'OVERFLOW':'ok'}`); }
await m.screenshot({path:'tools/qa/out/mob_gallery.jpg',type:'jpeg',quality:60}); 
out.push('mobile errs: '+(m.errs.join(' | ')||'none'));
const d=await mk(1280,800,false); await open(d,'/gallery');
await d.click('figure button >> nth=2'); await d.waitForTimeout(700);
const dlg=await d.locator('[role=dialog]').count(); await d.keyboard.press('ArrowRight'); await d.waitForTimeout(300);
const n4=await d.locator('[role=dialog] >> text=/04/').count(); await d.keyboard.press('Escape'); await d.waitForTimeout(300);
out.push(`lightbox open=${dlg} next=${n4>0} escClose=${(await d.locator('[role=dialog]').count())===0}`);
await open(d,'/machine'); await d.waitForTimeout(3000);
await d.getByRole('button',{name:'Left Door'}).click(); await d.waitForTimeout(3000);
out.push('machine: left door panel heading count='+await d.getByRole('heading',{name:'Left Door'}).count());
out.push('desktop errs: '+(d.errs.join(' | ')||'none'));
console.log('REPORT\n'+out.join('\n')); await b.close();
