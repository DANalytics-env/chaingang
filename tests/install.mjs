// Install prompt (v28): after the first saved round, offer to put Chain Gang on the home screen
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const FIREFOX='Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
// rounds: how many saved rounds the phone starts with. card: a full card ready to save. ua: pretend to be another browser. home: opened from the home screen icon.
async function phone({rounds=0,card=false,ua,home='',wide=false}={}){
  const ctx=await b.newContext({viewport:wide?{width:1200,height:800}:{width:390,height:800},deviceScaleFactor:2,isMobile:!wide,hasTouch:!wide,serviceWorkers:'block',timezoneId:'America/Los_Angeles',...(ua?{userAgent:ua}:{})});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(({rounds,card,home})=>{
    if(home==='ios')Object.defineProperty(Navigator.prototype,'standalone',{value:true,configurable:true}); // how an iPhone says "opened from the home screen"
    if(home==='chrome'){const mm=window.matchMedia.bind(window);window.matchMedia=q=>/display-mode:\s*standalone/.test(q)?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:mm(q)} // how Chrome says it
    if(localStorage.getItem('cg-seen-info'))return; // a reload keeps what the app saved
    localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
    const par=Array(9).fill(3);
    if(rounds)localStorage.setItem('cr-rounds2',JSON.stringify([...Array(rounds).keys()].map(n=>({id:'s'+n,course:'pony',courseName:'Carson Ridge: Pony Express',par,level:'int',date:'2026-12-0'+(n+1),notes:'',saved:1000+n,players:[{name:'Dan',scores:par.map(v=>v+1)}],throws:[]}))));
    if(card)localStorage.setItem('cr-draft2',JSON.stringify({course:'pony',date:new Date().toLocaleDateString('en-CA'),notes:'',throws:[],level:'int',players:[{name:'Dan',scores:par.map(v=>v+1)}]}));
  },{rounds,card,home});
  p.setDefaultTimeout(5000);await p.goto(URL);await p.waitForTimeout(500);
  // what Chrome does when the app can be installed: it hands the page an event with a prompt() to call later
  const offer=(outcome='accepted')=>p.evaluate(outcome=>{const e=new Event('beforeinstallprompt',{cancelable:true});window.__prompts=0;e.prompt=()=>{window.__prompts++;return Promise.resolve()};e.userChoice=Promise.resolve({outcome});window.dispatchEvent(e);return e.defaultPrevented},outcome);
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),wait=ms=>p.waitForTimeout(ms),mem=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-install')||'null'));
  return{ctx,p,offer,seen,text,wait,mem};
}

console.log('BEFORE THE FIRST ROUND');
const A=await phone({card:true});
if(await A.p.evaluate(()=>!!document.querySelector('dialog[open]')))await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
ok(await A.offer()===true,'Chrome says the app can be installed, and the app holds that offer for later (no browser pop-up yet)');
ok(!(await A.seen('#inst'))&&!(await A.seen('#instr')),'no install prompt while there is no saved round');
ok(await A.seen('#instfoot'),'the footer has a quiet "Install Chain Gang on this device" link for anyone looking');
const ver=await A.p.evaluate(async()=>({foot:document.querySelector('#verfoot').textContent,sw:((await (await fetch('sw.js')).text()).match(/const VERSION = "v(\d+)"/)||[])[1]}));
console.log('   footer says:',ver.foot,'· sw.js is v'+ver.sw);
ok(ver.foot==='Version '+ver.sw,'the footer names the version that is running, and it matches sw.js (so a screenshot shows which version a phone has)');
console.log('SAVING THE FIRST ROUND');
await A.p.locator('#save').scrollIntoViewIfNeeded();await A.p.click('#save');await A.wait(600);
ok(await A.p.evaluate(()=>document.querySelector('#recap').open&&JSON.parse(localStorage.getItem('cr-rounds2')).length===1),'the round is saved and the recap opens');
ok(await A.seen('#instr')&&await A.seen('#instr [data-inst="go"]')&&/home screen/.test(await A.text('#instr')),'the recap now offers: Put Chain Gang on your home screen, with an Install button');
ok(await A.p.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);return .299*m[0]+.587*m[1]+.114*m[2]},box=document.querySelector('#instr'),t=box.querySelector('span'),n=box.querySelector('[data-inst="no"]');
  return Math.abs(lum(getComputedStyle(t).color)-lum(getComputedStyle(box).backgroundColor))>110&&Math.abs(lum(getComputedStyle(n).color)-lum(getComputedStyle(n).backgroundColor))>110}),'its words can be read on the dark recap screen (dark text on the light box)');
await A.p.locator('#instr').scrollIntoViewIfNeeded();await A.p.screenshot({path:'shots/v28-install-recap.png'});
await A.p.click('#rcdone');await A.wait(200);
ok(await A.seen('#inst [data-inst="go"]'),'after the recap is closed the same prompt waits on the Card page');
await A.p.locator('#inst').scrollIntoViewIfNeeded();await A.p.screenshot({path:'shots/v28-install-card.png'});
await A.p.click('#inst [data-inst="go"]');await A.wait(200);
ok(await A.p.evaluate(()=>window.__prompts)===1,'Install Chain Gang opens the browser\'s own install window, once');
ok(!(await A.seen('#inst'))&&!(await A.seen('#instr'))&&await A.mem()==='done','the player said yes: the prompt is gone and that is remembered');
await A.p.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));await A.wait(100);
ok(!(await A.seen('#inst'))&&!(await A.seen('#instfoot')),'once installed, nothing about installing is shown, the footer link included');
await A.ctx.close();

