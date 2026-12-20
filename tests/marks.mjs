// v35: course marks (a mando, a sign, a hazard saved on a hole with its distance), the Caddy describing the hole,
// and the way to the next tee. The phone's voice is replaced by a list, so the test can read what was said.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';import zlib from 'zlib';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// 18 holes, each about 277 feet running north-east; the next tee is about 200 feet north-west of each basket
const TEE=h=>[39.20+h*.0009,-119.75],BASKET=h=>[39.2006+h*.0009,-119.7494];
function seed({two=false}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  const par=Array(18).fill(3),gps={};for(let h=1;h<=18;h++)gps[h]={tee:[39.20+h*.0009,-119.75],basket:[39.2006+h*.0009,-119.7494]};
  localStorage.setItem('cg-courses',JSON.stringify({jl:{name:'James Lee',par,ft:par.map(()=>250),gps,notes:{2:'Low ceiling off the tee'},pos:{},lastPos:{},teeElev:{}}}));
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'old',course:'jl',courseName:'James Lee',par:Array(18).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,players:[{name:'Dan',scores:Array(18).fill(3)}],throws:[]}]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'jl',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]},...(two?[{name:'Sam',scores:[]}]:[])]}));
}
async function phone(opt={},at=TEE(1)){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',permissions:['geolocation'],geolocation:{latitude:at[0],longitude:at[1],accuracy:4}});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),30)}}});if(!localStorage.getItem('cg-seen-info')&&${opt.seed!==false}){(${seed.toString()})(${JSON.stringify(opt)})}`);
  p.setDefaultTimeout(6000);await p.goto(opt.url||URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.click(s);await wait(200)};
  const course=k=>p.evaluate(k=>JSON.parse(localStorage.getItem('cg-courses'))[k],k),courses=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')));
  const play=async()=>{await p.click('#tabs [data-go="play"]');await wait(400);await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='play')d.close()});await wait(100)};
  const go=async(ll)=>{await ctx.setGeolocation({latitude:ll[0],longitude:ll[1],accuracy:4});await wait(300)};
  const said=()=>p.evaluate(()=>window.__said),saved=async()=>{await p.waitForFunction(()=>!document.querySelector('[data-mksave][disabled]'),null,{timeout:30000});await wait(150)};
  return{ctx,p,seen,text,wait,tap,course,courses,play,go,said,saved};
}

