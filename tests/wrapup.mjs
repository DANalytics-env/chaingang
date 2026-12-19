// v35: field practice help card, a target with C1/C2 circles, the session wrap-up, and comparing sessions.
// The walk is simulated: the test moves the phone's GPS position, the same way a real walk would.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const TEE=[39.5,-119.8];
// a spot so many feet from the tee, at a compass bearing (0 = north, 90 = east)
const spot=(ft,deg=0)=>{const r=deg*Math.PI/180;return[TEE[0]+ft*Math.cos(r)/364567,TEE[1]+ft*Math.sin(r)/(364567*Math.cos(TEE[0]*Math.PI/180))]};
function seed({discs=true,two=false}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  if(discs)localStorage.setItem('cg-discs',JSON.stringify([
    {id:'d1',name:'Destroyer',type:'driver',speed:12,glide:5,turn:-1,fade:3,bag:true},{id:'d2',name:'Buzzz',type:'midrange',speed:5,glide:4,turn:-1,fade:1,bag:true},
    {id:'d3',name:'Aviar',type:'putter',speed:2,glide:3,turn:0,fade:1,bag:true},{id:'d4',name:'Leopard',type:'fairway',speed:6,glide:5,turn:-2,fade:1,bag:false}]));
  // one saved round with three Destroyer drives (220, 240, 260 feet), so "your longest with this disc" has something to beat
  const thr=(n,ft)=>({id:'t'+n,p:'Dan',h:n,n:1,t:n,kind:'drive',disc:'Destroyer',from:[39.1,-119.7],to:[39.1007,-119.7],ft,acc:10,before:300,left:60,side:5});
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'r1',course:'pony',courseName:'Carson Ridge: Pony Express',par:Array(9).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,
    players:[{name:'Dan',scores:Array(9).fill(3)},...(two?[{name:'Sam',scores:Array(9).fill(4)}]:[])],throws:[thr(0,220),thr(1,240),thr(2,260)]}]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'pony',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]},...(two?[{name:'Sam',scores:[]}]:[])]}));
}
async function phone(opt={},{gps=true}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',
    ...(gps?{permissions:['geolocation'],geolocation:{latitude:TEE[0],longitude:TEE[1],accuracy:4}}:{})});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(opt)})}`);
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(600);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(150)};
  const field=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-field')||'[]'));
  const walk=async(ft,deg=0,acc=4)=>{const s=spot(ft,deg);await ctx.setGeolocation({latitude:s[0],longitude:s[1],accuracy:acc});await wait(350)};
  // tap "It's here" for a disc and wait until the app has taken the GPS reading
  const mark=async name=>{await tap(`[data-fdmark="${name}"]`);await p.waitForFunction(()=>!document.querySelector('#fieldd [disabled]'),null,{timeout:25000});await wait(100)};
  const settle=async()=>{await p.waitForFunction(()=>!document.querySelector('#fieldd [disabled]'),null,{timeout:25000});await wait(100)};
  return{ctx,p,seen,text,wait,tap,field,walk,mark,settle};
}
const near=(a,b,tol=3)=>Math.abs(a-b)<=tol;


console.log('FIRST TIME: HOW IT WORKS');
const A=await phone();
await A.tap('#fieldb');
ok(await A.seen('.fdhelp')&&!(await A.seen('[data-fd="tee"]')),'the first time it opens, a "How field practice works" card shows instead of the tee button');
ok(await A.p.evaluate(()=>document.querySelectorAll('.fdhelp .fdsteps li').length===5&&!!document.querySelector('.fdhelp svg')),'five short steps and a little picture of the tee, the target and discs flying out');
ok(/target/i.test(await A.text('.fdhelp'))&&/C1/.test(await A.text('.fdhelp')),'the card explains the target and the C1 and C2 circles');
await A.p.screenshot({path:'shots/v35-field-help.png'});
await A.tap('[data-fd="helpok"]');
ok(!(await A.seen('.fdhelp'))&&await A.seen('[data-fd="tee"]'),'"Got it" goes straight to the tee button');
await A.p.evaluate(()=>document.querySelector('#fieldd').close());await A.tap('#fieldb');
ok(!(await A.seen('.fdhelp')),'the next time it does not show again');
await A.tap('#fieldd .fdq');
ok(await A.seen('.fdhelp'),'the ? at the top opens it again');
await A.tap('[data-fd="helpok"]');

console.log('A TARGET BEFORE THE FIRST THROW, WITH C1 AND C2');
await A.tap('[data-fd="tee"]');await A.settle();
ok(await A.seen('.fdaim [data-fd="aim"]')&&/This is my target/.test(await A.text('.fdaim')),'right after the tee, the target button is at the top of the screen (no need to throw first)');
await A.walk(300);await A.tap('[data-fd="aim"]');await A.settle();
let F=await A.field();
ok(Array.isArray(F[0].aim)&&near(F[0].aim[0],spot(300)[0],1e-6)&&/Target set, 300′/.test(await A.text('#fdmsg')),'walking to the target and tapping saves it: "Target set, 300′ from the tee"');
await A.walk(310,2);await A.mark('Destroyer');
ok(/inside C1/.test(await A.text('#fdmsg')),'a disc 15 feet from the target: "inside C1 🎯"');
await A.walk(250);await A.mark('Buzzz');
ok(/50′ from the target, inside C2/.test(await A.text('#fdmsg')),'50 feet short: "50′ from the target, inside C2"');
await A.walk(180);await A.mark('Aviar');
ok(/120′ from the target\./.test(await A.text('#fdmsg'))&&!/inside/.test(await A.text('#fdmsg')),'120 feet short: no circle');
ok(await A.p.evaluate(()=>document.querySelectorAll('#fdchart .fdtgt circle').length===2&&/C1/.test(document.querySelector('#fdchart .fdtgt').textContent)),'the range chart draws C1 and C2 around the target flag');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdtiles .stat')].some(e=>/67%/.test(e.textContent)&&/C2/.test(e.textContent))),'a tile counts how many finished inside C2 of the target (2 of 3)');
await A.p.evaluate(()=>document.querySelector('#fdchart').scrollIntoView({block:'center'}));await A.wait(150);
await A.p.screenshot({path:'shots/v35-field-target.png'});
await A.tap('[data-fd="set"]');
await A.walk(330);await A.mark('Destroyer');await A.walk(262);await A.mark('Buzzz');

console.log('FINISH: THE WRAP-UP');
await A.tap('[data-fd="finish"]');
F=await A.field();
ok(F[0].done>0&&F[0].throws.length===5,'Finish session saves the session as done, all 5 throws kept');
ok(await A.seen('.fdwrap')&&await A.seen('.fdstamp'),'the wrap-up opens with a 🏁 stamp');
const tiles=await A.p.evaluate(()=>[...document.querySelectorAll('.fdwrap .stat')].map(e=>e.querySelector('span').textContent));
ok(['longest, Destroyer','average','throws','consistency','on line','off line','inside C1','inside C2','closest to the target'].every(x=>tiles.includes(x)),'tiles: longest, average, throws, consistency, on line, off line, inside C1, inside C2, closest to the target ('+tiles.join(', ')+')');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdwrap .stat')].some(e=>/inside C1/.test(e.textContent)&&/40%/.test(e.textContent))),'inside C1: 2 of 5 = 40%');
const say=await A.text('.fdsay');
ok(/Set 1 averaged 24\d′ and set 2 averaged 29\d′/.test(say)&&/warmed up/.test(say),'it says what the sets show: set 1 averaged 247, set 2 averaged 296, you warmed up');
ok(/Best disc today: the Destroyer/.test(say)&&/first wrap-up/.test(say),'it names the best disc, and says the next session will be compared with this one');
ok(await A.p.evaluate(()=>!!document.querySelector('.fdwrap #fdchart svg .fdtgt')&&document.querySelectorAll('.fdwrap #fdboard .dstat').length===3),'the range chart and the disc list are in the wrap-up too');
await A.p.screenshot({path:'shots/v35-field-wrap.png',fullPage:false});
await A.p.evaluate(()=>document.querySelector('.fdsay').scrollIntoView({block:'start'}));await A.wait(120);
await A.p.screenshot({path:'shots/v35-field-wrap2.png'});

console.log('A FINISHED SESSION IS NOT PICKED UP AGAIN');
await A.p.evaluate(()=>document.querySelector('#fieldd').close());await A.wait(200);await A.tap('#fieldb');
ok(await A.seen('[data-fd="tee"]')&&!(await A.seen('.fdwrap')),'opening field practice again starts fresh, not inside the finished session');
ok(await A.seen('.fdpasth [data-fd="trend"]')&&/Wrap-up/.test(await A.text('.fdpast [data-fdopen]')),'the earlier sessions list has Compare, and each session a Wrap-up button');

console.log('A SECOND SESSION, COMPARED WITH THE FIRST');
await A.ctx.setGeolocation({latitude:TEE[0],longitude:TEE[1],accuracy:4});await A.wait(3000); // the last reading (out in the field) is too old to reuse
await A.tap('[data-fd="tee"]');await A.settle();
// the second session is stamped a day later
await A.p.evaluate(()=>{const L=JSON.parse(localStorage.getItem('cg-field'));L[1].t=L[0].t+864e5;localStorage.setItem('cg-field',JSON.stringify(L))});
await A.walk(350,3);await A.mark('Destroyer');await A.walk(290,-4);await A.mark('Buzzz');await A.walk(200,6);await A.mark('Aviar');
await A.tap('[data-fd="finish"]');
const w2=await A.text('.fdwrap');
ok(/compared with/.test(w2)&&await A.p.evaluate(()=>document.querySelectorAll('.fdwrap .fdd.good,.fdwrap .fdd.bad').length>=2),'the second wrap-up compares each number with last time (green when better, red when worse)');
ok(/better than last time/.test(w2)&&/🏆 your longest in the field/.test(w2),'the average went up ("better than last time"), and 350 feet is a new field record');
ok(/Destroyer: 350′ today, \d+′ more than your earlier field average/.test(w2),'it notices the Destroyer flew farther than its earlier field average');

console.log('COMPARE SESSIONS');
await A.tap('.fdwrap [data-fd="trend"]');
ok(await A.seen('.fdtrend'),'Compare sessions opens');
ok(await A.p.evaluate(()=>{const s=document.querySelector('.fdtc svg');return !!s&&s.querySelectorAll('.fdtp').length===2&&!!s.querySelector('polyline')}),'a line chart with one dot per session');
ok(await A.p.evaluate(()=>document.querySelectorAll('.fdtab tbody tr').length===2),'and a table with a row per session (newest first)');
ok(/Two sessions so far/.test(await A.text('.fdhl')),'with two sessions it says a trend needs a few more');
await A.p.screenshot({path:'shots/v35-field-compare.png'});
await A.tap('[data-fdm="max"]');
ok(await A.p.evaluate(()=>document.querySelector('[data-fdm="max"]').getAttribute('aria-pressed')==='true'&&/Longest/.test(document.querySelector('.fdtc svg').getAttribute('aria-label'))),'the chips switch what is compared (Longest)');
await A.p.selectOption('#fdtdisc','Buzzz');await A.wait(200);
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdtab tbody tr')].map(r=>r.children[1].textContent).join(',')==='1,2'),'picking one disc compares only that disc (Buzzz: 1 throw, then 2)');
// a third and fourth session make a trend sentence
await A.p.evaluate(()=>{const L=JSON.parse(localStorage.getItem('cg-field')),b=L[1];for(const k of [2,3]){const S=JSON.parse(JSON.stringify(b));S.id='fx'+k;S.t=b.t+k*864e5;S.throws.forEach((t,i)=>{t.id='x'+k+i;t.ft+=20*k});L.push(S)}localStorage.setItem('cg-field',JSON.stringify(L))});
await A.p.selectOption('#fdtdisc','*');await A.tap('[data-fdm="avg"]');
ok(/improving/.test(await A.text('.fdhl')),'with four sessions getting longer, it says your average is improving');
await A.p.screenshot({path:'shots/v35-field-compare4.png'});
await A.tap('.fdtab tbody tr:last-child');
ok(await A.seen('.fdwrap')&&/first wrap-up/.test(await A.text('.fdwrap')),'tapping a row opens that session\'s wrap-up');
await A.tap('.fdwrap [data-fd="resume"]');
F=await A.field();
ok(await A.seen('.fdlist')&&!F.find(S=>S.id===F[0].id).done,'Keep throwing reopens the session for more throws');

ok(!errs.length,'no script errors'+(errs.length?': '+errs.join(' || '):''));
await b.close();console.log(fails?`${fails} FAILED`:'ALL PASSED');process.exit(fails?1:0);
