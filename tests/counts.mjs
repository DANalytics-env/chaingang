// v36: usage counts with GoatCounter. Proves what is sent (only an event name), when (online, or later once signal is back),
// and when nothing is sent at all (no site code yet, the player switched it off, the phone asks sites not to track).
// GoatCounter itself is never contacted: the test answers its address and writes down every request.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
// code: pretend the site code is filled in. gpc: the phone asks sites not to track. home: opened from the home screen icon.
// old: the phone has a round from this many days ago. card: a full card ready to save. fail: GoatCounter can't be reached.
async function phone({code=true,gpc=false,home=false,old=0,card=true,fail=false}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
  const hits=[];const state={fail};
  await ctx.route(()=>true,async r=>{const u=new globalThis.URL(r.request().url());
    if(u.hostname.endsWith('.goatcounter.com')){hits.push(u);if(state.fail)return r.abort();return r.fulfill({status:200,contentType:'image/gif',body:Buffer.from('R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==','base64')})}
    if(u.hostname!=='localhost')return r.abort();
    if(/\/app\.js$/.test(u.pathname)){const res=await r.fetch();const body=(await res.text()).replace(/const COUNT_CODE="[\w-]*";/,`const COUNT_CODE="${code?'cgtest':''}";`);return r.fulfill({response:res,body})}
    return r.continue()});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|ERR_INTERNET|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(({gpc,home,old,card})=>{
    if(gpc)Object.defineProperty(Navigator.prototype,'globalPrivacyControl',{value:true,configurable:true});
    if(home){const mm=window.matchMedia.bind(window);window.matchMedia=q=>/display-mode:\s*standalone/.test(q)?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:mm(q)}
    if(localStorage.getItem('cg-seen-info'))return; // a reload keeps what the app saved
    localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');
    const par=Array(9).fill(3),d=n=>new Date(Date.now()-n*864e5).toLocaleDateString('en-CA');
    if(old)localStorage.setItem('cr-rounds2',JSON.stringify([{id:'o1',course:'pony',courseName:'Carson Ridge: Pony Express',par,level:'int',date:d(old),notes:'',saved:1,players:[{name:'Dan',scores:par.map(v=>v+1)}],throws:[]}]));
    if(card)localStorage.setItem('cr-draft2',JSON.stringify({course:'pony',date:d(0),notes:'',throws:[],level:'int',players:[{name:'Dan',scores:par.map(v=>v+1)},{name:'Sam',scores:par.map(v=>v)}]}));
  },{gpc,home,old,card});
  p.setDefaultTimeout(5000);await p.goto(URL);await p.waitForTimeout(600);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const wait=ms=>p.waitForTimeout(ms),names=()=>hits.map(u=>u.searchParams.get('p')),
    save=async()=>{await p.locator('#save').scrollIntoViewIfNeeded();await p.click('#save');await wait(600);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))},
    q=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-countq')||'[]'));
  return{ctx,p,hits,state,wait,names,save,q};
}

console.log('NO SITE CODE (THE TEST EMPTIES IT): NOTHING IS SENT');
const N=await phone({code:false});await N.save();await N.wait(300);
ok(N.hits.length===0,'with COUNT_CODE empty, opening the app and saving a round never contacts GoatCounter');
ok(await N.p.evaluate(()=>!document.querySelector('#privnone').hidden&&document.querySelector('#privcount').hidden),'the Privacy section still says "No analytics either"');
await N.ctx.close();

console.log('OPENING THE APP');
const A=await phone();
let u=A.hits.find(x=>x.searchParams.get('p')==='/app');
ok(!!u&&u.hostname==='cgtest.goatcounter.com'&&u.pathname==='/count','opening the app counts one visit to "/app" at cgtest.goatcounter.com/count');
ok(u&&!u.searchParams.has('e'),'the visit is a page visit (not an event), so GoatCounter can show where new players came from');
ok(u&&u.searchParams.get('b')==='153','a robot browser like this test is marked as a bot, so test runs never show up in the real numbers');
ok(A.names().includes('week-1')&&A.hits.find(x=>x.searchParams.get('p')==='week-1').searchParams.get('e')==='true','a first-time phone also counts the event "week-1"');
await A.p.evaluate(()=>document.querySelector('#info').showModal());
ok(await A.p.evaluate(()=>document.querySelector('#privnone').hidden&&!document.querySelector('#privcount').hidden&&/No names, scores or locations/.test(document.querySelector('#privcount').textContent)&&document.querySelector('#countok').checked),'Privacy now says: "We count anonymous app events like round saved … No names, scores or locations", with a ticked box to switch it off');
await A.p.evaluate(()=>{const d=document.querySelector('#info');d.querySelector('details:has(#privcount)').open=true;document.querySelector('#privcount').scrollIntoView({block:'center'})});await A.wait(200);
await A.p.screenshot({path:'shots/v36-privacy.png'});await A.p.evaluate(()=>document.querySelector('#info').close());

