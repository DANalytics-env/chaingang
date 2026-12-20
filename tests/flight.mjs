// v37: "The four numbers on a disc": the explainer, the sketch that bends as the numbers change, one fixed throw,
// pin to compare two discs, left-handed and forehand mirrored, and every way into the page.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
function seed(){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  localStorage.setItem('cg-discs',JSON.stringify([
    {id:'d1',name:'Destroyer',type:'driver',brand:'Innova',speed:12,glide:5,turn:-1,fade:3,bag:true},
    {id:'d2',name:'Buzzz',type:'midrange',brand:'Discraft',speed:5,glide:4,turn:-1,fade:1,bag:true},
    {id:'d3',name:'Mystery',type:'putter',bag:true}]));
}
const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})()}`);
p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(700);
await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
const wait=ms=>p.waitForTimeout(ms),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s);
const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(450)};
const nums=()=>p.evaluate(()=>[...document.querySelectorAll('#flnums b')].map(e=>e.textContent).join(' '));
const set=async(k,v)=>{await p.evaluate(([k,v])=>{const i=document.querySelector(`#flightd input[data-fl="${k}"]`);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))},[k,v]);await wait(120)};
// the drawn line: where it is widest toward the right, where it ends, and how long it is (all in picture units; the middle is x = 180)
const line=(id='#flpath')=>p.evaluate(id=>{const e=document.querySelector(id);if(!e)return null;const P=e.getAttribute('d').slice(1).split('L').map(q=>q.split(',').map(Number));
  return{maxX:Math.max(...P.map(q=>q[0])),minX:Math.min(...P.map(q=>q[0])),endX:P[P.length-1][0],len:P[0][1]-P[P.length-1][1]}},id);

console.log('OPENING THE GUIDE FROM THE CADDY PAGE');
await tap('#tabs [data-tab="caddy"]');await tap('#cdflight');
ok(await p.evaluate(()=>document.querySelector('#flightd').open)&&/four numbers/.test(await text('#flighth')),'"🔢 Flight numbers" on the Caddy page opens "The four numbers on a disc"');
ok(await nums()==='7 5 −2 1'&&await p.evaluate(()=>[...document.querySelectorAll('#flnums span')].map(e=>e.lastChild.textContent).join()==='speed,glide,turn,fade'),'it starts on a fairway driver, 7 | 5 | −2 | 1, labelled speed, glide, turn, fade');
let L=await line();
ok(L&&L.maxX>190&&/Understable/.test(await text('#flstab'))&&/drifts \w[\w ]* to the right while it is flying fast/.test(await text('#flsay')),'the sketch drifts right of the aim line early and the words say so: "'+(await text('#flsay'))+'"');
ok(await p.evaluate(()=>[...document.querySelectorAll('#flightd [data-flc]')].map(e=>e.dataset.flc).join()==='speed,glide,turn,fade')&&/not<\/b> how far|not how far/.test(await p.evaluate(()=>document.querySelector('[data-flc="speed"]').innerHTML))&&/hook/.test(await text('[data-flc="fade"]'))&&/drift/.test(await text('[data-flc="turn"]'))&&/stays in the air/.test(await text('[data-flc="glide"]')),'four cards explain speed (not how far it goes), glide, turn (the early drift) and fade (the hook at the end)');
await p.screenshot({path:'shots/v37-flight-top.png'});

console.log('CHANGING THE NUMBERS');
await set('turn',0);await set('fade',3);L=await line();
ok(await nums()==='7 5 0 3'&&/Overstable/.test(await text('#flstab'))&&/holds a straight line.*then hooks \w[\w ]* to the left/.test(await text('#flsay'))&&L.maxX<184&&L.endX<165,'turn 0, fade 3: "Overstable", straight then a hook to the left, and the line ends left of the aim line');
await set('turn',-4);await set('fade',0);L=await line();
ok(/Understable/.test(await text('#flstab'))&&/never comes all the way back: it lands to the right/.test(await text('#flsay'))&&L.endX>190,'turn −4, fade 0: it drifts right and never comes back');
await set('turn',1);ok(await nums()==='7 5 +1 0','only turn is written with a plus sign: 7 | 5 | +1 | 0');
await set('turn',-1);await set('fade',1);const g2=(await line()).len;await set('glide',2);const g1=(await line()).len;await set('glide',6);const g3=(await line()).len;
ok(g1<g2&&g2<g3,'more glide, same throw: the line gets longer ('+[g1,g2,g3].map(v=>Math.round(v)).join(' < ')+')');
await tap('[data-flc="turn"] [data-flset="turn:-4"]');
ok((await nums()).split(' ')[2]==='−4','"See −4" on the Turn card sets the sketch to turn −4');

