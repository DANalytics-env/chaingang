// v38: fixes from the first real two-player round.
// Caddy talk really speaks on the walk up (and shows that it is waiting), basket spots A/B/C on any hole from the Play screen,
// track throws for one player only, and the disc buttons in most-used order or your own.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const FT=1/364000; // about one foot of latitude
const TEE=h=>[39.20+h*.0009,-119.75],BASKET=h=>[39.2006+h*.0009,-119.7494];
function seed({two=false,badTee=false}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  const par=Array(18).fill(3),gps={};for(let h=1;h<=18;h++)gps[h]={tee:[39.20+h*.0009,-119.75],basket:[39.2006+h*.0009,-119.7494]};
  if(badTee)gps[2].tee=[39.20+2*.0009+1000/364000,-119.75]; // hole 2's tee was marked from the wrong place, 1,000 ft off
  localStorage.setItem('cg-courses',JSON.stringify({jl:{name:'James Lee',par,ft:par.map(()=>250),gps,notes:{},pos:{},lastPos:{},teeElev:{}}}));
  const d=(id,name,type)=>({id,name,type,bag:true});
  localStorage.setItem('cg-discs',JSON.stringify([d('d1','Aviar','putter'),d('d2','Buzzz','midrange'),d('d3','Destroyer','driver')]));
  let n=0;const t=(p,h,disc)=>({id:'t'+(n++),p,h,n:1,t:1e12+n*6e4,kind:'drive',disc,from:[39.2,-119.75],to:[39.2006,-119.7494],ft:250,acc:8});
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'old',course:'jl',courseName:'James Lee',par,level:'int',date:'2026-12-10',notes:'',saved:1,
    players:[{name:'Dan',scores:Array(18).fill(3)},{name:'Amy',scores:Array(18).fill(3)}],
    throws:[t('Dan',0,'Destroyer'),t('Dan',1,'Destroyer'),t('Dan',2,'Destroyer'),t('Dan',3,'Buzzz'),t('Dan',4,'Buzzz'),t('Amy',0,'Aviar'),t('Amy',1,'Aviar'),t('Amy',2,'Aviar'),t('Amy',3,'Aviar')]}]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'jl',date:'2026-12-19',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]},...(two?[{name:'Amy',scores:[]}]:[])]}));
}
async function phone(opt={},at=TEE(1)){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',permissions:['geolocation'],geolocation:{latitude:at[0],longitude:at[1],accuracy:4}});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  // the phone's voice: a list of what was said, how often cancel() was called, and a phone that says when it has finished
  await p.addInitScript(`window.__said=[];window.__cancel=0;Object.defineProperty(window,'speechSynthesis',{value:{speaking:false,pending:false,cancel(){window.__cancel++;this.speaking=false},speak(u){window.__said.push(u.text);this.speaking=true;setTimeout(()=>{this.speaking=false;u.onend&&u.onend()},40)},getVoices(){return[]}}});if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(opt)})}`);
  p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.click(s);await wait(200)};
  const course=k=>p.evaluate(k=>JSON.parse(localStorage.getItem('cg-courses'))[k],k);
  const draft=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2')));
  const play=async()=>{await p.click('#tabs [data-go="play"]');await wait(400);await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='play')d.close()});await wait(100)};
  const go=async(ll)=>{await ctx.setGeolocation({latitude:ll[0],longitude:ll[1],accuracy:4});await wait(300)};
  const said=()=>p.evaluate(()=>window.__said);
  const discBtns=()=>p.evaluate(()=>[...document.querySelectorAll('#pthrow .bag [data-disc]')].map(e=>e.dataset.disc).filter(Boolean).join(','));
  return{ctx,p,seen,text,wait,tap,course,draft,play,go,said,discBtns};
}

