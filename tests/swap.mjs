// Swap courses phone to phone: phone A shows a looping QR code, phone B's camera (a stand-in fed with A's screen) reads it.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import {tabAware,oldStadium} from './tabs.mjs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];
async function phone(){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  await oldStadium(ctx); // Stadium as it was up to version 38: holes 1 and 2 still have spots to mark
  const p=tabAware(await ctx.newPage());p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(()=>{localStorage.setItem('cg-seen-info','true');
    // a stand-in camera: a canvas the test paints the other phone's screen onto
    const cv=document.createElement('canvas');cv.width=cv.height=480;const g=cv.getContext('2d');g.fillStyle='#888';g.fillRect(0,0,480,480);
    window.__feed=async url=>{const im=new Image();await new Promise(r=>{im.onload=r;im.onerror=r;im.src=url});g.fillStyle='#fff';g.fillRect(0,0,480,480);g.imageSmoothingEnabled=false;g.drawImage(im,45,45,390,390)};
    window.__cams=0;if(navigator.mediaDevices)navigator.mediaDevices.getUserMedia=async()=>{window.__cams++;return cv.captureStream(20)}});
  p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(400);
  const tap=async s=>{await p.click(s);await p.waitForTimeout(80)};
  return{ctx,p,tap};
}
const mk=(name,n,spots)=>({name,par:Array.from({length:n},(_,i)=>3+(i%5===0?1:0)),ft:Array.from({length:n},(_,i)=>200+i*13),gps:Object.fromEntries(Array.from({length:spots},(_,i)=>[i+1,{tee:[39.5+i*.001,-119.8-i*.0007],basket:[39.5008+i*.001,-119.8003-i*.0007]}])),notes:{1:'private note: throw the Buzzz'},pos:{},lastPos:{},teeElev:{}});
const seed=(p,list,stadiumSpot)=>p.evaluate(({list,stadiumSpot})=>{const C=JSON.parse(localStorage.getItem('cg-courses')||'{}');list.forEach((c,i)=>C['c'+i+c.name.length]=c);localStorage.setItem('cg-courses',JSON.stringify(C));if(stadiumSpot)localStorage.setItem('__spot','1')},{list,stadiumSpot});
// pipe A's code to B's camera until fn() is true
async function beam(A,B,until,max=45000){const t0=Date.now();let n=0;
  while(Date.now()-t0<max){const url=await A.p.evaluate(()=>document.querySelector('#swqr').toDataURL());await B.p.evaluate(u=>window.__feed(u),url);n++;await B.p.waitForTimeout(140);if(await until())return{ms:Date.now()-t0,n}}
  return null}

console.log('PHONE A has three courses of its own and a marked spot on Stadium; PHONE B has one of them already');
const A=await phone(),B=await phone();
const lake=mk('Lakeside Park',18,18),hill=mk('Hilltop 9',9,9),farm=mk('Farm Loop',12,0);
await seed(A.p,[lake,hill,farm]);await seed(B.p,[JSON.parse(JSON.stringify(hill))]);
await A.p.reload();await B.p.reload();await A.p.waitForTimeout(400);
// A marks the hole 2 tee on Stadium (built in, with nothing mapped there)
await A.ctx.grantPermissions(['geolocation']);await A.ctx.setGeolocation({latitude:39.196,longitude:-119.6842,accuracy:5});
await A.tap('#mnext');await A.tap('#mtee');await A.p.waitForTimeout(3500);
ok(await A.p.evaluate(()=>!!JSON.parse(localStorage.getItem('cg-courses')).stadium.gps[2]),'A marked a tee on Stadium hole 2');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#course option')].some(o=>o.value==='__swap')),'the course list offers Swap courses');
await A.p.selectOption('#course','__swap');await A.p.waitForTimeout(300);await A.p.click('#swapmode [data-sw="show"]');await A.p.waitForTimeout(900);
const mine=(await A.p.textContent('#swmine')).replace(/\s+/g,' ');console.log('   A offers:',mine.slice(0,300));
ok(/Lakeside Park/.test(mine)&&/Hilltop 9/.test(mine)&&/Farm Loop/.test(mine)&&/Stadium/.test(mine)&&!/Pony Express/.test(mine),'A offers its 3 courses and Stadium (it has a new spot), not the untouched Pony Express');
console.log('   A says:',await A.p.textContent('#swinfo'));
await A.p.screenshot({path:'shots/sw-a-show.png'});
const f1=await A.p.evaluate(()=>document.querySelector('#swqr').toDataURL());await A.p.waitForTimeout(500);
ok(f1!==await A.p.evaluate(()=>document.querySelector('#swqr').toDataURL()),'the code on A changes by itself (a loop)');

