// Share Chain Gang: a code, a link and a flyer picture that hold only the app's address
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import {tabAware} from './tabs.mjs';
import fs from 'fs';
const URL=process.argv[2],APP='https://chaingang.danalytics.tech/';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};const errs=[];
const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',acceptDownloads:true,permissions:['clipboard-read','clipboard-write']});
await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
const p=tabAware(await ctx.newPage());p.on('pageerror',e=>errs.push(e.message));
// a phone with a saved round and a card in progress: none of it may leak into the code
await p.addInitScript(()=>{localStorage.setItem('cg-seen-info','true');if(!localStorage.getItem('cr-rounds2'))localStorage.setItem('cr-rounds2',JSON.stringify([{id:'s1',course:'pony',courseName:'Carson Ridge: Pony Express',par:[3,3,3,3,3,3,3,3,3],level:'int',date:'2026-12-01',notes:'secret note',saved:1000,players:[{name:'Zebulon',scores:[3,3,3,3,3,3,3,3,3]}]}]))});
p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(500);
// stop the phone share sheet from opening in the test: make it look like a computer
await p.evaluate(()=>{try{Object.defineProperty(navigator,'share',{value:undefined,configurable:true});Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true})}catch{}});
const readQR=sel=>p.evaluate(async sel=>{if(!window.jsQR)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/jsQR.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const c=document.querySelector(sel),d=c.getContext('2d').getImageData(0,0,c.width,c.height),r=jsQR(d.data,c.width,c.height);return r&&r.data},sel);
console.log('THE CODE');
await p.locator('#sharefoot').scrollIntoViewIfNeeded();await p.click('#sharefoot');await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelector('#appd').open),'the footer link opens Share Chain Gang');
const txt=await readQR('#appqr');console.log('   the code says:',txt);
ok(txt===APP,'the code holds the web address and nothing else');
ok((await p.textContent('#appurl'))==='chaingang.danalytics.tech','the address is printed under the disc');
await p.screenshot({path:'shots/v26-share-app.png'});
console.log('THE LINK');
await p.click('#appcopy');await p.waitForTimeout(200);
ok(await p.evaluate(()=>navigator.clipboard.readText())===APP&&/copied/i.test(await p.textContent('#appmsg')),'Copy puts the plain link on the clipboard and says so');
await p.evaluate(()=>navigator.clipboard.writeText('x'));await p.click('#appsend');await p.waitForTimeout(200);
ok(await p.evaluate(()=>navigator.clipboard.readText())===APP,'Send the link falls back to copying where there is no share menu');
console.log('THE PICTURE');
const dl=p.waitForEvent('download');await p.click('#apppic');const d=await dl;const file=await d.path();fs.copyFileSync(file,'shots/v26-share-flyer.png');
ok(d.suggestedFilename()==='chain-gang-try-it.png','Save as a picture downloads '+d.suggestedFilename());
const b64=fs.readFileSync(file).toString('base64');
const pic=await p.evaluate(async b64=>{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src='data:image/png;base64,'+b64});const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
  const full=g.getImageData(0,0,c.width,c.height),r=jsQR(full.data,c.width,c.height);
  // also at a third of the size, as a phone would see it across a table
  const s=document.createElement('canvas');s.width=360;s.height=450;const sg=s.getContext('2d');sg.drawImage(im,0,0,360,450);const sm=sg.getImageData(0,0,360,450),r2=jsQR(sm.data,360,450);
  return{w:im.width,h:im.height,qr:r&&r.data,small:r2&&r2.data}},b64);
console.log('   picture',pic.w+'×'+pic.h,'code says',pic.qr);
ok(pic.w===1080&&pic.h===1350,'the picture is 1080 × 1350 (fits Instagram and prints on a page)');
ok(pic.qr===APP&&pic.small===APP,'the code in the picture scans, full size and shrunk to a third');
ok(/Picture downloaded/.test(await p.textContent('#appmsg')),'it says the picture was downloaded');
const dump=JSON.stringify([txt,pic.qr]);ok(!/Zebulon|secret|pony|join=|chal=/.test(dump),'no player name, note, round or invite is in either code');
await p.click('#appd button[value="close"]');
console.log('FROM THE CADDY');
await p.click('#cdshare');await p.waitForTimeout(400);ok(await p.evaluate(()=>document.querySelector('#appd').open)&&await readQR('#appqr')===APP,'Share the app on the Caddy page opens the same code');
console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');await b.close();process.exit(fails||errs.length?1:0);