console.log('CADDY TALK: SWITCHED ON AWAY FROM THE TEE');
const far=[TEE(1)[0]-600*FT,TEE(1)[1]]; // 600 ft south of the hole 1 tee, in the car park
const A=await phone({},far);await A.play();await A.wait(600);
await A.tap('#pmore');await A.tap('[data-opt="voice"]');await A.tap('#pmclose');
let S=await A.said();
ok(S.length===1&&/^Caddy talk is on\. I will describe hole 1 when you get to the tee\.$/.test(S[0]),'the tap that turns it on is answered out loud at once: "Caddy talk is on. I will describe hole 1 when you get to the tee." ('+S.join(' / ')+')');
ok(await A.p.evaluate(()=>window.__cancel)===0,'nothing was talking, so it did not call cancel() first (Android drops a speak() that comes right after a cancel)');
await A.go([far[0]+1*FT,far[1]]);
ok(await A.seen('#ptalk')&&/describes hole 1 when you reach the tee/.test(await A.text('#ptalk'))&&/(59\d|60\d)′ to go/.test(await A.text('#ptalk')),'the Play screen shows that the Caddy is waiting: "🔊 Caddy talk is on. It describes hole 1 when you reach the tee · 600′ to go" ('+(await A.text('#ptalk'))+')');
await A.p.screenshot({path:'shots/v38-talk-waiting.png'});
await A.go([TEE(1)[0]-300*FT,TEE(1)[1]]);
ok(/(29\d|30\d)′ to go/.test(await A.text('#ptalk'))&&(await A.said()).length===1,'walking closer, the count goes down (300′ to go) and it stays quiet');
await A.go([TEE(1)[0]-150*FT,TEE(1)[1]]);await A.wait(300);
S=await A.said();
ok(S.length===2&&/^Hole 1, a par 3, 250 feet\./.test(S[1]),'within 200 ft of the tee it describes the hole: "Hole 1, a par 3, 250 feet."');
ok(!(await A.seen('#ptalk')),'and the waiting line goes away');
await A.go([TEE(1)[0]-140*FT,TEE(1)[1]]);await A.go([TEE(1)[0]-130*FT,TEE(1)[1]]);
ok((await A.said()).length===2,'it says it once, not on every GPS reading');
// talking over itself: a second line while the first is still playing cancels, waits a moment, then speaks
await A.tap('#pmore');await A.tap('[data-opt="voice"]');await A.p.evaluate(()=>{speechSynthesis.speaking=true});await A.tap('[data-opt="voice"]');await A.p.evaluate(()=>document.querySelector('#pmclose').click());
const c1=await A.p.evaluate(()=>window.__cancel),n1=(await A.said()).length;await A.wait(400);
ok(c1===1&&n1===2&&(await A.said()).length===3,'when the Caddy is still talking, a new line stops it, waits a moment, then speaks');

console.log('CADDY TALK: A TEE SPOT MARKED IN THE WRONG PLACE');
const B=await phone({badTee:true},BASKET(1));await B.play();await B.wait(500);
await B.tap('#pmore');await B.tap('[data-opt="voice"]');await B.tap('#pmclose');
await B.tap('[data-pb="1"][data-p="0"]');await B.wait(200);await B.tap('#pnext');await B.wait(300);
let n0=(await B.said()).filter(t=>/^Hole 2/.test(t)).length;
ok(n0===0,'on hole 2 the saved tee is 1,000 ft away, so it waits');
const real=[TEE(2)[0],TEE(2)[1]];
await B.go([real[0]-40*FT,real[1]]);await B.go(real); // walked about 200 ft to the real tee pad
for(let k=1;k<=8;k++){await B.go([real[0]+(k%2)*3*FT,real[1]]);await B.wait(3000)} // standing on the tee: readings keep coming, a few feet of GPS wobble
ok((await B.said()).filter(t=>/^Hole 2/.test(t)).length===1,'after walking 150 ft or more and standing still for 20 seconds, it describes hole 2 anyway');

