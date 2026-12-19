// v34: the course library kept as plain files on the site. Browse, search, near me, add, update, no signal,
// and "Share with everyone", which sends a mapped course by form to the person who looks after the library.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import zlib from 'zlib';
const URL=process.argv[2],BASE=URL.replace(/index\.html$/,'');
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];
// What the site would hold: a list, and one file per course. The test answers those addresses itself, so it does not depend on which courses are really in the library.
const nine=(lat,lon)=>Object.fromEntries(Array.from({length:9},(_,i)=>[i+1,{tee:[+(lat+i*.001).toFixed(5),lon],basket:[+(lat+.0007+i*.001).toFixed(5),+(lon-.0008).toFixed(5)]}]));
const mills={name:'Mills Park',par:[3,4,3,3,3,3,3,3,3],ft:[250,560,170,300,270,290,410,270,290],gps:nine(39.2,-119.7),notes:{1:'Big juniper left, lay up',4:'Mando right of the pole'},pos:{},lastPos:{},teeElev:{1:4927}};
const LIB={list:{updated:'2026-12-16',courses:[
  {id:3,name:'Maple Hollow',place:'Portland, OR',holes:9,par:27,lat:45.5,lon:-122.6,credit:'Rose City Chains',v:1,updated:'2026-12-10'},
  {id:7,name:'Mills Park',place:'Carson City, NV',holes:9,par:28,lat:39.2044,lon:-119.7004,credit:'Sam, Reno',v:1,updated:'2026-12-12'},
  {id:9,name:'Zephyr Park',place:'Austin, TX',holes:18,par:54,lat:30.27,lon:-97.74,v:1,updated:'2026-12-14'}]},
  files:{7:{id:7,v:1,name:'Mills Park',credit:'Sam, Reno',course:mills},3:{id:3,v:1,name:'Maple Hollow',course:{name:'Maple Hollow',par:Array(9).fill(3),ft:Array(9).fill(240),gps:nine(45.5,-122.6),notes:{},pos:{},lastPos:{},teeElev:{}}}}};
const unpack=s=>JSON.parse(zlib.inflateRawSync(Buffer.from(s.replace(/-/g,'+').replace(/_/g,'/'),'base64')).toString('utf8'));
async function phone({geo=[39.19,-119.71],seed=null}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',geolocation:{latitude:geo[0],longitude:geo[1],accuracy:5},permissions:['geolocation']});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const net={online:true,asked:[],posts:[],accept:true};
  await ctx.route('**/data/library**',r=>{const u=new globalThis.URL(r.request().url());net.asked.push(u.pathname.split('/data/')[1]);if(!net.online)return r.abort();
    const m=/library\/(\d+)\.json$/.exec(u.pathname),body=m?LIB.files[m[1]]:LIB.list;return body?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)}):r.fulfill({status:404,body:'not found'})});
  // the form: on Netlify a POST to "/" with form-name=course-share is stored and emailed
  await ctx.route(u=>u.href===BASE||u.href===URL,r=>{if(r.request().method()!=='POST')return r.continue();if(!net.online)return r.abort();
    net.posts.push({type:r.request().headers()['content-type'],fields:Object.fromEntries(new URLSearchParams(r.request().postData()||''))});return r.fulfill({status:net.accept?200:404,body:net.accept?'ok':'Page not found'})});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(s=>{if(localStorage.getItem('cg-seen-info'))return;localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
    if(s){localStorage.setItem('cg-courses',JSON.stringify({mine:s}));localStorage.setItem('cr-draft2',JSON.stringify({course:'mine',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]}]}))}},seed);
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(500);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const wait=ms=>p.waitForTimeout(ms),text=s=>p.evaluate(s=>document.querySelector(s).textContent,s),seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s);
  const card=async()=>{await p.evaluate(()=>showTab('card'));await wait(100);if(!(await seen('#course')))await p.click('#setupsum');await wait(100)};
  const openLib=async()=>{await card();await p.selectOption('#course','__lib');await wait(500)};
  const rows=()=>p.evaluate(()=>[...document.querySelectorAll('#liblist .librow')].map(r=>({name:r.querySelector('b').textContent,sub:r.querySelector('small').textContent,btn:r.querySelector('button').textContent,off:r.querySelector('button').disabled})));
  const courses=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-courses')||'{}'));
  return{ctx,p,net,wait,text,seen,card,openLib,rows,courses};
}

