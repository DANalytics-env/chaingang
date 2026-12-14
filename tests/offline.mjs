// The real service worker: saved for offline, updates stay in step, and a half-arrived update cannot break the saved copy
import {chromium} from 'playwright-core';
import fs from 'fs';import os from 'os';import path from 'path';
import {CHROME} from './env.mjs';import {serve} from './server.mjs';
const SITE=path.join(import.meta.dirname,'..'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'cg-offline-')),PORT=+(process.env.PORT2||8112),URL=`http://localhost:${PORT}/`;
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const html=fs.readFileSync(SITE+'/index.html','utf8'),sw=fs.readFileSync(SITE+'/sw.js','utf8');
const ver=(sw.match(/const VERSION = "v(\d+)"/)||[])[1];
fs.cpSync(SITE,TMP,{recursive:true,filter:f=>!/(^|[\\/])(node_modules|tests|\.git|\.github|netlify|db)([\\/]|$)/.test(path.relative(SITE,f))});
const srv=await serve(TMP,PORT);
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const errs=[];
try{
const ctx=await b.newContext({viewport:{width:390,height:800},isMobile:true,hasTouch:true,serviceWorkers:'allow'});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>localStorage.setItem('cg-seen-info','true'));
console.log('FIRST VISIT, then no signal');
await p.goto(URL);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);
const keys=async()=>p.evaluate(async()=>{const o={};for(const k of await caches.keys())o[k]=(await (await caches.open(k)).keys()).map(r=>r.url.replace(location.origin+'/',''));return o});
let K=await keys();console.log('   saved:',Object.keys(K).join(', '),'·',(K['chaingang-v'+ver]||[]).filter(u=>/app\./.test(u)).join(', '));
ok(K['chaingang-v'+ver]&&K['chaingang-v'+ver].includes('app.js?v='+ver)&&K['chaingang-v'+ver].includes('app.css?v='+ver),'the service worker saved app.js and app.css under this version');
await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>!!document.querySelector('#board').children.length&&getComputedStyle(document.querySelector('#tabs')).position==='fixed'),'with no signal the app opens, scripted and styled');
await p.click('#tabs [data-tab="caddy"]');ok(await p.evaluate(()=>document.querySelector('#caddyh').getClientRects().length>0),'…and works (Caddy opens)');
await ctx.setOffline(false);
console.log('A NEW VERSION IS DEPLOYED');
const nv=String(+ver+1);
fs.writeFileSync(TMP+'/sw.js',sw.replace(`const VERSION = "v${ver}"`,`const VERSION = "v${nv}"`));
fs.writeFileSync(TMP+'/index.html',html.replaceAll('?v='+ver,'?v='+nv).replace('<body>','<body data-page="'+nv+'">'));
fs.appendFileSync(TMP+'/app.js','\ndocument.body.dataset.script=document.body.dataset.page==="'+nv+'"?"'+nv+'":"MISMATCH";\n');
await p.goto(URL);await p.waitForTimeout(600);
let st=await p.evaluate(()=>({page:document.body.dataset.page,script:document.body.dataset.script,ok:!!document.querySelector('#board').children.length}));console.log('   first open after the deploy:',JSON.stringify(st));
ok(st.ok&&st.page===nv&&st.script===nv,'first open after a deploy: new page and new script arrive together');
await p.waitForTimeout(2500);K=await keys();console.log('   saved now:',Object.keys(K).join(', '));
ok(Object.keys(K).length===1&&K['chaingang-v'+nv]&&K['chaingang-v'+nv].includes('app.js?v='+nv),'the new service worker saved the new set and removed the old one');
await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
st=await p.evaluate(()=>({page:document.body.dataset.page,script:document.body.dataset.script,ok:!!document.querySelector('#board').children.length}));
ok(st.ok&&st.page===nv&&st.script===nv,'with no signal the new version opens, page and script still matching');
console.log('A DEPLOY ARRIVES ON ONE WEAK BAR (page loads, script does not)');
await ctx.setOffline(false);const nv2=String(+nv+1);
fs.writeFileSync(TMP+'/sw.js',sw.replace(`const VERSION = "v${ver}"`,`const VERSION = "v${nv2}"`));
fs.writeFileSync(TMP+'/index.html',html.replaceAll('?v='+ver,'?v='+nv2).replace('<body>','<body data-page="'+nv2+'">'));
await ctx.route(u=>/app\.(js|css)\?v=/.test(u.href)&&u.href.includes('v='+nv2),r=>r.abort());   // the new script and style never arrive
await ctx.route(u=>/sw\.js/.test(u.href),r=>r.abort());                                        // and the new service worker cannot install
await p.goto(URL).catch(()=>{});await p.waitForTimeout(600);
await ctx.setOffline(true);await p.reload().catch(()=>{});await p.waitForTimeout(800);
st=await p.evaluate(()=>({page:document.body.dataset.page,script:document.body.dataset.script,ok:!!document.querySelector('#board')&&!!document.querySelector('#board').children.length}));console.log('   then offline:',JSON.stringify(st));
ok(st.ok&&st.page===nv&&st.script===nv,'the saved copy is still the last complete version, so the next open with no signal works');
}finally{await b.close();srv.close()}
const real=errs.filter(e=>!/MISMATCH/.test(e));
console.log(real.length?'PAGE ERRORS:\n'+real.join('\n'):'no page errors');
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');process.exit(fails||real.length?1:0);