console.log('TRACK THROWS FOR ONE PLAYER');
const T=await phone({two:true});await T.play();await T.wait(400);
ok(await T.seen('#pthrow .ptrkrow')&&/Whose throws do you mark\?/.test(await T.text('#pthrow .ptrkrow')),'with two players the Play screen asks once: "Whose throws do you mark?"');
ok(await T.p.evaluate(()=>[...document.querySelectorAll('#pthrow .ptrkrow button')].map(e=>e.textContent).join('|'))==='Dan only|Amy only|Everyone','the choices are Dan only, Amy only, Everyone');
await T.p.screenshot({path:'shots/v38-track-ask.png'});
await T.tap('#pthrow [data-trkset="Dan"]');
ok(!(await T.seen('#pthrow .ptrkrow'))&&/Tracking throws for Dan only/.test(await T.text('#pthrow .ptrkb')),'after picking, it folds into one line: "🔒 Tracking throws for Dan only"');
ok(await T.p.evaluate(()=>localStorage.getItem('cg-track'))==='"Dan"','the choice is remembered on this phone');
await T.tap('#pplayers .pp:nth-child(2) .pwho');
ok(/Tracking throws for Dan only/.test(await T.text('#pthrow .ptrkb'))&&/only tracked for Dan/.test(await T.text('#pmsg')),'tapping Amy\'s name by mistake does not switch the thrower, and says why');
await T.p.click('#pmark');await T.go([TEE(1)[0]+150*FT,TEE(1)[1]+80*FT/0.776]);await T.wait(600);
let D=await T.draft();
ok(D.throws.length===1&&D.throws[0].p==='Dan','Mark throw goes on Dan');
await T.p.screenshot({path:'shots/v38-track-dan.png'});
// Amy wins hole 1, so she has the tee on hole 2: before, the throw box jumped to her
await T.tap('[data-pb="1"][data-p="1"]');await T.tap('[data-pb="-1"][data-p="1"]');await T.tap('[data-pb="1"][data-p="0"]');await T.tap('[data-pb="1"][data-p="0"]');await T.wait(200);
await T.tap('#pmsg');await T.tap('#pnext');await T.wait(300);
ok(/hole 2|^2/i.test(await T.text('#phole'))||await T.text('#phole')==='2','on to hole 2');
ok(/tees 1st/.test(await T.text('#pplayers .pp:nth-child(2)'))&&/🔒 tracked/.test(await T.text('#pplayers .pp:nth-child(1)')),'Amy tees first on hole 2, and Dan is still the one tracked');
await T.p.click('#pmark');await T.go([TEE(2)[0]+150*FT,TEE(2)[1]]);await T.wait(600);
D=await T.draft();
ok(D.throws.filter(t=>t.h===1).every(t=>t.p==='Dan')&&D.throws.filter(t=>t.h===1).length===1,'the hole 2 drive is Dan\'s too');
ok(D.players[1].scores[0]===2,'Amy\'s score still works with + and −');
await T.p.reload();await T.wait(800);await T.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id!=='play')d.close()}));
if(!(await T.seen('#play')))await T.play();
ok(/Tracking throws for Dan only/.test(await T.text('#pthrow .ptrkb')),'after a reload it is still Dan only');
await T.tap('#pthrow .ptrkb');await T.tap('#pthrow [data-trkset=""]');
await T.tap('#pplayers .pp:nth-child(2) .pwho');
ok(/Amy/.test(await T.text('#pthrow .phead'))&&/Tracking throws for everyone/.test(await T.text('#pthrow .ptrkb')),'"Everyone" puts it back: tapping Amy makes her the thrower');
const E=await phone();await E.play();
ok(!(await E.seen('#pthrow .ptrk')),'a one-player round shows none of this');

