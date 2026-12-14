// Small cheers (v27): chains rattle for par or better, a stamp for a birdie, a disc flies into the bag
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// A phone with two saved rounds (so the welcome screen stays away), two players on the card, and six discs (Roc on the shelf).
// The test listens in: it counts the pings the sound chip is asked to make, and the buzzes the phone is asked for.
async function phone({calm=false,sound=true,tall=800}={}){
  const ctx=await b.newContext({viewport:{width:390,height:tall},deviceScaleFactor:tall>800?1:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',reducedMotion:calm?'reduce':'no-preference'});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(({sound})=>{
    window.__osc=0;window.__vib=[];
    const AC=window.AudioContext;if(AC)window.AudioContext=class extends AC{createOscillator(){window.__osc++;return super.createOscillator()}};
    Object.defineProperty(Navigator.prototype,'vibrate',{value(x){window.__vib.push(x);return true},configurable:true});
    if(localStorage.getItem('cg-seen-info'))return; // a reload keeps what the app saved
    localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
    if(!sound)localStorage.setItem('cg-sound','false');
    const par=[3,3,3,3,3,3,3,3,3];
    localStorage.setItem('cr-rounds2',JSON.stringify([0,1].map(n=>({id:'s'+n,course:'pony',courseName:'Carson Ridge: Pony Express',par,level:'int',date:'2026-12-0'+(n+1),notes:'',saved:1000+n,players:[{name:'Dan',scores:par.map(v=>v+1)},{name:'Amy',scores:par.map(v=>v+1)}],throws:[]}))));
    localStorage.setItem('cg-discs',JSON.stringify([{id:'d1',name:'Buzzz',type:'midrange',bag:true,speed:5,glide:4,turn:-1,fade:1},{id:'d2',name:'Destroyer',type:'driver',bag:true,speed:12,glide:5,turn:-1,fade:3},{id:'d3',name:'Leopard',type:'fairway',bag:true,speed:6,glide:5,turn:-2,fade:1},{id:'d4',name:'Judge',type:'putter',bag:true,speed:2,glide:4,turn:0,fade:1},{id:'d5',name:'Roc',type:'midrange',bag:false,speed:4,glide:4,turn:0,fade:3},{id:'d6',name:'Wraith',type:'driver',bag:true,speed:11,glide:5,turn:-1,fade:3}]));
    // a card in progress on Pony Express (nine par 3s) with two players
    const z=()=>Array(9).fill(0),day=new Date().toLocaleDateString('en-CA');
    localStorage.setItem('cr-draft2',JSON.stringify({course:'pony',date:day,notes:'',throws:[],level:'int',players:[{name:'Dan',scores:z()},{name:'Amy',scores:z()}]}));
  },{sound});
  p.setDefaultTimeout(5000);await p.goto(URL);await p.waitForTimeout(400);
  const wait=ms=>p.waitForTimeout(ms),osc=()=>p.evaluate(()=>window.__osc),vib=()=>p.evaluate(()=>window.__vib.splice(0)),has=s=>p.evaluate(s=>!!document.querySelector(s),s);
  const plus=(h,j=0)=>p.click(`#holes button.plus[data-h="${h}"][data-p="${j}"]`),minus=(h,j=0)=>p.click(`#holes button[data-d="-1"][data-h="${h}"][data-p="${j}"]`);
  const score=(h,j=0)=>p.evaluate(([h,j])=>document.querySelector(`#holes button.plus[data-h="${h}"][data-p="${j}"]`).previousElementSibling.textContent,[h,j]);
  return{ctx,p,wait,osc,vib,has,plus,minus,score};
}
const names=async P=>{ // two players on the card, as the page would have them
  const d=await P.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2')||'null'));return d&&d.players.map(x=>x.name)};

console.log('PAR OR BETTER on the card');
const A=await phone();
console.log('   players on the card:',await names(A));
await A.plus(0);ok(await A.score(0)==='3','one tap on + starts hole 1 at par (3)');
await A.wait(350);ok(await A.osc()===0,'nothing rattles straight away (the player may be on the way to a bogey)');
await A.wait(650);const shook=await A.has('#holes .s.rattle');await A.wait(150);
ok(await A.osc()===9&&shook,'a moment later the chains give a short rattle for the par, and the score shakes');
ok(!(await A.has('.stamp')),'a par gets no stamp');
let n=await A.osc();
await A.plus(1);await A.plus(1);await A.wait(1150);ok(await A.score(1)==='4'&&await A.osc()===n&&!(await A.has('.stamp')),'+ + on hole 2 is a bogey: no rattle, no stamp');
await A.plus(2);await A.minus(2);await A.wait(1000);
const st=await A.p.evaluate(()=>{const s=document.querySelector('.stamp');if(!s)return null;const r=s.getBoundingClientRect(),li=document.querySelector('#holes button.plus[data-h="2"]').closest('li').getBoundingClientRect(),cs=getComputedStyle(s);
  return{text:s.textContent,role:s.getAttribute('role'),over:Math.abs((r.top+r.height/2)-(li.top+li.height/2))<8,inside:r.left>=0&&r.right<=innerWidth,anim:cs.animationName,taps:cs.pointerEvents,gold:cs.backgroundColor}});
console.log('   stamp:',JSON.stringify(st));
ok(await A.score(2)==='2'&&await A.osc()===n+20,'+ then − on hole 3 is a birdie: a longer rattle (20 pings, not 9)');
ok(st&&/Birdie!/.test(st.text)&&/hole 3/.test(st.text),'a stamp says Birdie!, who and which hole');
ok(st&&st.over&&st.inside&&st.taps==='none'&&st.role==='status','the stamp sits on that hole\'s row, fits the screen, lets taps through and is read out by screen readers');
ok(st&&st.anim==='stampin','the stamp thumps down with an animation');
await A.p.screenshot({path:'shots/v27-birdie-stamp.png'});
await A.wait(1900);ok(!(await A.has('.stamp')),'the stamp clears itself after about two seconds');
n=await A.osc();
await A.plus(3,1);await A.minus(3,1);await A.minus(3,1);await A.wait(1500);
ok(await A.p.evaluate(()=>document.querySelector('#ace').open)&&await A.osc()===n+42&&!(await A.has('.stamp')),'a 1 is an ace: it still gets its own party (full crash of chains) and no stamp');
await A.p.click('#acedone');await A.vib();

console.log('SOUND OFF: a buzz instead');
await A.p.click('#tabs [data-tab="caddy"]');await A.wait(200);
ok(await A.p.evaluate(()=>document.querySelector('#cdsnd').checked),'the Caddy page has a Chain sounds switch, on to begin with');
await A.p.locator('#cdsnd').scrollIntoViewIfNeeded();await A.p.click('#cdsnd');
ok(await A.p.evaluate(()=>localStorage.getItem('cg-sound'))==='false','switching it off is remembered');
await A.p.click('#tabs [data-tab="card"]');await A.wait(150);n=await A.osc();
await A.plus(4);await A.wait(1100);let v=await A.vib();
ok(await A.osc()===n&&JSON.stringify(v)==='[35]','par with sound off: silent, one short buzz');
await A.plus(5);await A.minus(5);await A.wait(1100);v=await A.vib();
ok(await A.osc()===n&&JSON.stringify(v)==='[[40,50,70]]'&&await A.has('.stamp'),'birdie with sound off: silent, a double buzz, and the stamp still shows');

console.log('PLAY SCREEN');
await A.wait(900);await A.p.click('#tabs [data-go="play"]');await A.wait(400);
ok(await A.p.evaluate(()=>document.querySelector('#play').open),'Play opens');
await A.p.click('#pmore');await A.wait(100);
ok(await A.p.evaluate(()=>{const x=document.querySelector('#pmores [data-snd]');return x&&x.getAttribute('aria-pressed')==='false'&&/Off/.test(x.textContent)}),'More has the same Chain sounds switch, showing Off');
await A.p.click('#pmores [data-snd]');await A.wait(150);
ok(await A.p.evaluate(()=>localStorage.getItem('cg-sound')==='true'&&/On/.test(document.querySelector('#pmores [data-snd]').textContent)),'tapping it turns the sound back on');
await A.p.click('#pmclose');n=await A.osc();
const hole=await A.p.evaluate(()=>+document.querySelector('#holes li.cur button.plus').dataset.h);
const hadScore=await A.p.evaluate(()=>!!document.querySelector('#play button.plus[data-pb][data-p="1"]').previousElementSibling.classList.contains('num'));
console.log('   play is on hole',hole+1,'· Amy already has a score there:',hadScore);
await A.p.click('#play button.plus[data-pb][data-p="1"]');await A.wait(120);await A.p.click('#play button[data-pb="-1"][data-p="1"]');await A.wait(1050);
const ps=await A.p.evaluate(()=>{const s=document.querySelector('#play .stamp');if(!s)return null;const r=s.getBoundingClientRect(),top=document.elementFromPoint(r.left+r.width/2,r.top+6);return{text:s.textContent,seen:r.width>0&&r.top>0&&r.bottom<innerHeight,through:!s.contains(top)}});
console.log('   stamp on Play:',JSON.stringify(ps));
ok(ps&&/Birdie!/.test(ps.text)&&/Amy/.test(ps.text)&&ps.seen&&ps.through,'a birdie on the Play screen stamps on top of the Play screen, with the player\'s name');
ok(await A.osc()===n+20,'and the chains rattle there too');
await A.p.screenshot({path:'shots/v27-birdie-play.png'});
await A.ctx.close();

console.log('OPENING THE APP is quiet');
const Q=await phone();await Q.plus(0);await Q.plus(1);await Q.minus(1);await Q.wait(1200);const before=await Q.osc();
await Q.p.reload();await Q.wait(1600);
ok(before===20&&await Q.osc()===0&&!(await Q.has('.stamp'))&&await Q.score(1)==='2','a card that already holds a par and a birdie does not rattle or stamp when the app opens');
await Q.ctx.close();

console.log('REDUCE MOTION set on the phone');
const C=await phone({calm:true,sound:false});
await C.plus(0);await C.wait(1100);
ok(await C.osc()===0&&(await C.vib()).length===0,'sound off and reduce motion: a par is completely quiet, no buzz');
await C.plus(1);await C.minus(1);await C.wait(1000);
const cs=await C.p.evaluate(()=>{const s=document.querySelector('.stamp');return s&&{anim:getComputedStyle(s).animationName,op:getComputedStyle(s).opacity,text:s.textContent}});
ok(cs&&cs.anim==='none'&&cs.op==='1'&&/Birdie!/.test(cs.text)&&(await C.vib()).length===0,'a birdie still shows its stamp, but it does not move and nothing buzzes');
await C.wait(1900);ok(!(await C.has('.stamp')),'and the stamp still clears itself');
await C.p.click('#tabs [data-tab="caddy"]');await C.wait(250);
await C.p.locator('[data-cdbag="d5"]').scrollIntoViewIfNeeded();await C.p.click('[data-cdbag="d5"]');await C.wait(120);
const cf=await C.p.evaluate(()=>{const e=[...document.querySelectorAll('#cdbag .slots .dk')].find(x=>x.dataset.dcard==='d5');return e&&getComputedStyle(e).animationName+(document.querySelector('.bagghost')?' ghost':'')});
ok(cf==='none','To bag puts the disc straight in its slot, with no flight');
await C.ctx.close();

console.log('A DISC FLIES INTO THE BAG');
// first with the bag scrolled off the top of a normal phone screen
const G=await phone();
await G.p.click('#tabs [data-tab="caddy"]');await G.wait(300);
await G.p.locator('[data-cdbag="d5"]').scrollIntoViewIfNeeded();
const g0=await G.p.evaluate(()=>{const r=document.querySelector('[data-cdbag="d5"]').closest('.cdrow').querySelector('.dk').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,bagGone:document.querySelector('#cdbag').getBoundingClientRect().bottom<0}});
await G.p.click('[data-cdbag="d5"]');await G.wait(50);
const g1=await G.p.evaluate(()=>{const g=document.querySelector('.bagghost');if(!g)return null;const r=g.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,anim:getComputedStyle(g).animationName,svg:!!g.querySelector('svg')}});
await G.wait(250);const g2=await G.p.evaluate(()=>{const g=document.querySelector('.bagghost');return g&&g.getBoundingClientRect().top});
await G.p.screenshot({path:'shots/v27-disc-thrown-up.png'});
console.log('   row disc',JSON.stringify(g0),'· flying copy',JSON.stringify(g1),'· its top later',g2);
ok(g0.bagGone&&g1&&g1.svg&&g1.anim==='bagup'&&Math.hypot(g1.x-g0.x,g1.y-g0.y)<90,'bag out of sight: a copy of the disc leaves from the tapped row');
ok(g2!==null&&g2<g0.y-60,'and it flies up the screen toward the bag');
await G.wait(700);
ok(!(await G.has('.bagghost'))&&await G.p.evaluate(()=>document.querySelectorAll('#cdbag .slots .dk').length===6),'the copy is gone after the throw and the disc is in the bag');
await G.ctx.close();
console.log('   now with the bag and the list on screen together');
const B=await phone({tall:2800});
await B.p.click('#tabs [data-tab="caddy"]');await B.wait(300);
ok(await B.p.evaluate(()=>document.querySelectorAll('#cdbag .slots .dk').length===5&&!document.querySelector('#cdbag .fly')),'opening the Caddy shows 5 discs in the bag, none flying');
await B.p.locator('[data-cdbag="d5"]').scrollIntoViewIfNeeded();
const from=await B.p.evaluate(()=>{const r=document.querySelector('[data-cdbag="d5"]').closest('.cdrow').querySelector('.dk').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
await B.p.click('[data-cdbag="d5"]');await B.wait(60);
const fl=await B.p.evaluate(()=>{const e=[...document.querySelectorAll('#cdbag .slots .dk')].find(x=>x.dataset.dcard==='d5');if(!e)return null;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
  return{fly:e.classList.contains('fly'),anim:cs.animationName,x:r.left+r.width/2,y:r.top+r.height/2,dx:e.style.getPropertyValue('--dx'),dy:e.style.getPropertyValue('--dy')}});
console.log('   tapped at',JSON.stringify(from),'· disc just after the tap',JSON.stringify(fl));
ok(fl&&fl.fly&&fl.anim==='bagfly','To bag on the Roc: the disc is in the bag and flying');
await B.wait(1100);
const land=await B.p.evaluate(()=>{const e=[...document.querySelectorAll('#cdbag .slots .dk')].find(x=>x.dataset.dcard==='d5'),r=e.getBoundingClientRect(),s=document.querySelector('#cdbag .slots').getBoundingClientRect();
  return{x:r.left+r.width/2,y:r.top+r.height/2,fly:e.classList.contains('fly'),inside:r.left>=s.left-2&&r.right<=s.right+2&&r.top>=s.top-12&&r.bottom<=s.bottom,n:document.querySelectorAll('#cdbag .slots .dk').length,btn:document.querySelector('[data-cdbag="d5"]').textContent,note:document.querySelector('#cdbagnote').textContent}});
console.log('   landed:',JSON.stringify(land));
ok(Math.hypot(land.x+parseFloat(fl.dx)-from.x,land.y+parseFloat(fl.dy)-from.y)<12,'its flight started where the tapped row was');
ok(land.inside&&!land.fly&&land.n===6&&land.btn==='To shelf'&&/^6 discs/.test(land.note),'it lands in its slot: 6 discs in the bag, and the button now says To shelf');
await B.p.click('[data-cdbag="d5"]');await B.wait(200);
ok(await B.p.evaluate(()=>document.querySelectorAll('#cdbag .slots .dk').length===5&&!document.querySelector('#cdbag .fly')),'To shelf takes it out again, and nothing flies');
console.log('   adding a new disc in the disc editor');
await B.ctx.close();
const D=await phone();await D.p.click('#tabs [data-tab="caddy"]');await D.wait(300);
await D.p.evaluate(()=>scrollTo(0,document.body.scrollHeight));
ok(await D.p.evaluate(()=>document.querySelector('#cdbag').getBoundingClientRect().bottom<0),'(the page is scrolled down, the bag is out of sight)');
await D.p.evaluate(()=>document.querySelector('#cdadd').click());await D.wait(400);
await D.p.fill('#dnew','Zone');await D.p.click('#dadd');await D.wait(300);
ok(await D.p.evaluate(()=>document.querySelector('#discd').open&&!document.querySelector('#cdbag .fly')),'while the disc editor is open nothing flies behind it');
await D.p.evaluate(()=>document.querySelector('#discd').close());await D.wait(140);
const nf=await D.p.evaluate(()=>{const id=JSON.parse(localStorage.getItem('cg-discs')).find(d=>d.name==='Zone').id,e=[...document.querySelectorAll('#cdbag .slots .dk')].find(x=>x.dataset.dcard===id),bag=document.querySelector('#cdbag').getBoundingClientRect();
  return e&&{fly:e.classList.contains('fly'),dx:parseFloat(e.style.getPropertyValue('--dx')),seen:bag.top>=0&&bag.bottom<=innerHeight}});
console.log('   new disc:',JSON.stringify(nf));
ok(nf&&nf.fly&&nf.dx>0&&nf.seen,'closing the editor brings the bag into view and the new disc is thrown in from the right');
await D.wait(330);await D.p.screenshot({path:'shots/v27-disc-flying.png'});
await D.wait(900);await D.p.screenshot({path:'shots/v27-disc-landed.png'});
ok(await D.p.evaluate(()=>document.querySelectorAll('#cdbag .slots .dk').length===6&&!document.querySelector('#cdbag .fly')),'and it settles in the bag with the others');
await D.ctx.close();

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
await b.close();
console.log(fails||errs.length?`\n${fails} FAIL, ${errs.length} page errors`:'\nALL CHECKS PASSED');process.exit(fails||errs.length?1:0);
