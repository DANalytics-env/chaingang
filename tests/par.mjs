// v31: set a hole's par from the Play screen. Tap the big par number, pick the right one.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
function seed({course='jl'}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  const par=Array(18).fill(3),gps={};for(let h=1;h<=18;h++)gps[h]={tee:[39.20+h*.0009,-119.75],basket:[39.2006+h*.0009,-119.7494]};
  localStorage.setItem('cg-courses',JSON.stringify({jl:{name:'James Lee',par,ft:par.map(()=>250),gps,notes:{},pos:{},lastPos:{},teeElev:{}}}));
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'old',course:'jl',courseName:'James Lee',par:Array(18).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,players:[{name:'Dan',scores:Array(18).fill(3)}],throws:[]}]));
  localStorage.setItem('cr-draft2',JSON.stringify({course,date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]}]}));
}
async function phone(opt={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(opt)})}`);
  p.setDefaultTimeout(5000);await p.goto(URL);await p.waitForTimeout(600);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.click(s);await wait(200)};
  const course=k=>p.evaluate(k=>JSON.parse(localStorage.getItem('cg-courses'))[k],k);
  const play=async()=>{await p.click('#tabs [data-go="play"]');await wait(400);await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='play')d.close()});await wait(100)};
  return{ctx,p,seen,text,wait,tap,course,play};
}

console.log('PAR ON THE PLAY SCREEN');
const A=await phone();await A.play();
ok(await A.p.evaluate(()=>document.querySelector('#play').open)&&await A.text('#ppar')==='3','Play opens on hole 1, par 3');
ok(await A.p.evaluate(()=>{const r=document.querySelector('#pparb').getBoundingClientRect();return r.width>=48&&r.height>=48}),'the big par number is a button, at least 48 px each way');
ok(/Par 3\. Tap to change the par for hole 1/.test(await A.p.evaluate(()=>document.querySelector('#pparb').getAttribute('aria-label'))),'a screen reader hears "Par 3. Tap to change the par for hole 1"');
ok(await A.p.evaluate(()=>/✎/.test(document.querySelector('#pparb').textContent)),'a small pencil next to the number hints that it can be changed');
await A.p.screenshot({path:'shots/v31-par-play.png'});
await A.tap('#pparb');
ok(await A.p.evaluate(()=>document.querySelector('#ppard').open)&&await A.text('#ppardh')==='Par for hole 1','tapping it opens "Par for hole 1"');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#ppardrow [data-pp]')].map(e=>e.textContent).join('')==='23456'&&document.querySelector('#ppardrow [aria-pressed="true"]').textContent==='3'),'five big buttons, 2 to 6, with today\'s par 3 lit');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#ppardrow [data-pp]')].every(e=>e.getBoundingClientRect().height>=60)),'the buttons are 60 px tall or more');
ok(/James Lee/.test(await A.text('#ppardsub'))&&/every round from now on/.test(await A.text('#ppardsub')),'the sheet names the course and says the par is saved for later rounds');
await A.p.screenshot({path:'shots/v31-par-pick.png'});
await A.tap('#ppardrow [data-pp="4"]');
ok(!(await A.p.evaluate(()=>document.querySelector('#ppard').open))&&await A.text('#ppar')==='4','one tap on 4 closes the sheet and the Play screen shows par 4');
ok((await A.course('jl')).par[0]===4&&(await A.course('jl')).par[1]===3,'the course now has par 4 on hole 1, the other holes are untouched');
ok(await A.seen('#undo')&&/Hole 1 is now par 4 \(it was 3\)/.test(await A.text('#undotxt')),'a bar confirms "Hole 1 is now par 4 (it was 3)" with Undo');
ok(await A.p.evaluate(()=>hp(0).par===4)&&await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2'))[0].par[0]===3),'the card uses par 4 too, and the round saved last week keeps its par 3');
await A.p.screenshot({path:'shots/v31-par-done.png'});
await A.p.click('#undob');await A.wait(250);
ok(await A.text('#ppar')==='3'&&(await A.course('jl')).par[0]===3,'Undo puts par 3 back');
await A.tap('#pparb');await A.tap('#ppard button[value="cancel"]');
ok(await A.text('#ppar')==='3','Cancel changes nothing');
await A.tap('#pparb');await A.tap('#ppardrow [data-pp="3"]');
ok(!(await A.p.evaluate(()=>document.querySelector('#ppard').open))&&!(await A.seen('#undo'))&&await A.text('#ppar')==='3','picking the par the hole already has just closes the sheet');
await A.tap('#pparb');await A.tap('#ppardrow [data-pp="5"]');
await A.tap('#pnext');
ok(await A.text('#phole')==='2'&&await A.text('#ppar')==='3','the next hole still shows its own par 3');
await A.tap('#pparb');
ok(await A.text('#ppardh')==='Par for hole 2','on hole 2 the sheet says "Par for hole 2"');
await A.tap('#ppard button[value="cancel"]');
await A.p.reload();await A.wait(500);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
ok((await A.course('jl')).par[0]===5&&await A.p.evaluate(()=>hp(0).par===5),'after closing and reopening the app, hole 1 is still par 5');

console.log('A COURSE WITH BASKET POSITIONS');
const B=await phone({course:'stadium'});await B.play();
const before=await B.p.evaluate(()=>({par:hp(0).par,pos:hp(0).pos?hp(0).pos.id:null,n:(hp(0).list||[]).length,list:(hp(0).list||[]).map(q=>q.id+':'+q.par)}));
await B.tap('#pparb');
const pick=before.par===4?5:4;
await B.tap(`#ppardrow [data-pp="${pick}"]`);
const after=await B.p.evaluate(()=>({par:hp(0).par,list:(hp(0).list||[]).map(q=>q.id+':'+q.par)}));
ok(after.par===pick&&await B.text('#ppar')===String(pick),`on a built-in course (basket ${before.pos||'single'}) the par changes the same way: ${before.par} to ${pick}`);
console.log('    basket positions on hole 1 before:',before.list.join(' '),'after:',after.list.join(' '));
if(before.n>1)ok(after.list.filter((v,i)=>v!==before.list[i]).length===1&&after.list.includes(before.pos+':'+pick),'only the basket position in play today gets the new par, the other positions keep theirs');
ok(/basket [A-Z0-9]/i.test(await B.p.evaluate(()=>{document.querySelector('#pparb').click();return document.querySelector('#ppardsub').textContent})),'the sheet names the course (and the basket position when there is one)');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
