// v32: the Course guide. The course from above on an aerial photo, the yardage book, the table of holes, photos kept for offline, the poster.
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
async function phone(opt={},{usgs='cors',saver=false}={}){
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
  // saver = a phone set to save data: the app then does not save a course's photos ahead of time, so the "Keep this course's photos" button has work to do
  if(saver)await p.addInitScript(()=>{Object.defineProperty(navigator,'connection',{value:{saveData:true},configurable:true})});
  if(usgs==='nocors')await p.addInitScript(()=>{const f=window.fetch.bind(window);window.fetch=(u,o={})=>/imagery\.nationalmap\.gov/.test(String(u))?(o.mode==='no-cors'?Promise.resolve(new Response(null,{status:200})):Promise.reject(new TypeError('Failed to fetch'))):f(u,o)});
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(200)};
  const guide=async()=>{await p.evaluate(()=>showTab('card'));await wait(100);if(!(await seen('#guideb')))await p.click('#setupsum');await tap('#guideb');await wait(400)};
  const svgInfo=sel=>p.evaluate(sel=>{const s=document.querySelector(sel+' svg');if(!s)return null;const im=[...s.querySelectorAll('image')].map(i=>i.getAttribute('href'));
    return{photo:+s.dataset.photo,drives:+(s.dataset.drives||0),blob:im.filter(h=>h.startsWith('blob:')).length,holes:s.querySelectorAll('[data-gdh]').length,lines:s.querySelectorAll('line').length,r:[...s.querySelectorAll('circle')].map(c=>c.getAttribute('r'))}},sel);
  const at=()=>text('#gdat');
  // wait until the photo squares for the map on screen have arrived
  const photos=async sel=>{for(let k=0;k<40;k++){const i=await svgInfo(sel);if(i&&i.photo>0&&i.blob===i.photo)return i;await wait(200)}return svgInfo(sel)};
  return{ctx,p,net,seen,text,wait,tap,guide,svgInfo,at,photos};
}

