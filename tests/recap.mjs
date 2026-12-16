// v30: the fuller round recap (numbers, throw map on an aerial photo, discs, long share picture) and aerial photos for any mapped course
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';import path from 'path';
// The second argument is optional: a local stand-in for the USGS photo service (used to make realistic screenshots).
// Without it, every photo square is answered with one real aerial picture that ships with the app.
const URL=process.argv[2],TS=process.argv[3]||'';
const ONE=['..','../site'].map(d=>path.join(import.meta.dirname,d,'aerial/17/21959/50000.jpg')).find(f=>fs.existsSync(f));
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// A made-up 18-hole course laid over real ground (so the stand-in photo service has real pictures for it), two rounds with every throw marked, four discs.
function seed({players=1,throws=true}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
  let sd=7;const rnd=()=>(sd=(sd*1103515245+12345)%2147483648)/2147483648;
  const FT=364000,K=Math.cos(39.2*Math.PI/180),mv=(p,dx,dy)=>[+(p[0]+dy/FT).toFixed(7),+(p[1]+dx/(FT*K)).toFixed(7)];
  const dist=(a,b)=>Math.round(Math.hypot((b[1]-a[1])*FT*K,(b[0]-a[0])*FT));
  const head=[0,10,-15,5,20,-10,80,95,100,175,185,170,190,180,200,265,275,260],gps={},par=[],ft=[];let at=[39.1942,-118.6884];
  head.forEach((deg,i)=>{const L=230+Math.round(rnd()*190)+(i===1||i===9?230:0),a=deg*Math.PI/180,tee=at,bk=mv(tee,Math.cos(a)*L,Math.sin(a)*L);gps[i+1]={tee,basket:bk};par.push(L>450?4:3);ft.push(L);at=mv(bk,Math.cos(a)*55+20,Math.sin(a)*55+18)});
  localStorage.setItem('cg-courses',JSON.stringify({jf:{name:'Juniper Flats (sample)',par,ft,gps,notes:{},pos:{},lastPos:{},teeElev:{}}}));
  localStorage.setItem('cg-discs',JSON.stringify([{id:'d1',name:'Destroyer',type:'driver',bag:true,speed:12,glide:5,turn:-1,fade:3,color:'#dc3c3d'},{id:'d2',name:'Leopard',type:'fairway',bag:true,speed:6,glide:5,turn:-2,fade:1,color:'#fa6e00'},
    {id:'d3',name:'Buzzz',type:'midrange',bag:true,speed:5,glide:4,turn:-1,fade:1,color:'#3FA7DD'},{id:'d4',name:'Aviar',type:'putter',bag:true,speed:2,glide:3,turn:0,fade:1,color:'#e8d44d'}]));
  const side=(from,bk,to)=>{const a=[(bk[1]-from[1])*FT*K,-(bk[0]-from[0])*FT],c=[(to[1]-from[1])*FT*K,-(to[0]-from[0])*FT],L=Math.hypot(a[0],a[1]);return L>1?Math.round((a[0]*c[1]-a[1]*c[0])/L):null};
  function play(name,rid,skill){const T=[],scores=[];let tid=0;
    for(let i=0;i<18;i++){const {tee,basket}=gps[i+1];let lie=tee,n=0,done=false;
      const add=o=>{n++;T.push({id:rid+name+(tid++),p:name,h:i,n,t:1765700000000+i*600000+n*60000,acc:12,...o})};
      while(!done&&n<7){const d=dist(lie,basket);
        if(d<=66){const made=d<=12||rnd()<(d<=33?.75*skill:.3*skill);add({kind:'putt',disc:'Aviar',from:lie,to:made?basket.slice(0,2):null,ft:made?d:0,before:d,left:made?0:null,circle:d<=33?'C1':'C2',made});
          if(made)done=true;else{const a=rnd()*6.28,r=6+rnd()*9;lie=mv(basket,Math.cos(a)*r,Math.sin(a)*r)}}
        else{const disc=d>300?'Destroyer':d>190?'Leopard':'Buzzz',reach=disc==='Destroyer'?(250+rnd()*120)*skill:disc==='Leopard'?(200+rnd()*70)*skill:(150+rnd()*60)*skill,go=Math.min(reach,d-4-rnd()*30),ux=(basket[1]-lie[1])*FT*K/d,uy=(basket[0]-lie[0])*FT/d,off=(rnd()-.42)*.16*go;
          const to=mv(lie,ux*go-uy*off,uy*go+ux*off);add({kind:n===0?'drive':'approach',disc,from:lie,to,ft:dist(lie,to),before:d,left:dist(to,basket),side:side(lie,basket,to)});lie=to}}
      scores.push(n)}
    return{T,scores}}
  const mk=(id,date,skill)=>{const names=players>1?['Dan','Amy']:['Dan'],ps=names.map((nm,k)=>({nm,...play(nm,id,skill*(k?0.86:1))}));
    return{id,course:'jf',courseName:'Juniper Flats (sample)',par,level:'int',date,notes:'',saved:Date.parse(date),t0:1765700000000,t1:1765700000000+115*60000,walk:9800,players:ps.map(p=>({name:p.nm,scores:p.scores})),...(throws?{throws:ps.flatMap(p=>p.T)}:{})}};
  localStorage.setItem('cr-rounds2',JSON.stringify([mk('old','2026-12-10',.9),mk('new','2026-12-14',1)]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'jf',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]}]}));
}
let served=0;
async function phone(opt={},{usgs='cors'}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',acceptDownloads:true});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const net={usgs,asked:[]};
  await ctx.route(/imagery\.nationalmap\.gov/,async r=>{const u=r.request().url();net.asked.push(u);
    if(net.usgs==='off')return r.abort();
    const body=TS?Buffer.from(await (await fetch(TS+'/exportImage'+u.slice(u.indexOf('?')))).arrayBuffer()):fs.readFileSync(ONE);served++;
    await r.fulfill({status:200,body,headers:{'content-type':'image/jpeg',...(net.usgs==='cors'?{'access-control-allow-origin':'*'}:{})}})});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource|CORS policy/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(opt)})}`);
  // "nocors": what the page sees when a server sends pictures but does not allow web pages to read them: a normal fetch fails, a blind one works, <image> still shows it
  if(usgs==='nocors')await p.addInitScript(()=>{const f=window.fetch.bind(window);window.fetch=(u,o={})=>/imagery\.nationalmap\.gov/.test(String(u))?(o.mode==='no-cors'?Promise.resolve(new Response(null,{status:200})):Promise.reject(new TypeError('Failed to fetch'))):f(u,o)});
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),wait=ms=>p.waitForTimeout(ms);
  const recap=async(id='new')=>{await p.evaluate(()=>{showTab('stats');document.querySelector('#allrounds').click()});await wait(150);await p.click(`#rndlist [data-rndrecap="${id}"]`);await wait(300)};
  const mapInfo=()=>p.evaluate(()=>{const s=document.querySelector('#rcmap svg');if(!s)return null;const im=[...s.querySelectorAll('image')].map(i=>i.getAttribute('href'));return{vb:s.getAttribute('viewBox').split(' ').map(Number),photo:+s.dataset.photo,blob:im.filter(h=>h.startsWith('blob:')).length,bundled:im.filter(h=>h.startsWith('aerial/')).length,direct:im.filter(h=>h.startsWith('https://imagery')).length,lines:s.querySelectorAll('line').length}});
  const picture=async name=>{const [dl]=await Promise.all([p.waitForEvent('download',{timeout:20000}),p.click('#rcshare')]);const path='shots/'+name;await dl.saveAs(path);
    const info=await p.evaluate(async b64=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
      const busy=(y0,y1)=>{const d=g.getImageData(0,y0,im.width,y1-y0).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>200&&d[i+1]>200&&d[i+2]>200)n++;return n};
      return{w:im.width,h:im.height,bottomWhite:busy(im.height-300,im.height),file:b64.length}},fs.readFileSync(path).toString('base64'));
    return{...info,name:dl.suggestedFilename()}};
  return{ctx,p,net,seen,text,wait,recap,mapInfo,picture};
}