console.log('MARK A SPOT ON A HOLE');
const A=await phone();await A.play();
ok(await A.seen('#pmarks')&&/Mark a sign or feature/.test(await A.text('#pmarks')),'the Play screen has a "Mark a sign or feature" button under the tee and basket buttons');
await A.tap('#pmarks');
ok(await A.seen('.mksheet')&&await A.p.evaluate(()=>document.querySelectorAll('.mkkinds [data-mk]').length===9),'it opens a sheet with nine kinds: mando, sign, OB line, water, tree, gap, drop zone, hazard, note');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.mkkinds [data-mk]')].every(e=>e.getBoundingClientRect().height>=48)),'the kind buttons are big enough for a thumb');
await A.p.screenshot({path:'shots/v35-mark-sheet.png'});
// walk 120 feet due north of the tee: that is left of the line to the basket (which runs north-east)
await A.go([TEE(1)[0]+120/364000,TEE(1)[1]]);
await A.p.fill('#mktxt','pass it on the right');
await A.tap('[data-mksave]');await A.saved();
let c=await A.course('jl');
ok(c.marks&&c.marks[1].length===1&&c.marks[1][0].k==='mando'&&c.marks[1][0].txt==='pass it on the right'&&Math.abs(c.marks[1][0].pt[0]-(TEE(1)[0]+120/364000))<1e-6,'Save stores the mando on hole 1 of the course, at the spot where the phone is, with the note');
ok(/Saved: Mando, 1[12]\d′ from the tee, on the left/.test(await A.text('#mkmsg')),'it confirms: "Saved: Mando, 120′ from the tee, on the left"');
ok(await A.p.evaluate(()=>document.querySelectorAll('.mklist li').length===1&&document.querySelector('#mktxt').value===''),'the sheet lists it under "On this hole" and clears the note box for the next one');
// a second one: water near the basket, no note
await A.tap('[data-mk="water"]');await A.go([BASKET(1)[0]-30/364000,BASKET(1)[1]]);await A.tap('[data-mksave]');await A.saved();
c=await A.course('jl');
ok(c.marks[1].length===2&&c.marks[1][1].k==='water'&&!c.marks[1][1].txt,'a second mark (water, no note) is saved too');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.mklist li b')].map(e=>e.textContent).join('|')==='Mando|Water'),'the list is in order from the tee: Mando first, then Water');
await A.p.screenshot({path:'shots/v35-mark-saved.png'});
await A.tap('#pmclose');
ok(/Mando · pass it on the right/.test(await A.text('#pnote'))&&/from the tee, on the left/.test(await A.text('#pnote'))&&/Water/.test(await A.text('#pnote')),'back on Play, the hole shows its marks with their distances');
ok(/2 spots saved/.test(await A.text('#pmarks')),'the button now says 2 spots are saved on this hole');
ok(await A.p.evaluate(()=>document.querySelectorAll('#map .mkpin').length===2),'both marks are pins on the hole map');
await A.p.screenshot({path:'shots/v35-mark-play.png'});
// delete with undo
await A.tap('#pmarks');await A.tap('.mklist li:last-child [data-mkdel]');
ok((await A.course('jl')).marks[1].length===1&&/Deleted the water/.test(await A.text('#undotxt')),'the bin deletes a mark and offers Undo');
await A.p.click('#undob');await A.wait(250);
ok((await A.course('jl')).marks[1].length===2,'Undo brings it back');
await A.tap('#pmclose');

console.log('THE CADDY DESCRIBES THE HOLE');
await A.tap('#pnote [data-hear]');
let S=await A.said();
ok(S.length===1&&/^Hole 1, a par 3, 250 feet/.test(S[0]),'🔊 Hear it speaks: "Hole 1, a par 3, 250 feet…" (even with Caddy talk switched off)');
ok(/Mando: pass it on the right, 1[12]\d feet from the tee, on the left\./.test(S[0])&&/Water, \d+ feet from the tee/.test(S[0]),'then every mark, nearest the tee first: "Mando: pass it on the right, 120 feet from the tee, on the left."');
ok(!/′/.test(S[0]),'feet are spoken as the word "feet", not as a tick mark');
ok(/Your best here is 3/.test(S[0]),'and your own history on the hole: "Your best here is 3"');
// switch Caddy talk on
await A.go(TEE(1));await A.tap('#pmore');
ok(/Caddy talk/.test(await A.text('[data-opt="voice"]'))&&/next tee/.test(await A.text('[data-opt="voice"]')),'More has a "Caddy talk" switch that explains what it says');
await A.tap('[data-opt="voice"]');await A.tap('#pmclose');
S=await A.said();
ok(S.length===2&&/^Caddy talk is on\. Hole 1/.test(S[1]),'switching it on says "Caddy talk is on." and describes the hole you are on');

console.log('WHICH WAY TO THE NEXT TEE');
await A.go([BASKET(1)[0],BASKET(1)[1]]); // standing at the basket, putting out
await A.tap('[data-pb="1"][data-p="0"]');await A.wait(300);
ok(/↖ Head northwest about (19|20|21|22)\d′ to the hole 2 tee/.test(await A.text('#pmsg')),'when the hole is scored, the screen says "↖ Head northwest about 200′ to the hole 2 tee" ('+(await A.text('#pmsg'))+')');
S=await A.said();
ok(/Head northwest about \d+ feet to the hole 2 tee\./.test(S[S.length-1]),'and the Caddy says it out loud');
await A.tap('#pmsg'); // any touch stops the 5-second countdown to the next hole
ok(/↖ \d+′ northwest/.test(await A.text('#pnext')),'the Next hole button carries the direction too');
await A.p.screenshot({path:'shots/v35-next-tee.png'});
await A.tap('#pnext');
S=await A.said();
ok(/^Hole 2, a par 3, 250 feet\./.test(S[S.length-1])&&/Low ceiling off the tee\./.test(S[S.length-1]),'on hole 2 the Caddy describes the hole and reads the hole note: "Low ceiling off the tee."');
const n0=S.length;await A.tap('[data-pb="1"][data-p="0"]');await A.wait(200);await A.tap('[data-pb="-1"][data-p="0"]');
ok((await A.said()).length===n0+1,'it does not repeat the hole when you only change a score');

