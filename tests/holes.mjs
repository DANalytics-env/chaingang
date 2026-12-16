// v30: add holes from the card and the Play screen, delete a round with undo, clear a course's map spots
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// A custom 18-hole course with tee and basket spots, like the one the user mapped, plus two saved rounds on it and one on Pony Express.
function seed({card=18}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  const par=Array(18).fill(3),gps={};for(let h=1;h<=18;h++)gps[h]={tee:[39.20+h*.0009,-119.75],basket:[39.2006+h*.0009,-119.7494]};
  const courses={jl:{name:'James Lee',par,ft:par.map(()=>250),gps,notes:{3:'Left of the big pine'},pos:{},lastPos:{},teeElev:{}}};
  localStorage.setItem('cg-courses',JSON.stringify(courses));
  const rd=(id,date,add,course='jl',name='James Lee',n=18)=>({id,course,courseName:name,par:Array(n).fill(3),level:'int',date,notes:'',saved:Date.parse(date),players:[{name:'Dan',scores:Array(n).fill(3).map((v,i)=>v+(i%add===0?1:0))}],
    throws:[{id:'t'+id,p:'Dan',h:0,n:1,t:1,kind:'drive',disc:'Destroyer',from:gps[1].tee,to:[39.2013,-119.7496],ft:240,acc:10,before:250,left:30,side:4}]});
  localStorage.setItem('cr-rounds2',JSON.stringify([rd('bad','2026-12-10',2),rd('good','2026-12-14',5),rd('pony1','2026-12-12',3,'pony','Carson Ridge: Pony Express',9)]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'jl',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:Array(18).fill(0).map((v,i)=>i<card?3+(i%4===0?1:0):0)}]}));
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
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(150)};
  const course=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')).jl),draft=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2'))),rounds=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2')).map(r=>r.id));
  return{ctx,p,seen,text,wait,tap,course,draft,rounds};
}

console.log('ADD A HOLE FROM THE CARD');
const A=await phone();
ok(await A.seen('#addhole')&&/Add hole 19/.test(await A.text('#addhole')),'under the 18 score rows the card offers "Add hole 19"');
ok(await A.p.evaluate(()=>{const a=document.querySelector('#addhole').getBoundingClientRect(),h=document.querySelector('#holes').getBoundingClientRect();return a.top>=h.bottom-1&&a.height>=44}),'the button sits right below the last hole and is big enough for a thumb');
await A.tap('#addhole');
ok(await A.p.evaluate(()=>document.querySelector('#addhd').open),'tapping it opens a small "Add holes" sheet');
ok(await A.text('#addhgo')==='Add hole 19','the sheet starts at one hole: "Add hole 19"');
await A.tap('#addhp');await A.tap('#addhp');await A.tap('#addhp');
ok(await A.text('#addhgo')==='Add holes 19 to 22','three taps on + make it "Add holes 19 to 22"');
await A.tap('#addhpar [data-ap="4"]');
ok(await A.p.evaluate(()=>document.querySelector('#addhpar [data-ap="4"]').getAttribute('aria-pressed')==='true'),'par 4 can be picked for the new holes');
await A.tap('#addhpar [data-ap="3"]');
await A.p.screenshot({path:'shots/v30-add-holes.png'});
await A.tap('#addhgo');
let c=await A.course(),d=await A.draft();
ok(c.par.length===22&&c.par.slice(18).every(v=>v===3)&&c.ft.length===22,'the course now has 22 holes, the new four at par 3');
ok(Object.keys(c.gps).length===18&&c.notes[3]==='Left of the big pine','tee and basket spots and hole notes on the first 18 are untouched');
ok(d.players[0].scores.length===22&&d.players[0].scores.slice(0,18).every(v=>v>0)&&d.players[0].scores.slice(18).every(v=>v===0),'the 18 scores already on the card stay, holes 19 to 22 are empty and ready');
ok(await A.p.evaluate(()=>document.querySelectorAll('#holes li.hole').length===22),'the card shows 22 score rows');
ok(/Added holes 19 to 22/.test(await A.text('#msg')),'a message confirms what was added');
ok(/Add hole 23/.test(await A.text('#addhole')),'the button now offers hole 23');
ok(/James Lee \(22\)/.test(await A.p.evaluate(()=>document.querySelector('#course').selectedOptions[0].textContent)),'the course picker says James Lee (22)');
await A.p.reload();await A.wait(500);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
ok(await A.p.evaluate(()=>document.querySelectorAll('#holes li.hole').length===22),'after closing and reopening the app the course still has 22 holes');
// the hole picker
await A.tap('#setupsum');await A.tap('#holesb');
ok(await A.seen('#hquick [data-hq="first18"]'),'the hole picker gains a "Holes 1 to 18" shortcut on a course with more than 18');
await A.tap('#hquick [data-hq="first18"]');
ok(/Holes 1 to 18/.test(await A.text('#holesb')),'picking it sets today to holes 1 to 18');
await A.p.evaluate(()=>document.querySelector('#holesd').close());
// old rounds on the grown course
await A.p.click('.tabbar [data-tab="stats"]').catch(()=>{});await A.wait(200);
const tabsel=await A.p.evaluate(()=>[...document.querySelectorAll('.tabbar button')].map(b=>b.outerHTML.slice(0,80)));
ok(await A.p.evaluate(()=>document.querySelectorAll('#list button[data-recap]').length===2),'with holes 1 to 18 picked, Stats still lists both 18-hole rounds saved before the course grew');
await A.p.evaluate(()=>{showTab('card')});await A.tap('#holesb');await A.tap('#hquick [data-hq="all"]');await A.p.evaluate(()=>document.querySelector('#holesd').close());
await A.p.evaluate(()=>{showTab('stats')});await A.wait(150);
ok(await A.p.evaluate(()=>document.querySelectorAll('#list button[data-recap]').length===0),'with all 22 picked, the old 18-hole rounds are not compared against a 22-hole layout');
ok(await A.p.evaluate(()=>!document.querySelector('#recap').open),'nothing popped open by accident');