console.log('THE RECAP FOR A ROUND WITH EVERY THROW MARKED');
const A=await phone();
await A.recap();
ok(await A.p.evaluate(()=>document.querySelector('#recap').open),'the recap opens from Saved rounds');
const heads=await A.p.evaluate(()=>[...document.querySelectorAll('#rcbody h3')].map(h=>h.textContent));
console.log('   sections:',heads.join(' | '));
for(const h of ['Scorecard','By the numbers','Every throw, on the map','Discs this round','How the round went','Round facts','Awards','Strokes gained this round'])ok(heads.includes(h),`has the section "${h}"`);
const nums=await A.p.evaluate(()=>[...document.querySelectorAll('#rcnums .aw')].map(a=>a.querySelector('small').textContent+'='+a.querySelector('b').textContent));
console.log('   numbers:',nums.join(' · '));
for(const l of ['Longest drive','Average drive','Circle 1 putting','Longest putt made','Drives on line','Circle 1 in regulation','Distance thrown'])ok(nums.some(n=>n.startsWith(l+'=')),`By the numbers shows "${l}"`);
ok(await A.p.evaluate(()=>{const m=[...document.querySelectorAll('#rcnums .rcmixl span')].map(s=>s.textContent);return m.length>=2&&m.some(t=>/par/.test(t))}),'and the score mix (how many birdies, pars, bogeys)');
await A.wait(1500);
let mi=await A.mapInfo();
console.log('   map:',JSON.stringify(mi),'photo squares asked for:',A.net.asked.length);
ok(mi&&mi.photo>=4&&mi.blob===mi.photo,'the throw map sits on aerial photo squares ('+(mi&&mi.photo)+' squares, saved pictures, not live links)');
ok(A.net.asked.length>0&&A.net.asked.every(u=>/exportImage\?bbox=-?[\d.]+,-?[\d.]+,-?[\d.]+,-?[\d.]+&bboxSR=3857&imageSR=3857&size=256,256&format=jpg&f=image$/.test(u)),'what was sent to USGS is only map square corners: no name, no scores, nothing else in the address');
ok(mi.lines>40,'every tee to basket line and every throw is drawn ('+mi.lines+' lines)');
ok(/Imagery: USGS/.test(await A.text('#rcmap')),'the photo carries its credit, "Imagery: USGS"');
const leg=await A.p.evaluate(()=>[...document.querySelectorAll('.rclegend span')].map(s=>s.textContent));
ok(['Destroyer','Leopard','Buzzz','Aviar'].every(d=>leg.includes(d)),'one colour per disc, with a legend: '+leg.join(', '));
const chips=await A.p.evaluate(()=>[...document.querySelectorAll('#rcholes button')].map(b=>b.textContent));
ok(chips[0]==='Whole round'&&chips.length===19,'under the map: "Whole round" and a button for each of the 18 holes');
await A.p.evaluate(()=>document.querySelector('#rcmap').scrollIntoView({block:'start'}));await A.wait(200);
await A.p.screenshot({path:'shots/v30-recap-map.png'});
const wide=mi.vb[2];
await A.p.click('#rcholes [data-rch="1"]');await A.wait(1500);
mi=await A.mapInfo();
ok(mi.vb[2]<wide*.6,'tapping hole 2 zooms the map to that hole');
ok(mi.photo>0&&mi.blob===mi.photo,'with a closer aerial photo under it');
const hole=await A.text('#rchole');console.log('   hole 2:',hole.replace(/\s+/g,' ').slice(0,230));
ok(/Hole 2 · par 4/.test(hole)&&/drive \d+′/.test(hole)&&/putt from \d+′/.test(hole)&&/in ✓/.test(hole),'and lists hole 2 throw by throw: disc, distance, what was left, each putt');
ok(/Destroyer/.test(hole),'each throw names the disc');
await A.p.screenshot({path:'shots/v30-recap-hole.png'});
await A.p.click('#rcholes [data-rch="all"]');await A.wait(400);
ok(Math.abs((await A.mapInfo()).vb[2]-wide)<1,'"Whole round" zooms back out');
const discs=await A.p.evaluate(()=>[...document.querySelectorAll('.rcdisc')].map(d=>d.textContent.replace(/\s+/g,' ')));
console.log('   discs:',discs.join(' || '));
ok(discs.length===4&&discs.every(d=>/throw|putts/.test(d)),'Discs this round: a row for each of the 4 discs thrown');
ok(discs.some(d=>/Destroyer.*12 \| 5 \| -1 \| 3.*avg \d+′.*longest \d+′/.test(d)),'a driver row shows flight numbers, throws, average and longest');
ok(discs.some(d=>/than usual/.test(d)),'and compares with that disc\'s usual distance from earlier rounds');
ok(discs.some(d=>/Aviar.*putts \d+ of \d+/.test(d)),'the putter row shows putts made');
ok(await A.p.evaluate(()=>{const s=document.querySelector('.rcflight svg');return !!s&&s.querySelectorAll('circle').length>10}),'a flight chart shows where each throw landed, left or right of the line');
await A.p.evaluate(()=>document.querySelector('.rcdisc').scrollIntoView({block:'start'}));await A.wait(200);
await A.p.screenshot({path:'shots/v30-recap-discs.png'});
const aw=await A.p.evaluate(()=>[...document.querySelectorAll('#rcbody .awards:not(.nums) .aw small')].map(s=>s.textContent));
console.log('   awards + facts:',aw.join(', '));
ok(aw.includes('Longest putt')&&aw.includes('Workhorse disc'),'new awards: Longest putt and Workhorse disc');
await A.p.evaluate(()=>document.querySelector('#recap').scrollTo(0,0));await A.wait(150);
await A.p.screenshot({path:'shots/v30-recap-top.png'});

