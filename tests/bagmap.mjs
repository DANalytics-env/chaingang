// v37: Bag map (every disc placed by speed and stability, the gaps that matter marked) and "What should I buy next?"
// (ideas from the gaps, from how far this player really throws, and from discs already on the shelf).
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const D=(id,name,type,brand,n,bag=true)=>({id,name,type,brand,...(n?{speed:n[0],glide:n[1],turn:n[2],fade:n[3]}:{}),bag});
const FULL=[D('a','Aviar','putter','Innova',[2,3,0,1]),D('b','Buzzz','midrange','Discraft',[5,4,-1,1]),D('z','Zone','midrange','Discraft',[4,3,0,3]),D('l','Leopard3','fairway','Innova',[7,5,-2,1]),D('f','FD','fairway','Discmania',[7,6,0,1]),
  D('t','Teebird','fairway','Innova',[7,5,0,2]),D('s','Sidewinder','driver','Innova',[9,5,-3,1]),D('e','Escape','driver','Dynamic Discs',[9,5,-1,2]),D('w','Wraith','driver','Innova',[11,5,-1,3])];
// one phone: its discs, and average drives per disc as [name, feet] (three throws each)
async function phone(discs,avgs=[]){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
  const out=[];await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>{out.push(r.request().url());return r.abort()});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${(function(discs,avgs){
    localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');localStorage.setItem('cg-discs',JSON.stringify(discs));
    let n=0;const thr=(disc,ft)=>({id:'t'+(n++),p:'Dan',h:n%9,n:1,t:1e12+n*6e4,kind:'drive',disc,from:[39.2,-119.75],to:[39.2006,-119.7496],ft,acc:10,before:277,left:40,side:0});
    const throws=avgs.flatMap(([d,ft])=>[thr(d,ft-5),thr(d,ft),thr(d,ft+5)]);
    localStorage.setItem('cr-rounds2',JSON.stringify([{id:'r1',course:'jl',courseName:'James Lee',par:Array(18).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,players:[{name:'Dan',scores:Array(18).fill(3)}],throws}]));
  }).toString()})(${JSON.stringify(discs)},${JSON.stringify(avgs)})}`);
  p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const wait=ms=>p.waitForTimeout(ms),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent.replace(/\s+/g,' ').trim():''},s);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(450)};
  const open=async()=>{await tap('#tabs [data-tab="caddy"]');await tap('#cdbagmap')};
  // what is in a spot of the map: the disc names, "gap", or "" for an empty spot that does not matter
  const cell=k=>p.evaluate(k=>{const c=document.querySelector(`#bmgrid [data-bmc="${k}"]`);return c.classList.contains('gap')?'gap':[...c.querySelectorAll('[data-bmd]')].map(e=>e.textContent.trim()).join('+')},k);
  const gaps=()=>p.evaluate(()=>[...document.querySelectorAll('#bmgrid .bmcell.gap')].map(c=>c.dataset.bmc).sort().join(' '));
  const ideas=()=>p.evaluate(()=>[...document.querySelectorAll('#bmbuy [data-bmi]')].map(e=>e.dataset.bmi).join(' '));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1},s);
  return{p,out,wait,text,tap,open,cell,gaps,ideas,seen};
}