console.log('FIND A COURSE');
const A=await phone();
await A.card();
ok(await A.p.evaluate(()=>[...document.querySelector('#course').options].some(o=>o.value==='__lib'&&/Find a course/.test(o.textContent))),'the course list on the card ends with "🌍 Find a course…"');
const cur=await A.p.evaluate(()=>document.querySelector('#course').value);
await A.openLib();
ok(await A.p.evaluate(()=>document.querySelector('#libd').open)&&await A.p.evaluate(()=>document.querySelector('#course').value)===cur,'picking it opens the Course library and leaves the card on its course');
let R=await A.rows();console.log('   list:',JSON.stringify(R.map(r=>r.name+' | '+r.sub+' | '+r.btn)));
ok(R.length===3&&R[0].name==='Maple Hollow'&&R[2].name==='Zephyr Park','the three courses of the library are listed by name');
ok(/Carson City, NV · 9 holes · par 28/.test(R[1].sub)&&/mapped by Sam, Reno/.test(R[1].sub)&&R[1].btn==='⬇ Add','each one shows its town, holes, par and who mapped it, with an Add button');
ok(A.net.asked.join()==='library.json','only the list was downloaded, no course yet');
await A.p.fill('#libq','port');await A.wait(150);R=await A.rows();
ok(R.length===1&&R[0].name==='Maple Hollow','the search box also finds a course by its town ("port" finds the one in Portland)');
await A.p.fill('#libq','zeph');await A.wait(150);ok((await A.rows()).length===1,'and by its name');
await A.p.fill('#libq','qqq');await A.wait(150);ok(/No course matches/.test(await A.text('#liblist')),'a search with no match says so');
await A.p.fill('#libq','');await A.wait(100);
await A.p.click('#libnear');await A.p.waitForFunction(()=>/Closest courses first|Couldn/.test(document.querySelector('#libmsg').textContent),null,{timeout:15000});
R=await A.rows();console.log('   near me:',JSON.stringify(R.map(r=>r.name+' | '+r.sub)));
ok(R[0].name==='Mills Park'&&/\d mi away/.test(R[0].sub)&&R[2].name==='Maple Hollow'||R[0].name==='Mills Park'&&/mi away/.test(R[0].sub),'"📍 Near me" puts the closest course first and shows the miles');
ok(/Your location stays on this phone/.test(await A.text('#libmsg')),'and says the location stays on the phone');
await A.p.screenshot({path:'shots/v34-library.png'});

console.log('ADD A COURSE');
await A.p.click('#liblist [data-lib="7"]');await A.p.waitForFunction(()=>/Added|⚠/.test(document.querySelector('#libmsg').textContent));
console.log('   msg:',await A.text('#libmsg'));
let C=await A.courses(),mk=Object.keys(C).find(k=>C[k].name==='Mills Park'),M=C[mk];
ok(/Added Mills Park/.test(await A.text('#libmsg'))&&!!M,'one tap adds Mills Park to this phone');
ok(M&&M.par.join('')==='343333333'&&Object.values(M.gps).filter(g=>g.tee&&g.basket).length===9&&M.notes[1]==='Big juniper left, lay up','with its pars, all 9 tee and basket spots and the mapper\'s hole notes');
ok(M&&M.lib&&M.lib.id===7&&M.lib.v===1,'the phone remembers which library course and version it is');
R=await A.rows();ok(R.find(r=>r.name==='Mills Park').btn==='✓ On this phone'&&R.find(r=>r.name==='Mills Park').off,'its button now reads "✓ On this phone"');
await A.p.click('#libd button[value="close"]');await A.wait(200);
ok(await A.p.evaluate(()=>{const s=document.querySelector('#course');return /Mills Park/.test(s.options[s.selectedIndex].textContent)}),'and the card is on Mills Park, ready to play');
await A.openLib();await A.p.click('#liblist [data-lib="9"]');await A.p.waitForFunction(()=>/⚠/.test(document.querySelector('#libmsg').textContent));
ok(/no longer in the library/.test(await A.text('#libmsg')),'a course whose file is gone says so instead of failing silently');
await A.p.click('#libd button[value="close"]');

console.log('AN UPDATE TO A COURSE');
// the player adds a note of their own; the library then gets version 2 with a changed par and a new note
await A.p.evaluate(k=>{const C=JSON.parse(localStorage.getItem('cg-courses'));C[k].notes[2]='My own note';localStorage.setItem('cg-courses',JSON.stringify(C))},mk);await A.p.reload();await A.wait(500);
LIB.list.courses.find(c=>c.id===7).v=2;LIB.list.courses.find(c=>c.id===7).par=29;LIB.files[7]={...LIB.files[7],v:2,course:{...mills,par:[4,4,3,3,3,3,3,3,3],notes:{...mills.notes,6:'New basket position'}}};
await A.openLib();R=await A.rows();
ok(R.find(r=>r.name==='Mills Park').btn==='⬇ Update','when the library has a newer version the button reads "⬇ Update"');
await A.p.click('#liblist [data-lib="7"]');await A.p.waitForFunction(()=>/Updated|⚠/.test(document.querySelector('#libmsg').textContent));
C=await A.courses();M=Object.values(C).find(c=>c.name==='Mills Park');
ok(M.par[0]===4&&M.notes[6]==='New basket position'&&M.lib.v===2,'Update brings the new par and the new note');
ok(M.notes[2]==='My own note'&&Object.values(C).filter(c=>c.name==='Mills Park').length===1,'the note the player wrote is kept, and there is still one Mills Park');