console.log('ADD A HOLE FROM THE PLAY SCREEN (standing on hole 18)');
const B=await phone({card:17});
await B.tap('#playb');await B.wait(300);
await B.p.evaluate(()=>document.querySelector('#pstrip [data-go="17"]').click());await B.wait(200);
ok(await B.seen('#paddhole')&&/Add hole 19/.test(await B.text('#paddhole')),'on hole 18 the Play screen shows "More holes out here? Add hole 19" above nothing else to hunt for');
await B.p.evaluate(()=>document.querySelector('#pstrip [data-go="5"]').click());await B.wait(200);
ok(!(await B.seen('#paddhole')),'on any other hole that button stays out of the way');
await B.p.evaluate(()=>document.querySelector('#pstrip [data-go="17"]').click());await B.wait(200);
await B.p.screenshot({path:'shots/v30-play-add.png'});
await B.p.click('#paddhole');await B.wait(200);
ok(await B.p.evaluate(()=>document.querySelector('#addhd').open),'the same sheet opens on top of the Play screen');
await B.p.click('#addhgo');await B.wait(250);
ok((await B.course()).par.length===19,'one tap adds hole 19');
ok(await B.text('#phole')==='18'&&/Next hole/.test(await B.text('#pnext')),'you stay on hole 18, and the big button changes from "Finish round" to "Next hole"');
ok(/Added hole 19/.test(await B.text('#pmsg')),'the Play screen says so');
await B.p.click('.pp .plus');await B.wait(1200);await B.p.click('#pnext');await B.wait(300);
ok(await B.text('#phole')==='19'&&await B.text('#ppar')==='3','Next hole goes to hole 19, par 3');
// the finish sheet also offers it
await B.p.click('#pnext');await B.wait(300);
ok(await B.seen('#pfadd')&&/add hole 20/.test(await B.text('#pfadd')),'the round summary sheet also offers "add hole 20" for anyone who only notices at the end');
await B.p.click('#pfadd');await B.wait(200);await B.p.click('#addhgo');await B.wait(250);
ok((await B.course()).par.length===20&&!(await B.seen('#pfin')),'adding from there closes the summary and the round carries on');
// the cap
const C=await phone();
await C.p.evaluate(()=>{for(let i=0;i<3;i++){document.querySelector('#addhole').click();for(let k=0;k<40;k++)document.querySelector('#addhp').click();document.querySelector('#addhgo').click()}});await C.wait(200);
ok((await C.course()).par.length===36&&!(await C.seen('#addhole')),'a course stops at 36 holes, and the button disappears there');

