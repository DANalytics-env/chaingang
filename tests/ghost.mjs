// Ghost challenge: phone A plays and sends a challenge, phone B opens it and plays against the ghost.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import {tabAware,oldStadium} from './tabs.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];
async function phone(seen=true){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',geolocation:{latitude:39.1955018,longitude:-119.6839134,accuracy:5},permissions:['geolocation'],timezoneId:'America/Los_Angeles'});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  await oldStadium(ctx); // Stadium as it was up to version 38: holes 1 and 2 still have spots to mark
  const p=tabAware(await ctx.newPage());p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(seen=>{window.__shared=[];navigator.share=async d=>{window.__shared.push(d)};if(seen)localStorage.setItem('cg-seen-info','true')},seen);
  p.setDefaultTimeout(6000);
  const at=async(la,lo)=>{await ctx.setGeolocation({latitude:la,longitude:lo,accuracy:5});await p.waitForTimeout(250)};
  const ft=(pt,dn,de)=>[pt[0]+dn/364000,pt[1]+de/283000];
  const tap=async s=>{await p.click(s);await p.waitForTimeout(70)};
  const mark=async()=>{await tap('#pmark');await p.waitForFunction(()=>{const b=document.querySelector('#pmark');return !b||!b.disabled},null,{timeout:8000});await p.waitForTimeout(80)};
  const D=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2')));
  return{ctx,p,at,ft,tap,mark,D};
}
const T1=[39.1955018,-119.6839134],T3=[39.1975781,-119.6837398],B3=[39.1980799,-119.6844193],T2=[39.1960,-119.6842];

