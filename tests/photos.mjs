// v33: aerial photos when the photo service is slow, the way the real one is (a second or two per square).
// The course poster and the recap share picture must wait for their photo, and a mapped course's photos are saved ahead of time.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';import path from 'path';
const URL=process.argv[2];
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
// delay = how long the stand-in photo service takes for each square, in ms. usgs: 'on' | 'off' (no answer at all).
async function phone({delay=0,usgs='on',saver=false,course='jf',flaky=0}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',acceptDownloads:true});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const net={usgs,delay,asked:0,busy:0,most:0};
  await ctx.route(/imagery\.nationalmap\.gov/,async r=>{net.asked++;
    if(net.usgs==='off')return r.abort();
    net.busy++;net.most=Math.max(net.most,net.busy);if(net.delay)await new Promise(ok=>setTimeout(ok,net.delay));net.busy--;
    await r.fulfill({status:200,body:fs.readFileSync(ONE),headers:{'content-type':'image/jpeg','access-control-allow-origin':'*'}}).catch(()=>{})});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource|CORS policy/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})({});if(${JSON.stringify(course)}!=='jf'){const d=JSON.parse(localStorage.getItem('cr-draft2'));d.course=${JSON.stringify(course)};localStorage.setItem('cr-draft2',JSON.stringify(d))}}`);
  // flaky = the first N squares cannot be read by the page (what a web page sees when the photo service answers with an error page): a normal fetch fails, a blind one works
  if(flaky)await p.addInitScript(n=>{const f=window.fetch.bind(window);let left=n;window.fetch=(u,o={})=>{if(!/imagery\.nationalmap\.gov/.test(String(u)))return f(u,o);if(o.mode==='no-cors')return Promise.resolve(new Response(null,{status:200}));if(left>0){left--;return Promise.reject(new TypeError('Failed to fetch'))}return f(u,o)}},flaky);
  if(saver)await p.addInitScript(()=>{Object.defineProperty(navigator,'connection',{value:{saveData:true},configurable:true})});
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(500);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(200)};
  const guide=async()=>{await p.evaluate(()=>showTab('card'));await wait(100);if(!(await seen('#guideb')))await p.click('#setupsum');await tap('#guideb');await wait(300)};
  // tap a button that makes a picture; note what the button says while it works; return the file, the time it took and those texts
  const make=async(sel,file,ms=120000)=>{const said=new Set(),t0=Date.now();let stop=false;
    const watch=(async()=>{while(!stop){try{said.add(await text(sel))}catch{}await wait(120)}})();
    const [dl]=await Promise.all([p.waitForEvent('download',{timeout:ms}),p.click(sel)]);const took=Date.now()-t0;await dl.saveAs('shots/'+file);stop=true;await watch;
    return{took,said:[...said],name:dl.suggestedFilename(),file:'shots/'+file}};
  // how much of a box in a saved picture is the flat navy fill a map gets when it has no photo (0 = all photo, 1 = no photo)
  const flat=(file,box)=>p.evaluate(async({b64,box})=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
    const [x,y,w,h]=box||[0,0,im.width,im.height],d=g.getImageData(x,y,w,h).data;let n=0,f=0;for(let i=0;i<d.length;i+=4*7){n++;if(Math.abs(d[i]-13)<3&&Math.abs(d[i+1]-68)<3&&Math.abs(d[i+2]-112)<3)f++}
    return{flat:+(f/n).toFixed(4),w:im.width,h:im.height}},{b64:fs.readFileSync(file).toString('base64'),box});
  return{ctx,p,net,seen,text,wait,tap,guide,make,flat};
}
const MAP=[70,352,1560,980]; // where the map sits on the course poster

console.log('A SLOW PHOTO SERVICE (1.2 seconds a square): THE POSTER, MADE STRAIGHT AWAY');
const A=await phone({delay:1200});
await A.guide();
const pa=await A.make('#gdposter','v33-poster-slow.png'),fa=await A.flat(pa.file,MAP);
console.log('   poster:',JSON.stringify({seconds:+(pa.took/1000).toFixed(1),flat:fa.flat,said:pa.said,asked:A.net.asked,atOnce:A.net.most}));
ok(fa.flat<.02,'the map on the poster is the aerial photo, corner to corner (it used to come out as a plain blue box)');
ok(pa.said.some(t=>/^Photo \d+ of \d+…$/.test(t)),'while it waits, the button counts the photo squares that have arrived ("Photo 12 of 40…")');
ok(await A.text('#gdposter')==='🖼 Poster'&&await A.p.evaluate(()=>!document.querySelector('#gdposter').disabled),'the button is ready again afterwards');
ok(/^✓ The poster is made, with the aerial photo/.test(await A.text('#gdpnote')),'the note under the guide says the poster has its photo');
ok(A.net.most<=4,'never more than 4 downloads at once (easy on the photo service and on the phone)');
const pa2=await A.make('#gdposter','v33-poster-again.png'),fa2=await A.flat(pa2.file,MAP);
console.log('   again:',JSON.stringify({seconds:+(pa2.took/1000).toFixed(1),flat:fa2.flat}));
ok(pa2.took<5000&&fa2.flat<.02,'a second poster is made at once: the photo is already on the phone');
await A.ctx.close();

console.log('PHOTOS SAVED AHEAD OF TIME');
const B=await phone({delay:150});
await B.wait(3000);const early=B.net.asked;
let last=-1;for(let k=0;k<120;k++){await B.wait(500);if(B.net.asked===last&&B.net.busy===0&&k>12)break;last=B.net.asked}
console.log('   asked for',B.net.asked,'squares without a tap (',early,'after 3 seconds, those are the card map)');
ok(B.net.asked>early+30,'a few seconds after a mapped course is on the card, the app starts saving its photos by itself');
ok(B.net.most<=4,'the background saving also stays at 4 downloads or fewer at once');
B.net.usgs='off';const before=B.net.asked;
await B.guide();await B.wait(900);
ok(/^✓ The aerial photos for all 18 mapped holes are saved on this phone/.test(await B.text('#gdsave')),'the guide then says every photo of the course is already saved, with nothing tapped');
const pb=await B.make('#gdposter','v33-poster-offline.png'),fb=await B.flat(pb.file,MAP);
console.log('   offline poster:',JSON.stringify({seconds:+(pb.took/1000).toFixed(1),flat:fb.flat,asked:B.net.asked-before}));
ok(fb.flat<.02&&pb.took<6000,'with the photo service gone (no signal) the poster still comes out at once, with its photo');
ok(B.net.asked===before,'and nothing more is asked of the photo service');
await B.ctx.close();

console.log('THE SCREEN GOES FIRST');
const C=await phone({delay:700});
await C.wait(5200); // the background saving is under way: more than 100 squares, two at a time
const c0=C.net.asked;await C.guide();
const pc=await C.make('#gdposter','v33-poster-busy.png'),fc=await C.flat(pc.file,MAP);
console.log('   poster while saving:',JSON.stringify({seconds:+(pc.took/1000).toFixed(1),flat:fc.flat,askedBefore:c0}));
ok(c0>0&&fc.flat<.02&&pc.took<40000,'a poster asked for in the middle of the background saving jumps the line and still gets its whole photo');
await C.ctx.close();

console.log('THE RECAP SHARE PICTURE, SLOW PHOTO SERVICE');
const R=await phone({delay:900});
await R.p.evaluate(()=>{showTab('stats');document.querySelector('#allrounds').click()});await R.wait(200);await R.p.click('#rndlist [data-rndrecap="new"]');await R.wait(300);
const pr=await R.make('#rcshare','v33-recap-slow.png'),fr=await R.flat(pr.file);
console.log('   recap picture:',JSON.stringify({seconds:+(pr.took/1000).toFixed(1),flat:fr.flat,h:fr.h,said:pr.said}));
ok(fr.flat<.05,'the throw map in the share picture is on the aerial photo too');
ok(pr.said.some(t=>/^Getting the photo… \d+ of \d+$/.test(t)),'its button counts the squares while it waits');
ok(await R.text('#rcshare')==='Share recap','and reads "Share recap" again afterwards');
await R.ctx.close();

console.log('A HICCUP: THE FIRST TWO SQUARES COME BACK AS AN ERROR');
const H=await phone({delay:250,flaky:2});
await H.guide();
const ph=await H.make('#gdposter','v33-poster-hiccup.png'),fh=await H.flat(ph.file,MAP);
console.log('   poster:',JSON.stringify({seconds:+(ph.took/1000).toFixed(1),flat:fh.flat}));
ok(fh.flat<.02,'the poster still gets its whole photo (one bad answer used to leave every later square out of the poster)');
await H.p.evaluate(()=>document.querySelector('#guide').close());await H.wait(9000);await H.guide();await H.wait(1200);
console.log('   guide:',await H.text('#gdsave'));
ok(/^✓ The aerial photos for all 18 mapped holes are saved/.test(await H.text('#gdsave')),'and the course photos are still saved on the phone afterwards');
await H.ctx.close();

console.log('NO PHOTO SERVICE AT ALL');
const D=await phone({usgs:'off'});
await D.guide();
const pd=await D.make('#gdposter','v33-poster-nophoto.png'),fd=await D.flat(pd.file,MAP);
console.log('   poster:',JSON.stringify({seconds:+(pd.took/1000).toFixed(1),flat:fd.flat,note:(await D.text('#gdpnote')).slice(0,90)}));
ok(pd.took<12000,'with no signal the poster does not hang: it is made within a few seconds');
ok(fd.flat>.6,'its map is then the plain drawing');
ok(/did not arrive/.test(await D.text('#gdpnote'))&&/Tap 🖼 Poster again/.test(await D.text('#gdpnote')),'and the guide says the photo did not arrive and to tap Poster again later');
await D.p.evaluate(()=>{document.querySelector('#guide').close();showTab('stats');document.querySelector('#allrounds').click()});await D.wait(200);await D.p.click('#rndlist [data-rndrecap="new"]');await D.wait(300);
const pd2=await D.make('#rcshare','v33-recap-nophoto.png'),fd2=await D.flat(pd2.file);
console.log('   recap picture:',JSON.stringify({seconds:+(pd2.took/1000).toFixed(1),flat:fd2.flat}));
ok(pd2.took<12000&&fd2.flat>.1,'the recap share picture is made just as quickly, with the plain drawing');
await D.ctx.close();

console.log('WHEN NOT TO SAVE AHEAD');
const E=await phone({delay:50,saver:true});await E.wait(7000);const e1=E.net.asked;await E.wait(2500);
console.log('   data saver: asked for',E.net.asked,'squares (the card map only)');
ok(E.net.asked===e1&&E.net.asked<B.net.asked/2,'a phone set to save data only gets the squares for the map on screen');
await E.ctx.close();
const F=await phone({delay:50,course:'stadium'});await F.wait(7000);
console.log('   built-in course: asked for',F.net.asked,'squares');
ok(F.net.asked===0,'a built-in course asks the photo service for nothing until its guide is opened (its card map ships with the app)');
await F.ctx.close();

await b.close();
if(errs.length){console.log('PAGE ERRORS');for(const e of [...new Set(errs)])console.log('  ',e);fails++}
console.log(fails?`\n${fails} FAILED`:'\nALL PASSED');process.exit(fails?1:0);