console.log('PHONE B scans');
await B.p.selectOption('#course','__swap');await B.p.waitForTimeout(600);
ok(await B.p.evaluate(()=>window.__cams===1&&!document.querySelector('#swscan').hidden),'B opens straight on Scan theirs with the camera on');
let listed=null;
const r=await beam(A,B,async()=>{const t=await B.p.textContent('#swsay');if(!listed&&await B.p.evaluate(()=>document.querySelectorAll('#swtheirs .swrow').length>=4)){listed=Date.now();await B.p.screenshot({path:'shots/sw-b-mid.png'})}return /Got their whole list/.test(t)});
ok(!!r,'B received everything'+(r?` in ${(r.ms/1000).toFixed(1)} s (${r.n} camera frames)`:''));
const theirs=(await B.p.textContent('#swtheirs')).replace(/\s+/g,' ');console.log('   B sees:',theirs);
ok(/Hilltop 9You already have this one/.test(theirs),'B: Hilltop 9 is marked as already on this phone');
ok(await B.p.evaluate(()=>document.querySelectorAll('#swtheirs .swrow.new').length)===2,'B: Lakeside Park and Farm Loop are marked NEW');
ok(/Stadium.*Theirs adds 1 tee and basket spot/.test(theirs),'B: Stadium offers the 1 spot B is missing');
ok(await B.p.textContent('#swtake')==='Add 2 courses and update 1 of mine','B: button says what will happen: "'+await B.p.textContent('#swtake')+'"');
ok(await B.p.evaluate(()=>!document.querySelector('#swv').srcObject),'B: camera turns off when the list is complete');
await B.p.screenshot({path:'shots/sw-b-list.png'});
// B does not want Farm Loop
await B.p.evaluate(()=>{const x=[...document.querySelectorAll('#swtheirs label.swrow')].find(l=>/Farm Loop/.test(l.textContent));x.querySelector('input').click()});
ok(await B.p.textContent('#swtake')==='Add 1 course and update 1 of mine','B: unticking Farm Loop changes the button');
await B.tap('#swtake');await B.p.waitForTimeout(300);
const CB=await B.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')));const names=Object.values(CB).map(c=>c.name);
ok(names.filter(n=>n==='Lakeside Park').length===1&&!names.includes('Farm Loop')&&names.filter(n=>n==='Hilltop 9').length===1,'B now has Lakeside Park once, no Farm Loop, and no twin of Hilltop 9: '+names.join(' | '));
const lk=Object.values(CB).find(c=>c.name==='Lakeside Park');
ok(lk.par.length===18&&Object.keys(lk.gps).length===18&&Math.abs(lk.gps[18].basket[0]-(39.5008+17*.001))<2e-5&&!Object.keys(lk.notes||{}).length,'Lakeside arrived whole (18 holes, 18 tees and baskets), without A\'s private notes');
ok(CB.stadium.gps[2]&&CB.stadium.gps[2].tee&&CB.stadium.gps[1].tee[0]===39.1955018,'B\'s Stadium gained the hole 2 tee and kept its own spots');
console.log('   B says:',await B.p.textContent('#swsay'));
ok(await B.p.evaluate(()=>[...document.querySelectorAll('#course option')].some(o=>/Lakeside Park/.test(o.textContent))&&document.querySelector('#course').value==='stadium'),'B: new course is in the course list, card stays on the course it was on');
await B.p.screenshot({path:'shots/sw-b-done.png'});

console.log('SECOND SCAN: nothing new');
await B.tap('#swagain');await B.p.waitForTimeout(500);
const r2=await beam(A,B,async()=>/Got their whole list/.test(await B.p.textContent('#swsay')));
const t2=(await B.p.textContent('#swtheirs')).replace(/\s+/g,' ');
ok(r2&&/Farm Loop/.test(t2)&&await B.p.evaluate(()=>document.querySelectorAll('#swtheirs label.swrow').length)===1,'second scan: only Farm Loop is still on offer'+(r2?` (${(r2.ms/1000).toFixed(1)} s)`:''));