console.log('PHONE A: Dan and Amy play Stadium and mark throws');
const A=await phone();
await A.p.goto(URL);await A.p.waitForTimeout(500);
await A.tap('#addp');await A.p.fill('#board input[data-name="0"]','Dan');await A.p.fill('#board input[data-name="1"]','Amy');await A.p.click('#cardh');
await A.at(...T1);await A.tap('#playb');await A.p.waitForTimeout(400);
// hole 1: the tee is built in, the basket is not. Dan drives 230 ft north, marks the basket at 250, putts in.
await A.at(...A.ft(T1,230,10));await A.mark();
await A.at(...A.ft(T1,250,0));await A.tap('[data-spot="basket"]');await A.p.waitForTimeout(3200);
await A.at(...A.ft(T1,230,10));await A.tap('#pthrow [data-putt="1"]');await A.p.waitForTimeout(400);
await A.tap('#pplayers [data-p="1"][data-pb="1"]');
await A.tap('#pnext');
// hole 2: nothing built in. Dan marks the tee, drives 300, approaches to 20 ft, marks the basket, putts in.
if(await A.p.$('#pmark[data-tee]')){await A.at(...T2);await A.mark()}else console.log('   (hole 2 had a tee?)');
await A.at(...A.ft(T2,300,-30));await A.mark();
await A.at(...A.ft(T2,560,0));await A.tap('[data-spot="basket"]');await A.p.waitForTimeout(3200);
await A.at(...A.ft(T2,540,5));await A.mark();
await A.tap('#pthrow [data-putt="1"]');await A.p.waitForTimeout(400);
await A.tap('#pplayers [data-p="1"][data-pb="1"]');
await A.tap('#pnext');
// hole 3: tee and basket built in. Dan drives 200 ft toward the basket and putts in from there.
await A.at(...T3);await A.p.waitForTimeout(200);
await A.at(T3[0]+(B3[0]-T3[0])*.8,T3[1]+(B3[1]-T3[1])*.8);await A.mark();
await A.tap('#pthrow [data-putt="1"]');await A.p.waitForTimeout(400);
let d=await A.D();console.log('   A throws:',d.throws.map(t=>`h${t.h+1}#${t.n} ${t.p} ${t.kind} ${t.ft}ft${t.made?' made':''}`).join(' · '));
console.log('   A scores so far: Dan',d.players[0].scores.slice(0,3).join(','),'Amy',d.players[1].scores.slice(0,3).join(','));
// fill the rest of the card, then save from the card
await A.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));const par=[3,4,3,3,3,3,3,3,3,4,3,3,3,3,3,3,3,3];for(let i=0;i<18;i++){if(!d.players[0].scores[i])d.players[0].scores[i]=par[i]+(i%4===0?1:0);if(!d.players[1].scores[i])d.players[1].scores[i]=par[i]+1}localStorage.setItem('cr-draft2',JSON.stringify(d));localStorage.removeItem('cg-play')});
await A.p.reload();await A.p.waitForTimeout(500);
if(await A.p.evaluate(()=>document.querySelector('#play').open))await A.tap('#pclose').catch(()=>{});
await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await A.tap('#save');await A.p.waitForTimeout(800);
ok(await A.p.evaluate(()=>document.querySelector('#recap').open),'A: recap opens after saving');
const RA=(await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2'))))[0];
console.log('   A saved: Dan',RA.players[0].scores.join(''),'Amy',RA.players[1].scores.join(''),'throws',RA.throws.length);
await A.tap('#rcchal');await A.p.waitForTimeout(200);
await A.p.screenshot({path:'shots/gh-a-stakes.png'});
ok(await A.p.evaluate(()=>document.querySelector('[data-chgo]').disabled),'A: Send is off until you pick whose round');
await A.tap('[data-chp="0"]');await A.tap('[data-chgo]');await A.p.waitForTimeout(600);
const sh=await A.p.evaluate(()=>window.__shared);
ok(sh.length===1&&/#chal=/.test(sh[0].url),'A: share sheet got a challenge link');
console.log('   text:',sh[0]&&sh[0].text);console.log('   link length:',sh[0]&&sh[0].url.length);
const hash=sh[0].url.slice(sh[0].url.indexOf('#'));
if(process.env.SAVE_LINK)fs.writeFileSync(process.env.SAVE_LINK,hash);

console.log('PHONE B: a friend opens the link on a brand-new install');
const B=await phone(false);
await B.p.goto(URL+hash);await B.p.waitForTimeout(1200);
const dl=await B.p.evaluate(()=>[...document.querySelectorAll('dialog[open]')].map(d=>d.id).join(','));
ok(dl==='chald','B: a new install sees the challenge welcome, not the long help page (open: '+dl+')');
console.log('   welcome:',(await B.p.textContent('#chald')).replace(/\s+/g,' ').slice(0,420));
await B.p.screenshot({path:'shots/gh-b-open.png'});
d=await B.D();
ok(d.ghost&&d.ghost.n==='Dan'&&d.ghost.course==='stadium','B: ghost Dan is on the card');
ok(d.ghost.tw.length===4&&d.ghost.tw.every(t=>Math.abs(t.to[0]-39.19)<.02),'B: 4 ghost landings came along: '+d.ghost.tw.map(t=>`h${t.h+1}#${t.n} ${t.ft}${t.dr?' drive':''}`).join(' · '));
const CB=await B.p.evaluate(()=>{const C=JSON.parse(localStorage.getItem('cg-courses')||'{}').stadium;return C?{g1:C.gps[1],g2:C.gps[2],p1:C.pos[1],g3:C.gps[3]}:null});
ok(CB&&CB.g2&&CB.g2.tee&&CB.g2.basket,'B: got the tee and basket Dan marked on hole 2');
ok(CB&&CB.p1[0].basket&&!CB.p1[1].basket,'B: got the hole 1 basket Dan marked, on position A only');
ok(CB&&CB.g1.tee[0]===39.1955018&&CB.g3.tee[0]===39.1975781,'B: spots the phone already had were not moved');
await B.at(...T1);await B.tap('#chalplay');await B.p.waitForTimeout(600);
ok(await B.p.evaluate(()=>document.querySelector('#play').open&&!document.querySelector('#chald').open),'B: Play now opens the play screen');
await B.p.screenshot({path:'shots/gh-b-play1.png'});
console.log('   play rows:',(await B.p.textContent('#pplayers')).replace(/\s+/g,' ').slice(0,200));
console.log('   pghost:',await B.p.evaluate(()=>{const e=document.querySelector('#pghost');return (e.hidden?'[hidden] ':'')+e.textContent}));
const dots=()=>B.p.evaluate(()=>document.querySelectorAll('#map .gdot').length);
ok(await dots()===1,'B: hole 1 shows 1 ghost landing on the map, got '+await dots());
ok(await B.p.evaluate(()=>/\d+′/.test(document.querySelector('#play').textContent)&&!/posted distance/.test(document.querySelector('#play').textContent)),'B: hole 1 now has a live distance to the basket Dan marked');
await B.at(...B.ft(T1,200,-15));await B.mark();
console.log('   pghost after my drive:',await B.p.evaluate(()=>{const e=document.querySelector('#pghost');return (e.hidden?'[hidden] ':'')+e.textContent}));
await B.tap('#pplayers [data-p="0"][data-pb="1"]');
console.log('   play rows:',(await B.p.textContent('#pplayers')).replace(/\s+/g,' ').slice(0,200));
await B.tap('#pnext');await B.p.waitForTimeout(300);
ok(await dots()===2,'B: hole 2 shows 2 ghost landings on the map, got '+await dots());
console.log('   pghost hole 2:',await B.p.evaluate(()=>{const e=document.querySelector('#pghost');return (e.hidden?'[hidden] ':'')+e.textContent}));
ok(!(await B.p.$('#pmark[data-tee]')),'B: hole 2 no longer asks to mark the tee');
await B.p.screenshot({path:'shots/gh-b-play2.png'});
await B.tap('#pplayers [data-p="0"][data-pb="1"]');await B.tap('#pplayers [data-p="0"][data-pb="-1"]');
await B.tap('#pnext');await B.p.waitForTimeout(300);
ok(await dots()===1,'B: hole 3 shows 1 ghost landing, got '+await dots());
await B.p.screenshot({path:'shots/gh-b-play3.png'});
await B.p.reload();await B.p.waitForTimeout(900);
ok(await B.p.evaluate(()=>document.querySelector('#play').open)&&await dots()===1,'B: after a reload the ghost and its landing are still there');
console.log('   play rows:',(await B.p.textContent('#pplayers')).replace(/\s+/g,' ').slice(0,200));
// finish the round on B: one better than Dan overall
await B.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));const par=[3,4,3,3,3,3,3,3,3,4,3,3,3,3,3,3,3,3];for(let i=0;i<18;i++)if(!d.players[0].scores[i])d.players[0].scores[i]=par[i];localStorage.setItem('cr-draft2',JSON.stringify(d));localStorage.removeItem('cg-play')});
await B.p.reload();await B.p.waitForTimeout(500);await B.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
console.log('   chip at the end:',(await B.p.textContent('.chip.ghost')).replace(/\s+/g,' '));
await B.tap('#save');await B.p.waitForTimeout(800);
const rc=(await B.p.textContent('#rcbody')).replace(/\s+/g,' ');
const i=rc.indexOf('Challenge vs');console.log('   recap:',i<0?'(no challenge section) '+rc.slice(0,200):rc.slice(i,i+200));
ok(/Challenge vs Dan/.test(rc),'B: recap settles the challenge');
await B.p.screenshot({path:'shots/gh-b-recap.png',fullPage:false});
await B.p.evaluate(()=>document.querySelector('#recap').close());
d=await B.D();ok(!d.ghost,'B: the ghost is gone from the next card after the round is saved');
const RB=(await B.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2'))))[0];ok(RB.ghost&&RB.ghost.n==='Dan'&&!RB.ghost.tw,'B: the saved round remembers the challenge result, not the landings');

console.log('OLD LINK: a challenge sent by version 21 still opens');
const C=await phone();await C.p.goto(URL+fs.readFileSync('ghost-link-v21.txt','utf8'));await C.p.waitForTimeout(900);
d=await C.D();ok(d.ghost&&d.ghost.tw.length===4&&await C.p.evaluate(()=>document.querySelector('#chald').open),'old-format link: ghost and 4 landings');
await C.tap('#challater');
console.log('CLEAR CARD keeps the ghost');
await C.tap('#clear');await C.tap('#clear');await C.p.waitForTimeout(200);d=await C.D();ok(d.ghost&&d.ghost.n==='Dan','Clear card keeps the ghost');
await C.tap('[data-ghostx]');d=await C.D();ok(!d.ghost,'the × on the chip removes the ghost');

console.log('BUSY: the friend is in the middle of a round on another course');
const E=await phone();await E.p.goto(URL);await E.p.waitForTimeout(400);
await E.p.selectOption('#course','pony');
await E.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));d.players[0].scores=[3,3,3,3,3,3,3,3,0];localStorage.setItem('cr-draft2',JSON.stringify(d))});
await E.p.reload();await E.p.waitForTimeout(400);await E.p.goto(URL+hash);await E.p.waitForTimeout(900);
d=await E.D();ok(!d.ghost&&d.course==='pony'&&d.players[0].scores[0]===3,'busy: the round in progress is untouched');
const wt=(await E.p.textContent('#chald')).replace(/\s+/g,' ');
ok(await E.p.evaluate(()=>document.querySelector('#chald').open&&document.querySelector('#chalplay').hidden)&&/round going on Carson Ridge: Pony Express/.test(wt),'busy: the welcome says the challenge will wait');
console.log('   wait box:',wt.slice(0,260));
await E.p.screenshot({path:'shots/gh-wait.png'});
await E.tap('#challater');
await E.p.reload();await E.p.waitForTimeout(600);d=await E.D();ok(!d.ghost&&d.course==='pony','busy: still waiting after the app is reopened');
await E.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await E.tap('#holes li.hole:nth-child(9) [data-d="1"]').catch(async()=>{await E.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));d.players[0].scores[8]=3;localStorage.setItem('cr-draft2',JSON.stringify(d))});await E.p.reload();await E.p.waitForTimeout(500);await E.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))});
await E.tap('#save');await E.p.waitForTimeout(1200);
d=await E.D();ok(d.ghost&&d.ghost.n==='Dan'&&d.course==='stadium'&&d.ghost.tw.length===4,'busy: after saving, the waiting challenge is on the fresh card');
ok(await E.p.evaluate(()=>document.querySelector('#recap').open&&!document.querySelector('#chald').open),'busy: the recap of the finished round is not covered up');
await E.p.evaluate(()=>document.querySelector('#recap').close());
console.log('   msg:',(await E.p.textContent('#msg')).replace(/\s+/g,' ').slice(0,300));
ok(await E.p.evaluate(()=>!localStorage.getItem('cg-chal-wait')||localStorage.getItem('cg-chal-wait')==='null'),'busy: nothing left waiting');