console.log('ONE FIXED THROW, TWO DISCS');
await tap('#flightd [data-flp="3"]');
ok(await nums()==='12 5 −1 3'&&await p.evaluate(()=>document.querySelector('[data-flp="3"]').getAttribute('aria-pressed')==='true'),'"Distance driver" sets 12 | 5 | −1 | 3');
ok(/Average throw, speed 12 disc: the throw is too slow for it/.test(await text('#flmore')),'with an Average throw the words say the throw is too slow for a speed 12 disc');
await set('speed',9);const nine=await line();await tap('#flpin');
ok(await p.evaluate(()=>!!document.querySelector('#flghost'))&&/Pinned:\s*9 \| 5 \| −1 \| 3/.test(await text('#flpinned'))&&await p.evaluate(()=>document.querySelector('#flpin').hidden),'📌 Pin to compare keeps the 9 | 5 | −1 | 3 line on the sketch as a dotted line');
await set('speed',12);const twelve=await line(),ghost=await line('#flghost');
ok(twelve.len<nine.len&&Math.abs(ghost.len-nine.len)<.5&&twelve.minX<nine.minX+0.01,'same Average throw: the speed 12 lands SHORTER than the pinned speed 9 and fades harder ('+Math.round(twelve.len)+' against '+Math.round(nine.len)+')');
await p.evaluate(()=>document.querySelector('#flightd').scrollTop=0);await wait(200);await p.screenshot({path:'shots/v37-flight-compare.png'});
await tap('#flightd [data-flthr="hard"]');const hard12=await line(),hard9=await line('#flghost');
ok(hard12.len>hard9.len&&/Hard throw, speed 12 disc: fast enough/.test(await text('#flmore'))&&await p.evaluate(()=>localStorage.getItem('cg-flthrow')==='"hard"'),'switch to a Hard throw and the 12 now flies farther than the 9: "fast enough, so it flies the way its numbers say"');
await tap('#flightd [data-flp="2"]');
ok(/Hard throw, speed 7 disc: faster than it needs, so it turns more/.test(await text('#flmore')),'a Hard throw with a 7 | 5 | −2 | 1: "faster than it needs, so it turns more than its number says"');
await tap('#flightd [data-flunpin]');
ok(await p.evaluate(()=>!document.querySelector('#flghost')&&!document.querySelector('#flpin').hidden),'✕ removes the pinned disc');
await tap('#flightd [data-flthr="avg"]');

console.log('LEFT-HANDED AND FOREHAND ARE MIRRORED');
await set('turn',-3);await set('fade',1);const rh=await line();
await p.selectOption('#flhand','lhbh');await wait(200);const lh=await line();
ok(Math.abs((rh.maxX-180)-(180-lh.minX))<.5&&/drifts \w[\w ]* to the left/.test(await text('#flsay'))&&await p.evaluate(()=>localStorage.getItem('cg-flhand')==='"lhbh"'),'left-handed backhand: the same line, flipped, and the words say it drifts left');
await p.selectOption('#flhand','rhbh');await wait(150);

console.log('YOUR OWN DISCS');
ok(await p.evaluate(()=>[...document.querySelectorAll('#flightd [data-flmine]')].map(e=>e.dataset.flmine).join()==='Destroyer,Buzzz'),'your own discs that have all four numbers are offered (Destroyer, Buzzz), the one without numbers is not');
await tap('#flightd [data-flmine="Buzzz"]');
ok(await nums()==='5 4 −1 1'&&/Buzzz/.test(await text('#flname')),'tap Buzzz: the sketch shows 5 | 4 | −1 | 1 with its name');
await p.evaluate(()=>document.querySelector('.flh2').scrollIntoView({block:'start'}));await wait(250);await p.screenshot({path:'shots/v37-flight-cards.png'});
await tap('#flbag');
ok(await p.evaluate(()=>!document.querySelector('#flightd').open&&document.querySelector('#discd').open),'"Open my discs" closes the guide and opens the bag');

console.log('OTHER WAYS IN');
await tap('#bagview [data-dcard="d1"]');
ok(await p.evaluate(()=>document.querySelector('#dcard').open&&!!document.querySelector('#dcwhy')),'a disc card has "What do these numbers mean?" under its flight numbers');
await p.screenshot({path:'shots/v37-disc-card-link.png'});
await tap('#dcwhy');
ok(await p.evaluate(()=>document.querySelector('#flightd').open)&&await nums()==='12 5 −1 3'&&/Destroyer/.test(await text('#flname')),'it opens the guide already set to that disc: Destroyer 12 | 5 | −1 | 3');
await p.evaluate(()=>{document.querySelector('#flightd').close();document.querySelector('#dcard').close()});await wait(200);
await tap('#dtabs [data-dt="edit"]');await tap('#dwhy');
ok(await p.evaluate(()=>document.querySelector('#flightd').open),'the disc editor has a "What do the four numbers mean?" link');
await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await wait(200);
await p.evaluate(()=>document.querySelector('[data-openflight]').click());await wait(400);
ok(await p.evaluate(()=>document.querySelector('#flightd').open),'Help has a link to the guide too');
ok(await p.evaluate(()=>{const s=document.querySelector('#flsvg');return /Sketch of the flight seen from above/.test(s.getAttribute('aria-label'))&&[...document.querySelectorAll('#flightd input[type=range]')].every(i=>i.getAttribute('aria-label')&&i.getAttribute('aria-valuetext'))}),'the sketch and the four sliders are described for screen readers');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');if(errs.length)fails++;
console.log(fails?`\n${fails} FAILED`:'\nALL CHECKS PASSED');await b.close();process.exit(fails?1:0);
