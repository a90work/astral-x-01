import { chromium } from '/tmp/pw/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p = await (await b.newContext({viewport:{width:1280,height:800}})).newPage();
const errs=[]; p.on('console',m=>{ if(m.type()==='error') errs.push(m.text().slice(0,300)); }); p.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,300)));
await p.goto('file:///home/user/sandbox/dist/index.html?q=low#/gallery');
await p.waitForFunction(()=>document.documentElement.classList.contains('is-ready'),null,{timeout:60000});
console.log('headers on gallery:', await p.locator('header').count(), 'nav a:', await p.locator('header nav a').count());
await p.evaluate(()=>{location.hash='#/'}); await p.waitForTimeout(3000);
console.log('after hash->/ : root children', await p.evaluate(()=>document.getElementById('root').innerHTML.length), 'headers', await p.locator('header').count());
console.log('errs', errs.join('\n')||'none');
for (const t of ['The Machine','Engineering','Our Origin','Gallery']) { await p.locator('header nav a',{hasText:t}).first().click({timeout:8000}).catch(e=>console.log('click fail',t)); await p.waitForTimeout(600); console.log('nav',t,'->',await p.evaluate(()=>location.hash)); }
console.log('errs', errs.join('\n')||'none'); await b.close();