console.log('THE OTHER WAY: B shows, A scans');
await B.p.click('#swapmode [data-sw="show"]');await B.p.waitForTimeout(900);
await A.p.click('#swapmode [data-sw="scan"]');await A.p.waitForTimeout(600);
const r3=await beam(B,A,async()=>/Got their whole list/.test(await A.p.textContent('#swsay')));
console.log('   A says:',await A.p.textContent('#swsay'));
ok(r3&&/already have everything/.test(await A.p.textContent('#swsay'))&&await A.p.evaluate(()=>document.querySelector('#swtake').hidden),'A already has everything B has: nothing to add');
await A.tap('#swapd button[value="close"]');await B.tap('#swapd button[value="close"]');await A.p.waitForTimeout(500);
const still=await A.p.evaluate(()=>document.querySelector('#swqr').toDataURL());await A.p.waitForTimeout(600);
ok(still===await A.p.evaluate(()=>document.querySelector('#swqr').toDataURL()),'closing the box stops the loop');

console.log('ODD CASES');
const C=await phone();
await C.p.selectOption('#course','__swap');await C.p.waitForTimeout(400);await C.p.click('#swapmode [data-sw="show"]');await C.p.waitForTimeout(500);
ok(/nothing of your own to show yet/.test(await C.p.textContent('#swinfo'))&&await C.p.evaluate(()=>document.querySelector('#swqrwrap').hidden),'a phone with only the untouched built-in courses says so and shows no code');
// hostile pieces straight into the scanner
await C.p.click('#swapmode [data-sw="scan"]');await C.p.waitForTimeout(500);
const evil=await C.p.evaluate(async()=>{const z=async o=>{const u8=new Uint8Array(await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());let s='';for(const c of u8)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
  const x='<img src=x onerror="window.__x=1">';return{m:await z({v:1,c:[[x,3,9,0,'zz',1],[x+'2',3,9,0,'zy',1]]}),c:await z({v:1,n:x,p:[3,3,3],f:[x,1,2],q:[x,null,4],o:{1:[{id:x,par:3,ft:x,basket:[39,-119]}]},g:{1:[[39,-119],x],2:x}}),junk:'AAAA'}});
const QR=async(P,text)=>{await P.p.evaluate(async t=>{const q=qrcode(0,'L');q.addData(t);q.make();const n=q.getModuleCount(),cv=document.createElement('canvas'),px=5;cv.width=cv.height=(n+8)*px;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.fillStyle='#000';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect((c+4)*px,(r+4)*px,px,px);await window.__feed(cv.toDataURL())},text);await P.p.waitForTimeout(450)};
await C.p.addScriptTag({url:URL.replace('index.html','lib/qrcode.js')});
await QR(C,'CG2:ab:m:1/1:'+evil.m);await QR(C,'CG2:ab:1:1/1:'+evil.junk);await QR(C,'CG2:ab:0:1/1:'+evil.c);await QR(C,'CG2:ab:1:1/1:'+evil.c);await C.p.waitForTimeout(500);
const tc=(await C.p.textContent('#swtheirs')).replace(/\s+/g,' ');console.log('   C sees:',tc.slice(0,300));
ok(await C.p.evaluate(()=>window.__x===undefined&&!document.querySelector('#swapd img')),'hostile course names and fields show as plain text, nothing runs');
await C.tap('#swtake');await C.p.waitForTimeout(300);await C.tap('#swapd button[value="close"]');await C.p.waitForTimeout(800);
const HC=await C.p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('cg-courses'))).filter(c=>/img/.test(c.name)));
ok(HC.length===2&&HC[0].ft[0]===0&&HC[0].par2[0]===3&&HC[0].pos[1][0].id==='A'&&!HC[0].gps[2]&&await C.p.evaluate(()=>window.__x===undefined),'hostile course is cleaned when added (and a same-named second one gets "(2)"): '+HC.map(c=>c.name.slice(-12)).join(' | '));
// a group-sync code shown to the swap scanner, and the other way round
await C.p.selectOption('#course','__swap');await C.p.waitForTimeout(500);await QR(C,'CG1:zz:1/2:AAAA');
ok(/group sync code/.test(await C.p.textContent('#swsay')),'a group sync code gets a helpful message: '+await C.p.textContent('#swsay'));
console.log(errs.length?('ERRORS:\n'+errs.join('\n')):'no page errors');
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
