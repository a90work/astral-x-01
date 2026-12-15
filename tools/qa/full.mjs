import { chromium } from '/tmp/pw/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const report=[];
async function page(w,h,mobile=false){ const c=await b.newContext({viewport:{width:w,height:h},hasTouch:mobile,isMobile:mobile}); const p=await c.newPage(); p.errs=[]; p.on('console',m=>{ if(m.type()==='error') p.errs.push(m.text().slice(0,200)); }); p.on('pageerror',e=>p.errs.push('PAGEERROR '+e.message.slice(0,200))); return p; }
const open=async(p,route,q='low')=>{ await p.goto(`file:///home/user/sandbox/dist/index.html?q=${q}#${route}`); await p.waitForFunction(()=>document.documentElement.classList.contains('is-ready'),null,{timeout:60000}); await p.waitForTimeout(1500); };
const shot=async(p,n)=>{ await p.screenshot({path:`tools/qa/out/${n}.jpg`,type:'jpeg',quality:70,timeout:150000}); console.log('shot',n); };
const ovf=async(p,n)=>{ const r=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]); report.push(`${n}: scrollWidth=${r[0]} clientWidth=${r[1]} ${r[0]>r[1]?'OVERFLOW':'ok'}`); };
// static routes (desktop)
let p = await page(1280,800);
for (const r of ['/gallery','/origin']) { await open(p,r); await ovf(p,'desktop '+r); await p.evaluate(()=>window.scrollTo(0,500)); await p.waitForTimeout(1200); await shot(p,'d_'+r.slice(1)); }
// gallery lightbox
await open(p,'/gallery'); await p.click('figure button >> nth=2'); await p.waitForTimeout(800); const dlg=await p.locator('[role=dialog]').count(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); const cap=await p.locator('[role=dialog] >> text=/04/').count(); await p.keyboard.press('Escape'); await p.waitForTimeout(300); report.push(`lightbox opens=${dlg} next-arrow-moves=${cap>0} esc-closes=${(await p.locator('[role=dialog]').count())===0}`);
report.push('desktop errs: '+(p.errs.join(' | ')||'none'));
// machine
p = await page(1100,700); await open(p,'/machine'); await p.waitForTimeout(2500);
await p.getByRole('button',{name:/Exploded view/}).click(); await p.waitForTimeout(9000); await shot(p,'m_exploded');
await p.getByRole('button',{name:'Left Door'}).click(); await p.waitForTimeout(7000); await shot(p,'m_door');
report.push('door panel shown: '+(await p.getByRole('heading',{name:'Left Door'}).count()));
await p.getByRole('button',{name:'Complete vehicle'}).click(); await p.getByRole('button',{name:/Assemble/}).click(); await p.waitForTimeout(8000);
report.push('machine errs: '+(p.errs.join(' | ')||'none'));
// engineering
await open(p,'/engineering'); await p.evaluate(()=>document.getElementById('sec-drive').scrollIntoView({block:'center'})); await p.waitForTimeout(7000); await shot(p,'e_drive'); report.push('eng errs: '+(p.errs.join(' | ')||'none'));
// home story exploded + beyond
await open(p,'/'); for (const [u,n] of [[5.2,'h_engineering'],[8.7,'h_beyond']]) { await p.evaluate(y=>window.scrollTo(0,y),u*700); await p.waitForTimeout(9000); await shot(p,n); }
report.push('home errs: '+(p.errs.join(' | ')||'none'));
// mobile
const m = await page(390,800,true); await open(m,'/'); await ovf(m,'mobile /'); await m.evaluate(()=>window.scrollTo(0,800*2)); await m.waitForTimeout(6000); await shot(m,'mob_home');
for (const r of ['/machine','/engineering','/origin','/gallery']) { await open(m,r); await ovf(m,'mobile '+r); }
report.push('mobile errs: '+(m.errs.join(' | ')||'none'));
console.log('REPORT\n'+report.join('\n')); await b.close();