console.log('A NEW PLAYER: TWO DISCS WITH NUMBERS, ONE WITHOUT, ONE ON THE SHELF, 200 FOOT DRIVES');
const A=await phone([D('d1','Destroyer','driver','Innova',[12,5,-1,3]),D('d2','Buzzz','midrange','Discraft',[5,4,-1,1]),D('d3','Mystery','driver','',null),D('d4','Leopard3','fairway','Innova',[7,5,-2,1],false)],[['Destroyer',200],['Buzzz',195]]);
await A.open();const sent0=A.out.length;
ok(await A.p.evaluate(()=>document.querySelector('#bagmapd').open)&&/Bag map/.test(await A.text('#bagmaph')),'"🗺 Bag map and what to buy" on the Caddy page opens the Bag map');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#bmgrid [role=columnheader] b')].map(e=>e.textContent).join()==='Understable,Stable,Overstable'&&[...document.querySelectorAll('#bmgrid [role=rowheader] b')].map(e=>e.textContent).join()==='Distance,Fairway,Midrange,Putter'),'the map has three columns (understable, stable, overstable) and four rows, fastest discs on top');
ok(await A.cell('dist|over')==='Destroyer'&&await A.cell('mid|stable')==='Buzzz','Destroyer (12 | 5 | −1 | 3) sits in overstable distance drivers, Buzzz (5 | 4 | −1 | 1) in stable midranges');
ok(await A.gaps()==='fair|over fair|stable fair|under mid|over putt|stable','the gaps that matter are marked: a putter, an overstable midrange, and all three fairway drivers ('+(await A.gaps())+')');
ok(await A.cell('dist|under')===''&&await A.cell('dist|stable')==='','empty distance driver spots are NOT called gaps for a player who throws 200 feet');
ok(/Not on the map yet: Mystery\. Add its four numbers/.test(await A.text('#bmloose'))&&await A.p.evaluate(()=>!document.querySelector('#bmgrid').textContent.includes('Leopard3')),'a disc without numbers is listed under the map ("Not on the map yet: Mystery"), and a shelf disc is not on the map');
ok(/Your longest average is 200′ \(Destroyer\), so these suit an easy throw/.test(await A.text('#bmreach')),'the suggestions say what they are based on: "'+(await A.text('#bmreach'))+'"');
ok(await A.ideas()==='putt fast fair|stable'&&/Show 2 more/.test(await A.text('#bmmore')),'the three most useful ideas come first (a putter, a slower driver, a straight fairway driver), with "Show 2 more"');
const fast=await A.text('#bmi-fast');
ok(/A slower driver than your Destroyer/.test(fast)&&/speed 12 disc, built for a faster throw than your 200′ drives/.test(fast)&&/averages 200′ for you, about the same as your Buzzz \(195′\), a midrange/.test(fast)&&/Look for numbers near 7 \| 5 \| −2 \| 1/.test(fast),'the slower driver idea uses the player\'s own throws: the speed 12 goes no farther than the midrange, so look near 7 | 5 | −2 | 1');
ok(/You already own one: Leopard3 is on your shelf/.test(fast)&&!/For example:.*Leopard3/.test(fast)&&/Diamond/.test(fast),'it notices the Leopard3 on the shelf before sending the player shopping, and never suggests a disc they own');
ok(/Aviar Innova · 2 \| 3 \| 0 \| 1/.test(await A.text('#bmi-putt'))&&await A.p.evaluate(()=>!document.querySelector('#bagmapbody a[href]')),'each idea names up to three example discs with their numbers (Aviar 2 | 3 | 0 | 1), with no shop links anywhere');
await A.p.evaluate(()=>document.querySelector('#bagmapd').scrollTop=0);await A.wait(200);await A.p.screenshot({path:'shots/v37-bagmap-top.png'});
await A.p.evaluate(()=>document.querySelector('#bmbuyh').scrollIntoView({block:'start'}));await A.wait(250);await A.p.screenshot({path:'shots/v37-bagmap-buy.png'});