console.log('THE SHARE PICTURE');
const pic=await A.picture('v30-share-full.png');
console.log('   picture:',JSON.stringify(pic));
ok(pic.name==='chain-gang-recap-2026-12-14.png','Share recap hands over chain-gang-recap-2026-12-14.png');
ok(pic.w===1080&&pic.h>2200,'it is 1080 wide and as tall as the round needs ('+pic.h+' px for a fully tracked round)');
ok(pic.bottomWhite>3000,'the bottom of the picture is not empty: it ends with the scan-to-try code');
ok(await A.text('#rcshare')==='Share recap'&&await A.p.evaluate(()=>!document.querySelector('#rcshare').disabled),'the button is ready again afterwards');

console.log('KEPT ON THE PHONE FOR NEXT TIME (no signal)');
const kept=await A.p.evaluate(async()=>(await (await caches.open('cg-aerial-tiles')).keys()).length);
ok(kept>=8,'the photo squares are saved on the phone ('+kept+' so far)');
A.net.usgs='off';const before=A.net.asked.length;
await A.p.reload();await A.wait(700);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await A.recap();await A.wait(1200);
mi=await A.mapInfo();
ok(mi.photo>=4&&mi.blob===mi.photo,'after reopening the app with the photo service unreachable, the recap map still has its photo');
const cardMap=await A.p.evaluate(async()=>{document.querySelector('#recap').close();document.querySelector('#rndd').close();showTab('card');await new Promise(r=>setTimeout(r,900));return{img:document.querySelectorAll('#map image').length,usgs:/Imagery: USGS/.test(document.querySelector('#map').textContent)}});
ok(cardMap.img>0&&cardMap.usgs,'so does the hole map on the card, for a course that is not built in ('+cardMap.img+' squares)');
await A.p.evaluate(()=>document.querySelector('#map').scrollIntoView({block:'center'}));await A.wait(500);
await A.p.screenshot({path:'shots/v30-card-map.png'});