console.log('NO SIGNAL');
A.net.online=false;await A.p.click('#libd button[value="close"]');await A.openLib();
ok(/No signal: showing the list saved/.test(await A.text('#libmsg'))&&(await A.rows()).length===3,'with no signal the library opens with the list saved on the phone');
await A.p.click('#liblist [data-lib="3"]');await A.p.waitForFunction(()=>/⚠/.test(document.querySelector('#libmsg').textContent));
ok(/Check your signal/.test(await A.text('#libmsg')),'adding a course then says it needs signal');
await A.ctx.close();

console.log('SHARE WITH EVERYONE');
const S=await phone({seed:{...mills,name:'Fuji Flats'}});
await S.card();await S.p.click('#editc');await S.wait(300);await S.p.click('#cshare');await S.wait(300);
ok(await S.seen('#cshpub')&&/A person checks it before it appears/.test(await S.text('#cshpub')),'Share course offers "🌍 Share with everyone", checked by a person before it appears');
await S.p.click('#cshpub');await S.wait(300);
const pub=await S.text('#pubbody');
ok(/Fuji Flats/.test(pub)&&/18 tee and basket spots/.test(pub)&&/Big juniper left/.test(pub),'it shows exactly what will be sent: the course, its spots and the hole notes');
ok(/Never sent:.*photos, rounds, scores, player names/.test(pub),'and what is never sent: photos, rounds, scores, player names');
await S.p.fill('#pubcredit','Sam, Reno');
S.net.accept=false;await S.p.click('#pubgo');await S.p.waitForFunction(()=>/⚠|✅/.test(document.querySelector('#pubmsg').textContent));
ok(/⚠️ It didn't go through/.test(await S.text('#pubmsg'))&&await S.p.evaluate(()=>!document.querySelector('#pubgo').disabled),'if the site does not take it, the player is told and can press Send again');
S.net.accept=true;S.net.posts.length=0;await S.p.click('#pubgo');await S.p.waitForFunction(()=>/✅/.test(document.querySelector('#pubmsg').textContent));
const F=S.net.posts[0]?.fields||{};console.log('   sent:',JSON.stringify({...F,link:(F.link||'').slice(0,58)+'…',course:(F.course||'').length+' characters'}));
ok(S.net.posts.length===1&&/x-www-form-urlencoded/.test(S.net.posts[0].type)&&F['form-name']==='course-share','Send posts one form called "course-share" to the site');
ok(F.subject==='[Chain Gang] Course for the library: Fuji Flats'&&F['course-name']==='Fuji Flats'&&F.summary==='9 holes, par 28, 18 tee and basket spots'&&F['mapped-by']==='Sam, Reno','the email it becomes has a clear subject, a one-line summary and the mapper\'s name');
let sent=null;try{sent=unpack(F.course)}catch{}
ok(!!sent&&sent.name==='Fuji Flats'&&sent.par.length===9&&Object.keys(sent.gps).length===9&&sent.notes[4]==='Mando right of the pole'&&sent.teeElev[1]===4927,'the "course" field unpacks to the whole course: pars, spots, notes, tee heights');
ok(!!sent&&!JSON.stringify(sent).match(/Dan|scores|throws|rounds/),'nothing about the player or their rounds is in it');
ok(F['bot-field']===''&&F['update-of']==='','the spam trap field is empty and it is marked as a new course');
ok(/✅ Sent/.test(await S.text('#pubmsg')),'the player gets a thank-you and is told it waits for review');
// the link in the email opens the course in Chain Gang, for whoever reviews it
const V=await phone();await V.p.goto(BASE+'#'+F.link.split('#')[1]);await V.wait(900);
const vc=Object.values(await V.courses()).find(c=>c.name==='Fuji Flats');
ok(/^https:\/\/chaingang\.danalytics\.tech\/#course=/.test(F.link)&&!!vc&&Object.keys(vc.gps).length===9,'the link in the email opens the course in Chain Gang with one tap, to look it over on the map');
await V.ctx.close();
// without the notes
await S.p.click('#pubcancel');await S.wait(200);await S.p.click('#cshare');await S.wait(300);
ok(/Sent for review/.test(await S.text('#cshpub')),'Share course now remembers that this course was sent for review');
await S.p.click('#cshpub');await S.wait(300);await S.p.uncheck('#pubnotes');S.net.posts.length=0;await S.p.click('#pubgo');await S.p.waitForFunction(()=>/✅/.test(document.querySelector('#pubmsg').textContent));
ok(Object.keys(unpack(S.net.posts[0].fields.course).notes).length===0,'with "Include my hole notes" unticked the notes stay on the phone');
await S.ctx.close();

await b.close();
if(errs.length){console.log('PAGE ERRORS');for(const e of [...new Set(errs)])console.log('  ',e);fails++}
console.log(fails?`\n${fails} FAILED`:'\nALL PASSED');process.exit(fails?1:0);