console.log('DISC ORDER');
ok(await E.discBtns()==='Destroyer,Buzzz,Aviar','the disc buttons are in most-used order for this player: Destroyer (3 throws), Buzzz (2), Aviar (none for Dan)');
await T.tap('#pplayers .pp:nth-child(2) .pwho');
ok(await T.discBtns()==='Aviar,Buzzz,Destroyer','for Amy, her Aviar comes first ('+(await T.discBtns())+')');
await E.tap('#pthrow [data-disc="Destroyer"]');
ok(await E.discBtns()==='Destroyer,Buzzz,Aviar','picking a disc during the round does not shuffle the buttons under your thumb');
await E.tap('#pthrow [data-mydiscs]');await E.wait(300);await E.tap('#dtabs [data-dt="edit"]');
ok(/Order of the disc buttons/.test(await E.text('.dord'))&&await E.p.evaluate(()=>document.querySelector('[data-dord="used"]').getAttribute('aria-pressed'))==='true','My discs → Edit has "Order of the disc buttons when you play: Most used first | My order"');
await E.tap('[data-dord="mine"]');
ok(await E.p.evaluate(()=>[...document.querySelectorAll('#dlist .drow input[data-dk="name"]')].map(e=>e.value).join(','))==='Destroyer,Buzzz,Aviar','My order starts from the order you already saw');
await E.tap('[data-dmv="d1:-1"]');await E.tap('[data-dmv="d1:-1"]');
ok(await E.p.evaluate(()=>[...document.querySelectorAll('#dlist .drow input[data-dk="name"]')].map(e=>e.value).join(','))==='Aviar,Destroyer,Buzzz','▲ moves the Aviar to the top');
await E.p.screenshot({path:'shots/v38-disc-order.png'});
await E.p.evaluate(()=>document.querySelector('#discd').close());await E.wait(200);
ok(await E.discBtns()==='Aviar,Destroyer,Buzzz','and the Play screen follows your order');

console.log('BASKET SPOTS ON ANY HOLE');
const P=await phone();await P.play();
ok(/🧺 \+ B/.test(await P.text('#pmeta')),'a hole with one basket shows "🧺 + B" under the par');
await P.tap('#pmeta [data-posed]');
ok(await P.seen('#pposd')&&/one basket spot/.test(await P.text('#pposdsub'))&&await P.p.evaluate(()=>document.querySelectorAll('#pposbody .pprow').length)===1,'it opens "Basket spots for hole 1": one spot so far');
await P.tap('[data-padd2]');
let c=await P.course('jl');
ok(c.pos[1]&&c.pos[1].length===2&&c.pos[1][0].id==='A'&&c.pos[1][1].id==='B'&&String(c.pos[1][0].basket)===String(BASKET(1)),'＋ Add basket B makes the hole A (with its basket spot kept) and B');
await P.p.fill('[data-pft="1"]','320');await P.p.press('[data-pft="1"]','Tab');await P.p.selectOption('[data-ppar="1"]','4');await P.wait(200);
c=await P.course('jl');
ok(c.pos[1][1].ft===320&&c.pos[1][1].par===4,'B gets its distance and par from the tee sign: 320′, par 4');
await P.tap('[data-ppick="B"]');
ok((await P.text('#ppar'))==='4'&&/320′/.test(await P.text('#pmeta'))&&/🧺 B/.test(await P.text('#pmeta')),'picking B makes today par 4, 320′, basket B');
await P.p.screenshot({path:'shots/v38-basket-spots.png'});
await P.tap('[data-padd2]');c=await P.course('jl');
ok(c.pos[1].length===3&&c.pos[1][2].id==='C','and a C');
await P.tap('[data-pdel]');await P.tap('[data-pdel]');c=await P.course('jl');
ok(!c.pos[1]&&c.par[0]===3&&String(c.gps[1].basket)===String(BASKET(1)),'removing back to one makes it a plain hole again, par 3, basket where it was');
await P.tap('#pposdone');
ok(!(await P.seen('#pposd'))&&(await P.text('#ppar'))==='3','Done closes it');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');if(errs.length)fails++;
await b.close();
console.log(fails?`\n${fails} FAILED`:'\nAll good');process.exit(fails?1:0);