console.log('THE OFF SWITCH');
await A.p.evaluate(()=>showTab('caddy'));await A.wait(200);
ok(await A.p.evaluate(()=>document.querySelector('#cdaer').checked),'the Caddy page has an "Aerial photos" switch, on by default');
await A.p.evaluate(()=>document.querySelector('#cdaer').click());await A.wait(400);
ok(await A.p.evaluate(async()=>!(await caches.keys()).includes('cg-aerial-tiles')),'switching it off removes the saved pictures from the phone');
A.net.usgs='cors';const n0=A.net.asked.length;
await A.recap();await A.wait(900);
mi=await A.mapInfo();
ok(mi.photo===0&&A.net.asked.length===n0,'with it off the recap map is drawn without a photo and nothing is requested from USGS');
ok(mi.lines>40,'the throws are still all there on a plain background');
await A.p.evaluate(()=>{document.querySelector('#recap').close();document.querySelector('#rndd').close();showTab('caddy');document.querySelector('#cdaer').click()});await A.wait(300);
await A.recap();await A.wait(1500);
ok((await A.mapInfo()).photo>=4,'switching it back on brings the photos back');

console.log('DELETE FROM THE RECAP');
await A.p.evaluate(()=>document.querySelector('[data-rcdel]').scrollIntoView({block:'center'}));await A.wait(150);
await A.p.click('[data-rcdel]');await A.wait(150);
ok(/Tap again/.test(await A.text('[data-rcdel]'))&&await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2')).length===2),'the recap ends with "Delete this round"; one tap only arms it');
await A.p.click('[data-rcdel]');await A.wait(300);
ok(await A.p.evaluate(()=>!document.querySelector('#recap').open&&JSON.parse(localStorage.getItem('cr-rounds2')).length===1),'the second tap deletes the round and closes the recap');
ok(await A.seen('#undo'),'with Undo on offer');
await A.p.click('#undob');await A.wait(250);
ok(await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2')).length===2),'Undo brings it back');

console.log('TWO PLAYERS');
const B=await phone({players:2});
await B.recap();await B.wait(1500);
const tb=await B.p.evaluate(()=>{const g=document.querySelector('#rcnums .rcnt');return g?{heads:[...g.querySelectorAll('.h')].map(h=>h.textContent),cells:g.querySelectorAll('.v').length,text:g.textContent}:null});
ok(tb&&String(tb.heads)==='Dan,Amy'&&/Longest drive/.test(tb.text)&&/Circle 1 putting/.test(tb.text),'with two players, By the numbers is a table with a column each');
const leg2=await B.p.evaluate(()=>[...document.querySelectorAll('.rclegend span')].map(s=>s.textContent));
ok(leg2.includes('Dan')&&leg2.includes('Amy'),'the map is coloured by player: '+leg2.join(', '));
ok(await B.p.evaluate(()=>[...document.querySelectorAll('.rcwho')].map(e=>e.textContent).join()==='Dan,Amy'),'discs are listed for each player');
ok((await B.p.evaluate(()=>[...document.querySelectorAll('#rcbody h3')].map(h=>h.textContent))).includes('The race'),'and the race chart is there');
await B.p.evaluate(()=>document.querySelector('#rcnums').scrollIntoView({block:'start'}));await B.wait(200);
await B.p.screenshot({path:'shots/v30-recap-two.png'});
const pic2=await B.picture('v30-share-two.png');console.log('   picture:',JSON.stringify(pic2));
ok(pic2.w===1080&&pic2.h>2200&&pic2.bottomWhite>3000,'the two-player share picture is complete too');

console.log('A SCORE-ONLY ROUND (no throws marked)');
const C=await phone({throws:false});
await C.recap();await C.wait(400);
const h3=await C.p.evaluate(()=>[...document.querySelectorAll('#rcbody h3')].map(h=>h.textContent));
ok(h3.includes('By the numbers')&&!h3.includes('Every throw, on the map')&&!h3.includes('Discs this round'),'no map or disc sections, but the scorecard and numbers are there');
ok(/mark throws next round/i.test(await C.text('#rcbody')),'with a tip on what marking throws unlocks');
ok(await C.p.evaluate(()=>!document.querySelector('#rcbody image')),'and no photo is drawn in it');
const pic3=await C.picture('v30-share-scores.png');console.log('   picture:',JSON.stringify(pic3));
ok(pic3.h<1900&&pic3.h>900&&pic3.bottomWhite>3000,'the share picture is shorter ('+pic3.h+' px) and still ends with content, not a blank half');

console.log('IF THE PHOTO SERVICE WILL NOT LET A WEB PAGE SAVE ITS PICTURES');
const E=await phone({}, {usgs:'nocors'});
await E.recap();await E.wait(2500);
mi=await E.mapInfo();console.log('   map:',JSON.stringify(mi));
ok(mi.photo>0&&mi.direct===mi.photo&&mi.blob===0,'the map still shows the photo, loaded straight from USGS');
ok(await E.p.evaluate(()=>[...document.querySelectorAll('#rcmap image')].every(i=>i.getBoundingClientRect().width>0)),'the pictures are really on screen');
const pic4=await E.picture('v30-share-nophoto.png');
ok(pic4.w===1080&&pic4.h>2200,'and the share picture is still made (with the throws on a plain background)');

console.log('BUILT-IN COURSE: nothing changes on the card map');
const G=await phone({throws:false});await G.wait(800);
const g0=G.net.asked.length;await G.p.selectOption('#course','stadium');await G.wait(900);
ok(await G.p.evaluate(()=>[...document.querySelectorAll('#map image')].every(i=>i.getAttribute('href').startsWith('aerial/'))&&document.querySelectorAll('#map image').length>0)&&G.net.asked.length===g0,'Stadium still draws from the photos that ship with the app and asks USGS for nothing');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