console.log('OPENING THE COURSE GUIDE');
const A=await phone({},{saver:true}); // a phone set to save data: photos are not saved ahead of time here (tests/photos covers that)
await A.p.evaluate(()=>{const C=JSON.parse(localStorage.getItem('cg-courses'));C.jf.notes={5:'Mando left of the twin pines. Lay up short of the ditch.'};localStorage.setItem('cg-courses',JSON.stringify(C))});
await A.p.reload();await A.wait(600);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
ok(await A.seen('#guideb')&&/Course guide/.test(await A.text('#guideb')),'the card has a "Course guide" button next to "Course"');
await A.guide();
ok(await A.p.evaluate(()=>document.querySelector('#guide').open),'tapping it opens the guide');
ok(await A.text('.gdname')==='Juniper Flats (sample)','the course name is the headline');
const sub=await A.text('#guidebody .rcsub');console.log('   sub:',sub);
ok(/18 holes · par \d+ · [\d,]+′ · every hole mapped/.test(sub),'under it: 18 holes, par, total length, "every hole mapped"');
const tiles=await A.p.evaluate(()=>[...document.querySelectorAll('#guidebody .awards .aw')].map(e=>e.textContent.replace(/\s+/g,' ').trim()));console.log('   facts:',tiles.join(' | '));
ok(tiles.some(t=>/^Holes18par/.test(t))&&tiles.some(t=>/^Length[\d,]+′[\d.]+ mi tee to basket/.test(t)),'fact tiles: holes and par, length in feet and miles');
ok(tiles.some(t=>/^Longest hole#\d+ · \d+′par 4/.test(t))&&tiles.some(t=>/^Shortest hole#\d+ · \d+′/.test(t)),'the longest hole (a par 4) and the shortest hole');
ok(tiles.some(t=>/^Your rounds here2best -?\d+ \(\d+\), Dec 14, 2026/.test(t))&&tiles.some(t=>/^Course recordDan -?\d+\d+ strokes · Dec 14, 2026/.test(t)),'your 2 rounds there with your best, and the course record on this phone, with the date');
ok(tiles.some(t=>/^Your toughest hole#\d+/.test(t)),'your toughest hole, from your own scores');
await A.p.screenshot({path:'shots/v32-guide-top.png'});

console.log('THE COURSE FROM ABOVE');
const mi=await A.photos('#gdmap');console.log('   map:',JSON.stringify({photo:mi.photo,blob:mi.blob,holes:mi.holes,lines:mi.lines}),'squares asked for:',A.net.asked.length);
ok(mi.photo>0&&mi.blob===mi.photo&&A.net.asked.length>0,'the whole course is drawn on an aerial photo, fetched once from the photo service');
ok(mi.holes===18,'all 18 holes have a numbered marker to tap');
ok(mi.lines>=18*2+17,'white lines run tee to basket, dotted lines show the walk to each next tee');
await A.p.evaluate(()=>document.querySelector('#gdmap').scrollIntoView({block:'center'}));await A.wait(200);
await A.p.screenshot({path:'shots/v32-guide-map.png'});
await A.p.evaluate(()=>document.querySelector('#gdmap [data-gdh="4"]').dispatchEvent(new MouseEvent('click',{bubbles:true})));await A.wait(400);
ok(await A.at()==='Hole 5 of 18'&&await A.p.evaluate(()=>document.querySelector('#gdchips [aria-pressed="true"]').textContent==='5'),'tapping hole 5 on the map opens page 5 of the yardage book');

console.log('THE YARDAGE BOOK');
ok(await A.p.evaluate(()=>document.querySelectorAll('#gdbook .gdpage').length===18),'the book has one page per hole');
ok(await A.p.evaluate(()=>{const B=document.querySelector('#gdbook'),P=B.querySelector('[data-gdp="4"]').getBoundingClientRect();return Math.abs(P.left)<2&&Math.abs(P.width-B.clientWidth)<2}),'page 5 fills the width of the screen');
const hi=await A.photos('#gdpm4');console.log('   hole 5:',JSON.stringify({photo:hi.photo,blob:hi.blob,drives:hi.drives}));
ok(hi.photo>0&&hi.blob===hi.photo,'the hole is drawn on its own close-up aerial photo');
ok(hi.r.includes('33')&&hi.r.includes('66'),'both putting circles (33 and 66 feet) are drawn around the basket');
ok(hi.drives===2,'two dots show where your two earlier drives on this hole landed');
const pg=await A.p.evaluate(()=>document.querySelector('[data-gdp="4"]').textContent.replace(/\s+/g,' '));console.log('   page 5:',pg.slice(0,330));
ok(/5 ?Par 3 · \d+′ ?tee to basket by GPS/.test(pg),'the page header: hole 5, par 3, the distance measured by GPS');
ok(/Mando left of the twin pines/.test(pg),'your own note for the hole is on the page');
ok(/Dan here: average \d\.\d \([E+\-\d.]+\) · best \d · 2 rounds/.test(pg),'your average and best score there');
ok(/Your drives here average \d+′ with the (Destroyer|Leopard|Buzzz)/.test(pg),'how far your drives go there, and with which disc');
ok(/Closest match in your bag: (Destroyer|Leopard|Buzzz|Aviar), which averages \d+′/.test(pg),'a disc from your bag that fits the distance');
ok(await A.p.evaluate(()=>{const s=document.querySelector('#gdpm4 svg'),v=s.getAttribute('viewBox').split(' ').map(Number);return v[3]>v[2]&&/rotate\(/.test(s.innerHTML)}),'the hole is turned so the tee is at the bottom and the basket at the top (a tall picture)');
await A.p.evaluate(()=>document.querySelector('#gdbookh').scrollIntoView({block:'start'}));await A.wait(250);
await A.p.screenshot({path:'shots/v32-guide-hole.png'});
await A.tap('#gdnext');await A.wait(500);
ok(await A.at()==='Hole 6 of 18','Next turns to hole 6');
await A.tap('#gdprev');await A.tap('#gdprev');await A.wait(500);
ok(await A.at()==='Hole 4 of 18','Previous goes back');
await A.p.evaluate(()=>{const B=document.querySelector('#gdbook');B.scrollTo({left:B.clientWidth*7})});await A.wait(500);
ok(await A.at()==='Hole 8 of 18'&&await A.p.evaluate(()=>document.querySelector('#gdchips [aria-pressed="true"]').textContent==='8'),'swiping the book sideways turns the page: the label and the hole buttons follow');
ok((await A.photos('#gdpm7')).photo>0,'the page you swiped to draws its hole too');
await A.p.focus('#gdbook');await A.p.keyboard.press('ArrowRight');await A.wait(500);
ok(await A.at()==='Hole 9 of 18','the arrow keys turn pages on a computer');
await A.tap('#gdchips [data-gdh="0"]');
ok(await A.at()==='Hole 1 of 18'&&await A.p.evaluate(()=>document.querySelector('#gdprev').disabled),'the hole buttons jump straight to a page, and Previous is off on hole 1');
ok(await A.p.evaluate(()=>document.documentElement.scrollWidth<=390&&document.querySelector('#guide').scrollWidth<=390),'nothing runs off the side of the screen');

console.log('EVERY HOLE AT A GLANCE');
ok(await A.p.evaluate(()=>document.querySelectorAll('.gdtab button.gdrow').length===18&&/Total/.test(document.querySelector('.gdtab .gdrow.hd:last-child').textContent)),'a table lists all 18 holes with a total row');
ok(await A.p.evaluate(()=>{const r=document.querySelector('.gdtab button.gdrow');return /^1\s*[345]\s*\d+/.test(r.textContent.replace(/\s+/g,' '))&&r.getBoundingClientRect().height>=44}),'each row shows hole, par, feet and your average, and is tall enough to tap');
await A.p.evaluate(()=>document.querySelector('.gdtab').scrollIntoView({block:'start'}));await A.wait(200);
await A.p.screenshot({path:'shots/v32-guide-table.png'});
await A.tap('.gdtab button.gdrow[data-gdh="11"]');await A.wait(300);
ok(await A.at()==='Hole 12 of 18','tapping a row opens that hole\'s page');

console.log('KEEP THE PHOTOS FOR A ROUND WITH NO SIGNAL');
const sv=await A.text('#gdsave');console.log('   button:',sv);
ok(/Keep this course's photos on the phone .* \((\d+) to download/.test(sv),'a button offers to keep the whole course\'s photos, and says how many are still to download');
const before=A.net.asked.length;await A.tap('#gdsave');
await A.p.waitForFunction(()=>/^✓|could not/.test(document.querySelector('#gdsave').textContent),null,{timeout:120000});
console.log('   after:',await A.text('#gdsave'),'· asked for',A.net.asked.length-before,'more');
ok(/✓ The aerial photos for all 18 mapped holes are saved on this phone/.test(await A.text('#gdsave'))&&A.net.asked.length>before,'one tap downloads the rest and confirms: all 18 holes saved');
A.net.usgs='off';const asked=A.net.asked.length;
await A.p.reload();await A.wait(700);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await A.guide();
const off=await A.photos('#gdmap');await A.tap('#gdchips [data-gdh="16"]');const off2=await A.photos('#gdpm16');
ok(off.photo>0&&off.blob===off.photo&&off2.photo>0,'with the photo service unreachable, the overview and a hole never opened before still show their photos');
ok(/✓ The aerial photos/.test(await A.text('#gdsave')),'the button still says the photos are saved');
A.net.usgs='cors';

console.log('PLAY FROM THE GUIDE, AND THE GUIDE FROM PLAY');
ok(await A.text('#gdplay')==='▶ Play hole 17','the main button offers to play the hole on the open page');
await A.tap('#gdplay');await A.wait(600);
ok(!(await A.p.evaluate(()=>document.querySelector('#guide').open))&&await A.p.evaluate(()=>document.querySelector('#play').open)&&await A.text('#phole')==='17','it closes the guide and opens Play on hole 17');
await A.tap('#pmore');await A.tap('#pmguide');await A.wait(400);
ok(await A.p.evaluate(()=>document.querySelector('#guide').open)&&await A.at()==='Hole 17 of 18','☰ More on the Play screen opens the guide at the hole you are playing');
ok(await A.p.evaluate(()=>document.querySelector('#gdbookh').getBoundingClientRect().top<200),'it lands on the yardage book page, not the top of the guide');
await A.tap('#gdclose');
ok(await A.p.evaluate(()=>document.querySelector('#play').open&&!document.querySelector('#guide').open),'closing the guide returns to the Play screen');
await A.p.evaluate(()=>document.querySelector('#play').close());

console.log('THE COURSE POSTER');
await A.guide();await A.photos('#gdmap');
const [dl]=await Promise.all([A.p.waitForEvent('download',{timeout:40000}),A.p.click('#gdposter')]);await dl.saveAs('shots/v32-course-poster.png');
const link=await A.p.evaluate(async()=>{const s=await new Promise(ok=>{const t=setInterval(()=>{if(!document.querySelector('#gdposter').disabled){clearInterval(t);ok(1)}},100)});return 1});
const pi=await A.p.evaluate(async b64=>{if(!window.jsQR)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/jsQR.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
  const d=g.getImageData(0,im.height-560,560,560),r=jsQR(d.data,560,560);
  // is the map area a photo (many different colours) and not a flat fill?
  const m=g.getImageData(200,500,600,400).data,cols=new Set();for(let i=0;i<m.length;i+=40)cols.add((m[i]>>3)+','+(m[i+1]>>3)+','+(m[i+2]>>3));
  return{w:im.width,h:im.height,qr:r&&r.data,cols:cols.size}},fs.readFileSync('shots/v32-course-poster.png').toString('base64'));
console.log('   poster:',JSON.stringify({w:pi.w,h:pi.h,cols:pi.cols,qr:(pi.qr||'').slice(0,60)+'…',file:dl.suggestedFilename()}));
ok(dl.suggestedFilename()==='juniper-flats-sample-course-guide.png','"Course poster" saves a picture named after the course');
ok(pi.w===1700&&pi.h>1900&&pi.h<2400,'the poster is 1700 px wide and about a letter page tall (prints at 200 dots per inch)');
ok(pi.cols>40,'the map on the poster is the aerial photo');
ok(!!pi.qr&&pi.qr.startsWith('https://chaingang.danalytics.tech/#course='),'the code on the poster scans, and holds the whole course as a Chain Gang link');
// a friend's phone that has never seen this course opens the link from the code
{const ctx=await b.newContext({viewport:{width:390,height:800},serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const q=await ctx.newPage();q.on('pageerror',e=>errs.push('FRIEND '+e.message));await q.addInitScript(()=>{localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x')});
  await q.goto(URL+'#'+pi.qr.split('#')[1]);await q.waitForTimeout(1200);
  const got=await q.evaluate(()=>{const C=Object.values(JSON.parse(localStorage.getItem('cg-courses')||'{}')).find(c=>/Juniper Flats/.test(c.name));return C?{n:C.par.length,spots:Object.values(C.gps||{}).filter(g=>g.tee&&g.basket).length,msg:document.querySelector('#msg').textContent}:null});
  console.log('   friend\'s phone:',JSON.stringify(got));
  ok(!!got&&got.n===18&&got.spots===18&&/Added Juniper Flats/.test(got.msg),'scanning it on a friend\'s phone adds the course with all 18 pars and all 18 tee and basket spots');await ctx.close()}

console.log('A COURSE WITH NOTHING MAPPED YET');
const C=await phone();await C.p.selectOption('#course','pony');await C.wait(300);await C.guide();
ok(/Carson Ridge: Pony Express/.test(await C.text('.gdname'))&&/0 of 9 holes mapped/.test(await C.text('#guidebody .rcsub')),'Pony Express (no tee or basket spots) opens too: "0 of 9 holes mapped"');
ok(/No tee or basket spots yet/.test(await C.text('#guidebody'))&&!(await C.seen('#gdmap')),'in place of the map it explains how to get one: mark tees and baskets while you play');
ok(/Not on the map yet/.test(await C.text('[data-gdp="0"]'))&&/Par 3 · 150′/.test((await C.text('[data-gdp="0"]')).replace(/\s+/g,' ')),'each page still shows par and the posted distance');
ok(await C.p.evaluate(()=>document.querySelectorAll('.gdtab button.gdrow').length===9),'the table lists the 9 holes');
const [dl2]=await Promise.all([C.p.waitForEvent('download',{timeout:40000}),C.p.click('#gdposter')]);await dl2.saveAs('shots/v32-course-poster-nomap.png');
ok(dl2.suggestedFilename()==='carson-ridge-pony-express-course-guide.png','the poster still works without a map (header, holes and code)');

console.log('AERIAL PHOTOS SWITCHED OFF');
const D=await phone();await D.p.evaluate(()=>{localStorage.setItem('cg-aerial','false')});await D.p.reload();await D.wait(600);await D.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
const askedD=D.net.asked.length;await D.guide();await D.wait(800);
const dm=await D.svgInfo('#gdmap');
ok(dm.photo===0&&dm.holes===18&&D.net.asked.length===askedD,'with the switch off the map is drawn without photos and nothing is asked of the photo service');
ok(/switched off/.test(await D.text('#gdsave')),'the save button explains that aerial photos are switched off');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