console.log('TAPPING THE MAP');
await A.tap('#bmgrid [data-bmgo="mid|over"]');await A.wait(700);
ok(await A.ideas()==='putt fast fair|stable mid|over fair|over'&&await A.seen('#bmi-mid-over')&&/overstable approach disc/.test(await A.text('#bmi-mid-over h4')),'tap a "＋ gap" spot: the page jumps to that idea ("An overstable approach disc")');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#bmbuy .bmex .num')].every(e=>+e.textContent.split('|')[0]<=9)),'for an easy throw no example is faster than speed 9');
await A.tap('#bmgrid [data-bmgo="fair|under"]');await A.wait(700);
ok(await A.seen('#bmi-fast'),'the understable fairway gap leads to the slower driver idea (one idea, not two for the same disc)');
await A.tap('#bmi-putt [data-bmsee]');
ok(await A.p.evaluate(()=>document.querySelector('#flightd').open&&[...document.querySelectorAll('#flnums b')].map(e=>e.textContent).join(' ')==='2 3 0 1'&&document.querySelector('#flightd [data-flthr="easy"]').getAttribute('aria-pressed')==='true'),'"See how it flies" opens the flight numbers guide set to 2 | 3 | 0 | 1 and to this player\'s Easy throw');
await A.p.evaluate(()=>document.querySelector('#flightd').close());await A.wait(250);
ok(await A.p.evaluate(()=>document.querySelector('#bagmapd').open),'closing the guide comes back to the Bag map');
await A.tap('#bmgrid [data-bmd="d2"]');
ok(await A.p.evaluate(()=>document.querySelector('#dcard').open&&/Buzzz/.test(document.querySelector('#dcard').textContent)),'tap a disc on the map: its disc card opens');
await A.p.evaluate(()=>document.querySelector('#dcard').close());await A.wait(250);
await A.tap('#bmi-fast [data-bmbag]');
ok(await A.cell('fair|under')==='Leopard3'&&!(await A.ideas()).includes('fast')&&await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-discs')).find(d=>d.id==='d4').bag===true),'"Put it in the bag": Leopard3 moves onto the map, the gap closes and the slower driver idea goes away');
await A.tap('#bagmapbody [data-openflight]');
ok(await A.p.evaluate(()=>document.querySelector('#flightd').open),'"What do the four numbers mean?" under the map opens the guide');
await A.p.evaluate(()=>document.querySelector('#flightd').close());await A.wait(250);
await A.tap('#bmedit');
ok(await A.p.evaluate(()=>!document.querySelector('#bagmapd').open&&document.querySelector('#discd').open&&!!document.querySelector('#discd [data-dk="speed"][data-id="d3"]')),'"Add numbers" closes the map and opens the disc editor');
ok(A.out.slice(sent0).every(u=>/[?&]p=(%2Fapp|week-\d+)(&|$)/.test(u))&&!A.out.some(u=>/Destroyer|Buzzz|Leopard|bag/i.test(u)),'looking at the map and the ideas counts nothing new and never sends a disc name off the phone');

console.log('A FULL BAG, NO MEASURED THROWS');
const B=await phone(FULL);
await B.p.evaluate(()=>document.querySelector('#cdedit').click());await B.wait(400);await B.tap('#dtabs [data-dt="bag"]');await B.tap('#dbagmap');
ok(await B.p.evaluate(()=>document.querySelector('#bagmapd').open),'the bag view in My discs has "🗺 Bag map and what to buy next" too');
ok(await B.gaps()===''&&await B.cell('putt|stable')==='Aviar'&&await B.cell('mid|over')==='Zone'&&await B.cell('fair|under')==='Leopard3'&&await B.cell('fair|stable')==='FD'&&await B.cell('fair|over')==='Teebird'&&await B.cell('dist|under')==='Sidewinder'&&await B.cell('dist|stable')==='Escape'&&await B.cell('dist|over')==='Wraith','nine discs, nine different spots, no gaps');
ok(/Nothing\. Your bag covers the main shots/.test(await B.text('#bmfull'))&&/practice/.test(await B.text('#bmfull'))&&/No measured drives yet, so these suit an average throw/.test(await B.text('#bmreach')),'"What should I buy next?" answers "Nothing. Your bag covers the main shots" and points to practice');
await B.p.screenshot({path:'shots/v37-bagmap-full.png'});
await B.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await B.wait(200);
await B.p.evaluate(()=>document.querySelector('.help [data-openbagmap], [data-openbagmap]').click());await B.wait(400);
ok(await B.p.evaluate(()=>document.querySelector('#bagmapd').open),'Help has a link to the Bag map');
await B.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await B.wait(200);
await B.tap('#tabs [data-tab="caddy"]');await B.tap('#cdflight');await B.tap('#flightd [data-openbagmap]');
ok(await B.p.evaluate(()=>document.querySelector('#bagmapd').open&&!document.querySelector('#flightd').open),'the flight numbers guide ends with a button to the Bag map');

console.log('THE SAME FULL BAG WITH REAL THROWS: A HOLE IN THE DISTANCES');
const C=await phone(FULL,[['Buzzz',200],['Teebird',220],['Escape',310]]);await C.open();
const gap=await C.text('#bmi-gap');
ok(await C.ideas()==='gap'&&/Something between your Teebird and your Escape/.test(gap)&&/Nothing in your bag lands between 220′ \(Teebird\) and 310′ \(Escape\)\. A speed 8 disc should fill that 90′ window/.test(gap),'no empty spot, but the throws show a 90 foot hole between two discs: "Something between your Teebird and your Escape"');
ok(/310′ \(Escape\), so these suit an average throw/.test(await C.text('#bmreach')),'310 foot drives count as an average throw');

console.log('A BIG ARM AND A SMALL BAG');
const H=await phone([D('a','Aviar','putter','Innova',[2,3,0,1]),D('b','Buzzz','midrange','Discraft',[5,4,-1,1]),D('t','Thunderbird','driver','Innova',[9,5,0,2])],[['Thunderbird',350],['Buzzz',260]]);await H.open();
ok(/350′ \(Thunderbird\), so these suit a hard throw/.test(await H.text('#bmreach'))&&(await H.gaps()).includes('dist|stable')&&(await H.gaps()).includes('dist|under'),'350 foot drives count as a hard throw, and now the empty distance driver spots ARE gaps');
await H.tap('#bmmore');
ok(/Look for numbers near 13 \| 6 \| −2 \| 2/.test(await H.text('#bmi-dist-stable'))&&/Shryke/.test(await H.text('#bmi-dist-stable'))&&!(await H.ideas()).includes('fast'),'a hard throw is offered a speed 13 driver (Shryke), which the 200 foot player never sees');

console.log('NO DISCS YET');
const E=await phone([]);await E.open();
ok(/Add your discs and tick the ones you carry/.test(await E.text('#bagmapbody'))&&/Add the discs you carry first/.test(await E.text('#bmbuy'))&&await E.gaps()==='','an empty bag shows an empty map and asks for discs first, with no gaps and no ideas');
// a putter that has no numbers still counts as a putter
const P=await phone([D('m','Old putter','putter','',null),D('b','Buzzz','midrange','Discraft',[5,4,-1,1])]);await P.open();
ok(!(await P.ideas()).includes('putt')&&!(await P.gaps()).includes('putt')&&/Not on the map yet: Old putter/.test(await P.text('#bmloose')),'a putter without numbers still counts: no "buy a putter" idea, it is only asked for its numbers');
ok(await P.p.evaluate(()=>{const g=document.querySelector('#bmgrid');return g.getAttribute('role')==='table'&&/rows by speed, columns by stability/.test(g.getAttribute('aria-label'))&&[...g.querySelectorAll('.bmdisc')].every(e=>e.getAttribute('title'))}),'the map is described for screen readers and every disc on it carries its name and numbers');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');if(errs.length)fails++;
console.log(fails?`\n${fails} FAILED`:'\nALL CHECKS PASSED');await b.close();process.exit(fails?1:0);