console.log('DELETE A ROUND');
const E=await phone();
await E.p.evaluate(()=>showTab('stats'));await E.wait(200);
ok(await E.seen('#allrounds')&&/Saved rounds \(3\)/.test(await E.text('#allrounds')),'the top of Stats has a "Saved rounds (3)" button');
ok(await E.p.evaluate(()=>document.querySelector('#allrounds').getBoundingClientRect().top<400),'it is near the top of the page, not at the bottom');
await E.tap('#allrounds');
ok(await E.p.evaluate(()=>document.querySelector('#rndd').open&&document.querySelectorAll('#rndlist li').length===3),'it lists every saved round, across courses (two at James Lee, one at Pony Express)');
ok(await E.p.evaluate(()=>{const t=[...document.querySelectorAll('#rndlist li')].map(l=>l.textContent);return /2026-12-14/.test(t[0])&&/2026-12-10/.test(t[2])&&/Pony Express/.test(t[1])}),'newest first, each with its course, date and score');
await E.p.click('#rndlist [data-rnddel="bad"]');await E.wait(150);
ok(await E.seen('#rndlist [data-rndyes="bad"]')&&(await E.rounds()).length===3,'Delete asks once ("Delete this round?") before anything is removed');
await E.p.screenshot({path:'shots/v30-rounds.png'});
await E.p.click('#rndlist [data-rndno]');await E.wait(150);
ok(!(await E.seen('#rndlist [data-rndyes]'))&&(await E.rounds()).length===3,'"Keep" backs out');
await E.p.click('#rndlist [data-rnddel="bad"]');await E.wait(100);await E.p.click('#rndlist [data-rndyes="bad"]');await E.wait(250);
ok(String(await E.rounds())==='good,pony1','"Yes, delete" removes that round and only that round');
ok(await E.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-gone-rounds')).includes('bad')),'the deleted round is remembered, so a later backup restore does not bring it back by surprise');
ok(await E.seen('#undo')&&/Deleted the 2026-12-10 round at James Lee/.test(await E.text('#undotxt')),'an Undo bar appears saying which round went');
ok(await E.p.evaluate(()=>{const u=document.querySelector('#undob').getBoundingClientRect(),e=document.elementFromPoint(u.left+u.width/2,u.top+u.height/2);return e&&e.id==='undob'}),'the Undo button can really be tapped (it sits on top of the open list)');
ok(await E.p.evaluate(()=>allThrows().length===2),'the deleted round\'s throws are out of the disc numbers');
await E.p.click('#undob');await E.wait(250);
ok((await E.rounds()).length===3&&(await E.rounds()).includes('bad')&&!(await E.seen('#undo')),'Undo brings the round back');
ok(await E.p.evaluate(()=>!JSON.parse(localStorage.getItem('cg-gone-rounds')).includes('bad')&&allThrows().length===3),'and its throws count again');
await E.p.click('#rndlist [data-rnddel="bad"]');await E.wait(100);await E.p.click('#rndlist [data-rndyes="bad"]');await E.wait(200);
await E.p.evaluate(()=>document.querySelector('#rndd').close());await E.wait(150);
ok(/Saved rounds \(2\)/.test(await E.text('#allrounds'))&&await E.p.evaluate(()=>document.querySelectorAll('#list button[data-del]').length===1),'Stats updates: 2 saved rounds, one left on this course');
await E.p.reload();await E.wait(500);
ok(String(await E.rounds())==='good,pony1','the delete sticks after reopening the app');
// the old list at the bottom still works, now with undo
await E.p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());showTab('stats')});await E.wait(200);
await E.p.evaluate(()=>document.querySelector('#list button[data-del]').scrollIntoView({block:'center'}));
await E.p.click('#list button[data-del]');await E.p.click('#list button[data-del]');await E.wait(250);
ok(String(await E.rounds())==='pony1'&&await E.seen('#undo'),'the Delete in the per-course list at the bottom also works and also offers Undo');
await E.p.click('#undob');await E.wait(200);
ok(String(await E.rounds())==='good,pony1','Undo works from the page too');

console.log('CLEAR A COURSE\'S MAP SPOTS');
const G=await phone();
await G.tap('#setupsum');await G.tap('#editc');
ok(await G.seen('#cclear'),'the course editor has a "Clear map spots" button for a course you mapped');
await G.p.click('#cclear');await G.wait(150);
ok(/Tap again to clear 36 spots/.test(await G.text('#cclear'))&&Object.keys((await G.course()).gps).length===18,'the first tap only asks: "Tap again to clear 36 spots"');
await G.p.click('#cclear');await G.wait(250);
c=await G.course();
ok(Object.keys(c.gps).length===0,'the second tap clears every tee and basket spot');
ok(c.par.length===18&&c.ft[0]===250&&c.notes[3]==='Left of the big pine'&&(await G.rounds()).length===3,'pars, distances, hole notes and saved rounds are untouched');
ok(await G.seen('#undo')&&/Cleared 36 map spots at James Lee/.test(await G.text('#undotxt')),'an Undo bar appears');
await G.p.screenshot({path:'shots/v30-clear-spots.png'});
await G.p.click('#undob');await G.wait(250);
ok(Object.keys((await G.course()).gps).length===18,'Undo puts all 36 spots back');
const G2=await phone({card:0});await G2.p.selectOption('#course','pony');await G2.wait(200);await G2.p.evaluate(()=>openEditor('pony'));await G2.wait(200);
ok(!(await G2.seen('#cclear')),'built-in courses do not offer it (their spots ship with the app)');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