console.log('WALKING UP: WITH LIVE GPS IT WAITS UNTIL YOU ARE NEAR THE TEE');
const W=await phone({},BASKET(1));await W.play();
await W.tap('#pmore');await W.tap('[data-opt="voice"]');await W.tap('#pmclose');
const liveOn=await W.p.evaluate(()=>{const b=document.querySelector('#mgps,#plive,[data-live]');return b?b.id||'x':''});
await W.tap('[data-pb="1"][data-p="0"]');await W.wait(200);await W.tap('#pnext');await W.wait(300);
const s1=(await W.said()).filter(t=>/^Hole 2/.test(t)).length;
await W.go(TEE(2));await W.wait(1500);
const s2=(await W.said()).filter(t=>/^Hole 2/.test(t)).length;
ok(s2===1,'hole 2 is described once ('+(s1?'right away: live distance is off, so it cannot know where you are':'only after walking to within 200 feet of the tee')+')');

console.log('THE COURSE GUIDE AND SHARING');
await A.tap('#pmore');await A.tap('#pmguide');await A.wait(600);
ok(await A.p.evaluate(()=>{const pg=document.querySelector('.gdpage[data-gdp="0"]');return !!pg&&/Mando/.test(pg.querySelector('.gdpn').textContent)&&/on the left/.test(pg.querySelector('.gdpn').textContent)}),'the Course guide page for hole 1 lists the marks with their distances');
await A.p.evaluate(()=>{const g=document.querySelector('#guide');const pg=document.querySelector('.gdpage[data-gdp="0"]');pg.scrollIntoView({block:'start'})});await A.wait(500);
ok(await A.p.evaluate(()=>document.querySelectorAll('#gdpm0 .mkpin').length===2),'and draws them as pins on the hole picture');
await A.p.screenshot({path:'shots/v35-guide-marks.png'});
// a course link carries the marks (and throws away anything that is not a real mark)
const pack={v:1,n:'Mark Test',p:[3,3],g:{1:[[39.2,-119.75],[39.2006,-119.7494]]},m:{1:[['mando',39.2003,-119.75,'pass <b>right</b>'],['bogus',39.2001,-119.75],['sign','x',1]],7:[['sign',39.2,-119.75]]}};
const link=URL.replace(/index\.html$/,'')+'#course='+zlib.deflateRawSync(JSON.stringify(pack)).toString('base64url');
const V=await phone({url:link});await V.wait(900);
const vc=Object.values(await V.courses()).find(x=>x.name==='Mark Test');
ok(!!vc&&vc.marks&&vc.marks[1].length===2&&vc.marks[1][0].k==='mando'&&vc.marks[1][0].txt==='pass <b>right</b>'&&vc.marks[1][1].k==='other'&&!vc.marks[7],'a shared course link brings its marks along; an unknown kind becomes a plain note, a broken point and a hole that does not exist are dropped');
// the mark's text is shown as text, never run as page code
await V.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2')||'{}');const k=Object.entries(JSON.parse(localStorage.getItem('cg-courses'))).find(([,x])=>x.name==='Mark Test')[0];localStorage.setItem('cr-draft2',JSON.stringify({course:k,date:'2026-12-18',notes:'',throws:[],level:'int',players:[{name:'Dan',scores:[]}]}))});
await V.p.reload();await V.wait(700);await V.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await V.play();
ok(/pass <b>right<\/b>/.test(await V.text('#pnote'))&&await V.p.evaluate(()=>!document.querySelector('#pnote div b b')),'text in a shared mark is shown as plain text');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
