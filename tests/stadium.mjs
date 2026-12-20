// Carson Ridge: Stadium, walked again in Dec 2026: every tee, and a basket on every hole.
// A new phone starts with the new spots. A phone that already had Stadium gets them once, keeps every spot its player
// marked, and a tee that was marked right at its own basket (a slip) is put back where the tee is.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// Stadium exactly as the app shipped it before this change (version 38 and older)
const OLD=JSON.parse(fs.readFileSync('stadium-v38.json','utf8'));
const feet=(a,o)=>Math.hypot((a[0]-o[0])*364000,(a[1]-o[1])*282000);
const same=(a,o)=>!!(a&&o&&feet(a,o)<1);
function seed(course){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  if(course)localStorage.setItem('cg-courses',JSON.stringify({stadium:course}));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'stadium',date:'2026-12-20',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]}]}));
}
async function phone(course){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(course||null)})}`);
  p.setDefaultTimeout(6000);
  const open=async()=>{await p.goto(URL);await p.waitForTimeout(700);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))};
  await open();
  // tapping today's basket position on the card saves the course, so the test can read what the app holds
  const saved=async()=>{await p.click('#posbar button[aria-pressed="true"]');await p.waitForTimeout(200);return p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')).stadium)};
  return{p,open,saved,text:s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s)};
}
const active=(c,h)=>{const L=c.pos[h];if(!L)return (c.gps[h]||{}).basket;return (L.find(q=>q.id===c.lastPos[h])||L[0]).basket};

console.log('A NEW PHONE');
const A=await phone(),a=await A.saved();
const H=[...Array(18).keys()].map(i=>i+1);
ok(a.rev===2,'a new phone starts with the Dec 2026 spots (rev 2)');
ok(H.every(h=>a.gps[h]&&a.gps[h].tee),'every one of the 18 holes has its tee spot');
ok(H.every(h=>active(a,h)),'every hole has a basket spot for the position it is in today');
const d=H.map(h=>Math.round(feet(a.gps[h].tee,active(a,h))));
ok(d.every(x=>x>150&&x<620),'every tee is a sane throw from its basket (150 to 620 ft): '+d.join(' '));
ok(d[10]>280&&d[10]<330,'hole 11 measures about its posted 297 ft ('+d[10]+'): the tee that was marked at the basket is not used');
ok(a.pos[4].find(q=>q.id==='C').basket&&!a.pos[4].find(q=>q.id==='B').basket,'the hole 4 mark sits under position C, where its distance says it is');
ok(a.par[17]===5&&a.par.length===18,'hole 18 is a par 5');
ok(a.pos[5].find(q=>q.id==='B').par===3,'5B stays a par 3 like the tee sign');
ok(['2','12','14','15','16','17','18','1A','7B','8C'].every(k=>a.elev&&a.elev[k]&&a.elev[k].profile.length>1),'the newly mapped holes come with their hill profiles');
await A.p.click('#guideb');await A.p.waitForTimeout(900);
const sub=await A.text('#guide .rcsub');
ok(/18 holes/.test(sub)&&/every hole mapped/.test(sub),'the Course guide says: '+sub);
await A.p.screenshot({path:'shots/stadium-guide.png'});

console.log('A PHONE THAT ALREADY HAD STADIUM, UNTOUCHED');
const B=await phone(OLD),o=await B.saved();
ok(o.rev===2,'it moves to the Dec 2026 spots');
ok(H.every(h=>same(o.gps[h].tee,a.gps[h].tee)),'every tee now matches a new phone');
ok(H.every(h=>same(active(o,h),active(a,h))),'every basket now matches a new phone');
ok([3,4,5,6,9,10,11,13].every(h=>!o.gps[h].basket),'the old spare basket spots on holes with A/B/C/D are gone');
ok(o.par[17]===5,'hole 18 becomes a par 5');
ok(JSON.stringify(o.lastPos)===JSON.stringify(OLD.lastPos),'the basket position each hole was left in is untouched');

console.log('A PHONE WHOSE PLAYER MARKED SPOTS THEMSELVES');
const mine=JSON.parse(JSON.stringify(OLD));
const myTee3=[39.1976500,-119.6838200,4840],my5B=[39.1992000,-119.6868300,4840],my14=[39.1961000,-119.6870000,4800];
mine.gps[3].tee=myTee3;mine.pos[5].find(q=>q.id==='B').basket=my5B;mine.gps[14]={basket:my14};
mine.gps[9].tee=[39.1982200,-119.6865700,4813]; // a slip: hole 9's tee marked while standing at its basket
mine.par[17]=4;mine.lastPos[4]='A';mine.notes={7:'Stay left of the big juniper.'};
const C=await phone(mine),m=await C.saved();
ok(same(m.gps[3].tee,myTee3),'the tee the player marked on hole 3 stays');
ok(same(m.pos[5].find(q=>q.id==='B').basket,my5B),'the basket the player marked on 5B stays');
ok(same(m.gps[14].basket,my14)&&same(m.gps[14].tee,a.gps[14].tee),'hole 14 keeps the player\'s basket and gains the tee');
ok(same(m.gps[9].tee,a.gps[9].tee),'the hole 9 tee that was marked at the basket is put back at the tee');
ok(same(m.gps[1].tee,a.gps[1].tee)&&same(m.pos[4].find(q=>q.id==='C').basket,a.pos[4].find(q=>q.id==='C').basket),'spots the player never touched are updated');
ok(m.par[17]===4,'a par the player changed stays');
ok(m.lastPos[4]==='A'&&m.notes[7]==='Stay left of the big juniper.','basket positions and hole notes stay');
await C.open();const m2=await C.saved();
ok(JSON.stringify(m2.gps)===JSON.stringify(m.gps)&&JSON.stringify(m2.pos)===JSON.stringify(m.pos),'opening the app again changes nothing more');

ok(!errs.length,'no errors on any phone'+(errs.length?': '+errs.join(' ; '):''));
await b.close();console.log(fails?fails+' check(s) failed':'all checks passed');process.exit(fails?1:0);