console.log('HOSTILE LINK: a hand-made challenge with code hidden in it');
const H=await phone();await H.p.goto(URL);await H.p.waitForTimeout(400);
const evil='<img src=x onerror="window.__x=1">';
const bad=await H.p.evaluate(async evil=>{const P={v:1,sk:'disc:'+evil,n:evil,c:'zz',cn:'Evil Park',ho:[0,1,'x',99,2],st:'<b>',pos:{1:evil,2:'A'},lv:evil,par:[3,evil,3],sc:[3,4,evil],d:evil,id:evil,
    course:{name:'Evil Park',par:[3,3,3],ft:[100,evil,300],gps:{1:{tee:[39.1,-119.6],basket:[evil,2]},2:{tee:evil}},pos:{2:[{id:evil,par:3,ft:evil,basket:[39.1,-119.6]}]},lastPos:{2:evil},teeElev:{1:evil},par2:[evil,null,4]},
    o:[39.1,-119.6],t2:[0,1,30,40,250,1, 1,1,evil,3,evil,1, 2,1,9e9,0,100,0],g2:[1,evil,2,3,4]};
  const u8=new Uint8Array(await new Response(new Blob([JSON.stringify(P)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  let s='';for(const c of u8)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},evil);
await H.p.goto(URL+'#chal='+bad);await H.p.waitForTimeout(900);
await H.p.screenshot({path:'shots/gh-evil.png'});
await H.tap('#chalplay');await H.p.waitForTimeout(500);await H.tap('#pnext');await H.tap('#pnext');await H.p.waitForTimeout(300);
await H.tap('#pclose').catch(()=>{});await H.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await H.p.waitForTimeout(1200);
ok(await H.p.evaluate(()=>window.__x===undefined&&!document.querySelector('img[src="x"]')),'hostile link: nothing in it runs as code');
d=await H.D();const HC=await H.p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('cg-courses'))).find(c=>c.name==='Evil Park'));
ok(d.ghost&&d.ghost.tw.length===1&&d.ghost.d===''&&d.ghost.sc.join()==='3,4,0'&&d.ghost.par.join()==='3,0,3','hostile link: only the well-formed throw, scores and pars are kept');
console.log('   cleaned:',JSON.stringify({pos:HC&&HC.pos,ft:HC&&HC.ft,par2:HC&&HC.par2,gps:HC&&HC.gps,holes:d.holes,start:d.start,level:d.level,dpos:d.pos}));
ok(HC&&HC.pos[2][0].id==='A'&&HC.ft[1]===0&&HC.par2[0]===3&&!HC.gps[2]&&typeof HC.gps[1].basket[0]==='number'&&d.holes.join()==='0,1,2'&&d.start===null&&d.level==='int','hostile link: the course and the card settings were cleaned');

console.log('SIZE: a full 18 holes, 3 marked throws a hole, every tee and basket marked by hand');
const F=await phone();await F.p.goto(URL);await F.p.waitForTimeout(400);
const AC=await A.p.evaluate(()=>localStorage.getItem('cg-courses'));
await F.p.evaluate(AC=>{const C=JSON.parse(AC),c=C.stadium,par=[3,4,3,3,3,3,3,3,3,4,3,3,3,3,3,3,3,3],th=[];
  for(let h=1;h<=18;h++){const t=[39.19+h*.0004,-119.68-h*.0003],bk=[t[0]+.0008,t[1]-.0002];c.gps[h]={...(c.gps[h]||{}),tee:(c.gps[h]||{}).tee||t};const L=c.pos[h];if(L){const q=L.find(x=>x.id===c.lastPos[h])||L[0];q.basket=q.basket||bk}else c.gps[h].basket=c.gps[h].basket||bk;
    for(let n=1;n<=3;n++)th.push({id:'t'+h+n,p:'Dan',h:h-1,n,kind:n===1?'drive':n===2?'approach':'putt',from:t,to:[t[0]+n*.00025,t[1]-n*.00007],ft:n===3?18:250,made:n===3?false:undefined,t:1})}
  localStorage.setItem('cg-courses',JSON.stringify(C));
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'r1',course:'stadium',courseName:c.name,par,level:'int',pos:c.lastPos,date:'2026-12-13',notes:'',saved:1,players:[{name:'Dan',scores:par.map(v=>v+1)}],throws:th}]))},AC);
await F.p.reload();await F.p.waitForTimeout(500);
await F.p.evaluate(()=>document.querySelector('#list button[data-recap]').scrollIntoView());await F.tap('#list button[data-recap]');await F.tap('#rcchal');await F.tap('[data-stk="disc"]');await F.p.fill('#chdisc','Destroyer');await F.tap('[data-chgo]');await F.p.waitForTimeout(500);
const big=(await F.p.evaluate(()=>window.__shared))[0];console.log('   full-round link length:',big.url.length,'characters');
ok(big.url.length<2500,'a full round with 54 throws and every spot marked fits in a link under 2,500 characters');
const K=await phone(false);await K.p.goto(URL+big.url.slice(big.url.indexOf('#')));await K.p.waitForTimeout(1000);
d=await K.D();const KC=await K.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')).stadium);
ok(d.ghost.tw.length===54&&Object.keys(KC.gps).filter(h=>KC.gps[h].tee).length===18,'the friend gets all 54 landings and a tee for all 18 holes');
ok(/win their Destroyer/.test(await K.p.textContent('#chalstake')),'disc wager shown on the welcome: '+await K.p.textContent('#chalstake'));
await K.p.screenshot({path:'shots/gh-disc.png'});
console.log(errs.length?('ERRORS:\n'+errs.join('\n')):'no page errors');
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