console.log('SAVING A ROUND');
await A.save();await A.wait(300);
ok(A.names().includes('round-saved'),'saving a round counts the event "round-saved"');
const allowed=new Set(['p','e','t','r','b','rnd']),leak=A.hits.filter(x=>[...x.searchParams.keys()].some(k=>!allowed.has(k))||/Dan|Sam|Pony|Carson|\b4[01]\b|scores?|lat|lon/i.test(x.search.replace(/rnd=\w+/,'')));
ok(A.hits.length>=3&&leak.length===0,`every request carries only the event name (and bot/cache marks): no player names, scores, course or place (${A.hits.length} requests checked)`);
ok(A.hits.every(x=>!x.hash),'nothing from the address after # (where course and invite links keep their data) is ever sent');

console.log('NO SIGNAL ON THE COURSE');
// a fresh full card, loaded while there is still signal; then the signal drops
await A.p.evaluate(()=>{const p=JSON.parse(localStorage.getItem('cr-draft2'));p.players.forEach(x=>x.scores=Array(9).fill(4));localStorage.setItem('cr-draft2',JSON.stringify(p))});
await A.p.reload();await A.wait(600);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await A.ctx.setOffline(true);await A.wait(100);
const n1=A.hits.length;await A.save();await A.wait(300);
let Q=await A.q();
ok(A.hits.length===n1&&Q.some(x=>x[0]==='round-saved'),'with no signal, "round-saved" is not sent: it waits on the phone (only its name is kept)');
ok(Q.every(x=>Array.isArray(x)&&typeof x[0]==='string'&&x.length<=3),'the waiting list holds just names, nothing about the round');
await A.ctx.setOffline(false);await A.wait(1200);
ok(A.hits.length>n1&&A.hits.slice(n1).some(x=>x.searchParams.get('p')==='round-saved'),'as soon as signal comes back, the waiting count goes out');
ok((await A.q()).length===0,'and the waiting list is empty again');
ok(A.names().filter(x=>/^week-/.test(x)).length===1,'reopening the app in the same week does not count "week-1" again');

console.log('INSTALLING');
const i0=A.hits.length;await A.p.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));await A.wait(200);
ok(A.hits.slice(i0).some(x=>x.searchParams.get('p')==='app-installed'),'installing the app counts "app-installed"');

console.log('THE PLAYER SWITCHES IT OFF');
await A.p.evaluate(()=>{document.querySelector('#info').showModal();document.querySelector('#countok').click();document.querySelector('#info').close()});
ok(await A.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-count'))===false),'unticking "Help count Chain Gang players" is remembered on the phone');
const o0=A.hits.length;
await A.p.evaluate(()=>{const p=JSON.parse(localStorage.getItem('cr-draft2'));p.players.forEach(x=>x.scores=Array(9).fill(3));localStorage.setItem('cr-draft2',JSON.stringify(p))});
await A.p.reload();await A.wait(600);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await A.save();await A.wait(300);
ok(A.hits.length===o0,'after that, opening the app and saving a round send nothing at all');
await A.ctx.close();

console.log('FROM THE HOME SCREEN, AND A PLAYER WHO CAME BACK');
const H=await phone({home:true,old:16,card:false});
ok(H.names().includes('/installed')&&!H.names().includes('/app'),'opened from the home screen icon, the visit is counted as "/installed" instead of "/app"');
ok(H.names().includes('week-3'),'a phone whose first round was 16 days ago counts "week-3": that is how you see players coming back, with no id');
await H.ctx.close();

console.log('PHONES THAT ASK NOT TO BE TRACKED');
const G=await phone({gpc:true});await G.save();await G.wait(300);
ok(G.hits.length===0,'a browser with Global Privacy Control switched on is never counted');
await G.ctx.close();

console.log('GOATCOUNTER BLOCKED (AN AD BLOCKER)');
const F=await phone({fail:true,card:false});await F.wait(300);
ok((await F.q()).length>=1,'a count that fails while "online" is kept for another try');
for(let k=0;k<3;k++){await F.p.evaluate(()=>window.dispatchEvent(new Event('online')));await F.wait(1200)}
const tries=F.hits.filter(x=>x.searchParams.get('p')==='/app').length;
ok(tries===3&&(await F.q()).length===0,`it tries at most 3 times, then gives up, so a blocked phone doesn't keep trying forever (tried ${tries})`);
await F.ctx.close();

ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' || '):''));
await b.close();process.exit(fails?1:0);