console.log('NOT NOW');
const B=await phone({rounds:1});await B.offer();await B.wait(100);
ok(await B.seen('#inst [data-inst="go"]')&&await B.seen('#inst [data-inst="no"]'),'a phone that already has a saved round sees the prompt on the Card page when it opens');
await B.p.locator('#inst').scrollIntoViewIfNeeded();await B.p.click('#inst [data-inst="no"]');await B.wait(100);
ok(!(await B.seen('#inst'))&&await B.mem()==='no'&&await B.p.evaluate(()=>window.__prompts)===0,'Not now hides it without opening anything');
await B.p.reload();await B.wait(500);await B.offer();await B.wait(100);
ok(!(await B.seen('#inst')),'it stays hidden the next time the app opens');
ok(await B.seen('#instfoot'),'but the footer link is still there');
await B.p.locator('#instfoot a').scrollIntoViewIfNeeded();await B.p.click('#instfoot a');await B.wait(300);
ok(await B.seen('#inst [data-inst="go"]')&&await B.p.evaluate(()=>{const r=document.querySelector('#inst').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}),'tapping the footer link brings the prompt back, in view');
console.log('   the player opens the install window, then backs out');
await B.p.reload();await B.wait(500);await B.offer('dismissed');await B.p.evaluate(()=>localStorage.setItem('cg-install','""'));await B.p.reload();await B.wait(500);await B.offer('dismissed');await B.wait(100);
await B.p.locator('#inst').scrollIntoViewIfNeeded();await B.p.click('#inst [data-inst="go"]');await B.wait(200);
ok(await B.p.evaluate(()=>window.__prompts)===1&&!(await B.seen('#inst'))&&await B.mem()==='no','backing out of the browser\'s window counts as not now');
await B.ctx.close();

console.log('IPHONE (no install event there)');
const I=await phone({rounds:1,ua:IPHONE});
const it=await I.text('#inst');console.log('   ',it.replace(/\s+/g,' ').slice(0,260));
ok(await I.seen('#inst')&&/Share/.test(it)&&/Add to Home Screen/.test(it)&&/Tap Add/.test(it.replace(/\s+/g,' ')),'an iPhone gets the three taps: Share, Add to Home Screen, Add');
ok(!(await I.seen('#inst [data-inst="go"]'))&&await I.seen('#inst svg'),'there is no Install button to tap (iPhones do not allow one), and the Share symbol is drawn');
await I.p.locator('#inst').scrollIntoViewIfNeeded();await I.p.screenshot({path:'shots/v28-install-iphone.png'});
await I.p.click('#inst [data-inst="no"]');await I.wait(100);
ok(!(await I.seen('#inst'))&&await I.mem()==='no','Got it hides the steps for good');
await I.ctx.close();
const I0=await phone({rounds:0,ua:IPHONE});
if(await I0.p.evaluate(()=>!!document.querySelector('dialog[open]')))await I0.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
ok(!(await I0.seen('#inst')),'an iPhone with no saved round is not asked yet');await I0.ctx.close();
const IH=await phone({rounds:1,ua:IPHONE,home:'ios'});
ok(!(await IH.seen('#inst'))&&!(await IH.seen('#instfoot'))&&/Installed on this device/.test(await IH.text('#verfoot')),'an iPhone that opened the app from its home screen icon is never asked, and its footer says Installed');await IH.ctx.close();

console.log('ALREADY INSTALLED on Chrome or Android');
const S=await phone({rounds:1,home:'chrome'});await S.offer();await S.wait(100);
ok(await S.p.evaluate(()=>matchMedia('(display-mode: standalone)').matches)&&!(await S.seen('#inst'))&&!(await S.seen('#instfoot')),'opened from its own icon: no prompt and no footer link');
ok(/^Version \d+ · ✓ Installed on this device$/.test(await S.text('#verfoot')),'and the footer says so: '+await S.text('#verfoot'));
await S.ctx.close();

console.log('A BROWSER THAT CANNOT INSTALL (Firefox on a computer)');
const F=await phone({rounds:1,ua:FIREFOX,wide:true});
ok(!(await F.seen('#inst'))&&!(await F.seen('#instfoot')),'nothing is offered where it would not work');
await F.ctx.close();

console.log('ON A COMPUTER with Chrome');
const W=await phone({rounds:1,wide:true});await W.offer();await W.wait(100);
ok(await W.seen('#inst')&&/on this computer/.test(await W.text('#inst')),'the wording says "on this computer" instead of "home screen"');
await W.ctx.close();

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
await b.close();
console.log(fails||errs.length?`\n${fails} FAIL, ${errs.length} page errors`:'\nALL CHECKS PASSED');process.exit(fails||errs.length?1:0);
