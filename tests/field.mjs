// v31: field practice. Mark a tee, throw every disc, walk out and tap each disc where it lies.
// The walk is simulated: the test moves the phone's GPS position, the same way a real walk would.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const TEE=[39.5,-119.8];
// a spot so many feet from the tee, at a compass bearing (0 = north, 90 = east)
const spot=(ft,deg=0)=>{const r=deg*Math.PI/180;return[TEE[0]+ft*Math.cos(r)/364567,TEE[1]+ft*Math.sin(r)/(364567*Math.cos(TEE[0]*Math.PI/180))]};
function seed({discs=true,two=false}={}){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');localStorage.setItem('cg-fieldhelp','1');
  if(discs)localStorage.setItem('cg-discs',JSON.stringify([
    {id:'d1',name:'Destroyer',type:'driver',speed:12,glide:5,turn:-1,fade:3,bag:true},{id:'d2',name:'Buzzz',type:'midrange',speed:5,glide:4,turn:-1,fade:1,bag:true},
    {id:'d3',name:'Aviar',type:'putter',speed:2,glide:3,turn:0,fade:1,bag:true},{id:'d4',name:'Leopard',type:'fairway',speed:6,glide:5,turn:-2,fade:1,bag:false}]));
  // one saved round with three Destroyer drives (220, 240, 260 feet), so "your longest with this disc" has something to beat
  const thr=(n,ft)=>({id:'t'+n,p:'Dan',h:n,n:1,t:n,kind:'drive',disc:'Destroyer',from:[39.1,-119.7],to:[39.1007,-119.7],ft,acc:10,before:300,left:60,side:5});
  localStorage.setItem('cr-rounds2',JSON.stringify([{id:'r1',course:'pony',courseName:'Carson Ridge: Pony Express',par:Array(9).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,
    players:[{name:'Dan',scores:Array(9).fill(3)},...(two?[{name:'Sam',scores:Array(9).fill(4)}]:[])],throws:[thr(0,220),thr(1,240),thr(2,260)]}]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'pony',date:'2026-12-16',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]},...(two?[{name:'Sam',scores:[]}]:[])]}));
}
async function phone(opt={},{gps=true}={}){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',
    ...(gps?{permissions:['geolocation'],geolocation:{latitude:TEE[0],longitude:TEE[1],accuracy:4}}:{})});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})(${JSON.stringify(opt)})}`);
  p.setDefaultTimeout(8000);await p.goto(URL);await p.waitForTimeout(600);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(150)};
  const field=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-field')||'[]'));
  const walk=async(ft,deg=0,acc=4)=>{const s=spot(ft,deg);await ctx.setGeolocation({latitude:s[0],longitude:s[1],accuracy:acc});await wait(350)};
  // tap "It's here" for a disc and wait until the app has taken the GPS reading
  const mark=async name=>{await tap(`[data-fdmark="${name}"]`);await p.waitForFunction(()=>!document.querySelector('#fieldd [disabled]'),null,{timeout:25000});await wait(100)};
  const settle=async()=>{await p.waitForFunction(()=>!document.querySelector('#fieldd [disabled]'),null,{timeout:25000});await wait(100)};
  return{ctx,p,seen,text,wait,tap,field,walk,mark,settle};
}
const near=(a,b,tol=3)=>Math.abs(a-b)<=tol;

console.log('OPENING FIELD PRACTICE');
const A=await phone();
ok(await A.seen('#fieldb')&&/Field practice/.test(await A.text('#fieldb')),'the Card page has a "Field practice" button next to Putting practice');
await A.tap('#tabs [data-tab="caddy"]');
ok(await A.seen('#cdfield'),'the Caddy page has one too');
await A.tap('#cdfield');
ok(await A.p.evaluate(()=>document.querySelector('#fieldd').open),'tapping it opens the field practice screen');
ok(await A.p.evaluate(()=>{const r=document.querySelector('#fieldd').getBoundingClientRect();return r.width>=389&&r.height>=799}),'it fills the whole phone screen');
ok(await A.p.evaluate(()=>document.querySelectorAll('.fdsteps li').length===4),'it explains the steps: stand at the tee, pick a target if you like, throw every disc, walk out and tap each one');
ok(await A.seen('[data-fd="tee"]')&&/Mark the tee here/.test(await A.text('[data-fd="tee"]')),'one big button: "Mark the tee here"');
ok(await A.p.evaluate(()=>document.querySelector('[data-fd="tee"]').getBoundingClientRect().height>=70),'the button is big enough to hit with a thumb outdoors');
ok(/stays on this phone/.test(await A.text('#fdbody')),'it says the location stays on this phone');
await A.p.screenshot({path:'shots/v31-field-start.png'});

console.log('MARK THE TEE');
await A.tap('[data-fd="tee"]');await A.settle();
let F=await A.field();
ok(F.length===1&&near(F[0].tee[0],TEE[0],1e-6)&&near(F[0].tee[1],TEE[1],1e-6)&&F[0].p==='Dan'&&F[0].throws.length===0,'the tee is saved at the spot where the phone is, for the right player');
ok(/Tee marked\. Now throw your discs/.test(await A.text('#fdmsg')),'a message confirms: "Tee marked. Now throw your discs."');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdrow .fdn b')].map(e=>e.textContent).join('|'))==='Destroyer|Buzzz|Aviar|Other disc','the list shows the three discs in the bag, then "Other disc"');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdhere')].every(e=>e.getBoundingClientRect().height>=48)),'every "It\'s here" button is at least 48 px tall');
ok(/avg 240′ · best 260′/.test(await A.text('.fdrow')),'each disc shows what the app already knows: Destroyer averages 240 feet, best 260');
ok(/Show 1 disc on the shelf/.test(await A.text('[data-fd="shelf"]')),'a button offers the one disc that is on the shelf');
ok(/Mark the tee again/.test(await A.text('.fdtip')),'the tee can be marked again while nothing has been measured');
ok(await A.p.evaluate(()=>document.documentElement.scrollWidth<=390&&document.querySelector('#fieldd').scrollWidth<=390),'nothing runs off the side of the screen');

console.log('WALK OUT AND TAP EACH DISC');
await A.walk(0);await A.mark('Destroyer');
ok(/still at the tee/.test(await A.text('#fdmsg'))&&(await A.field())[0].throws.length===0,'tapping a disc while still at the tee measures nothing and says to walk out first');
await A.walk(150);await A.wait(1100);
ok(/You are\s*15[0-2]′\s*from the tee/.test(await A.text('#fdlive')),'while walking out, a readout counts the feet from the tee (150 feet out: "You are 150′ from the tee")');
await A.walk(300);await A.mark('Destroyer');
F=await A.field();let t=F[0].throws[0];
ok(F[0].throws.length===1&&t.disc==='Destroyer'&&near(t.ft,300)&&t.set===1&&t.style==='bh','300 feet out, tapping Destroyer saves a 300 foot backhand throw');
ok(/Destroyer: (29[89]|30[0-2])′, your longest with this disc/.test(await A.text('#fdmsg')),'the message says it is the longest with that disc (the old best was 260)');
ok(await A.p.evaluate(()=>{const r=document.querySelector('.fdrow.pb');return !!r&&/your longest/.test(r.textContent)&&/30\d′|29\d′/.test(r.querySelector('.fdft').textContent)}),'the Destroyer row turns gold and shows the distance in place of the button');
await A.walk(250,10);await A.mark('Buzzz');
await A.walk(180,-8);await A.mark('Aviar');
F=await A.field();
ok(F[0].throws.length===3&&near(F[0].throws[1].ft,250)&&near(F[0].throws[2].ft,180),'Buzzz at 250 feet and Aviar at 180 feet are saved too');
ok(!/your longest/.test(await A.text('#fdmsg')),'a first measured throw with a disc is not called a record (there was nothing to beat)');
ok(await A.p.evaluate(()=>{const T=[...document.querySelectorAll('.fdtiles .stat')].map(e=>e.textContent);return /30\d′|29\d′/.test(T[0])&&/Destroyer/.test(T[0])&&/24\d′/.test(T[1])&&/^3/.test(T[2])}),'tiles sum it up: longest 300 feet with Destroyer, average 243, 3 throws');
ok(await A.p.evaluate(()=>document.querySelector('.fdtiles .stat.win')!==null),'the longest throw tile is gold');
ok(await A.p.evaluate(()=>{const s=document.querySelector('#fdchart svg');return !!s&&s.querySelectorAll('g circle').length>=3&&[...s.querySelectorAll('g text')].map(e=>e.textContent).filter(x=>/^[123]$/.test(x)).sort().join('')==='123'}),'the range chart shows three numbered dots, one for each disc');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#fdboard .dstat .dn b')].map(e=>e.textContent).join('|'))==='Destroyer|Buzzz|Aviar','the list under the chart ranks the discs longest first');
ok(/middle of your throws/.test(await A.text('.fdaim')),'left and right are measured from the middle of the throws until an aim is marked');
await A.p.evaluate(()=>document.querySelector('.fdlist').scrollIntoView({block:'start'}));await A.wait(150);
await A.p.screenshot({path:'shots/v31-field-list.png'});
await A.p.evaluate(()=>document.querySelector('.fdtiles').scrollIntoView({block:'start'}));await A.wait(150);
await A.p.screenshot({path:'shots/v31-field-chart.png'});

console.log('FIXING A MISTAKE, AND A DISC THAT IS NOT IN THE LIST');
await A.tap('[data-fdundo]:last-of-type');
const undoId=await A.p.evaluate(()=>document.querySelectorAll('.fdrow.done').length);
await A.p.evaluate(()=>{const u=[...document.querySelectorAll('.fdrow')].find(r=>/Aviar/.test(r.textContent)).querySelector('[data-fdundo]');if(u)u.click()});await A.wait(200);
F=await A.field();
ok(!F[0].throws.some(x=>x.disc==='Aviar')&&/Took back Aviar/.test(await A.text('#fdmsg')),'the ↩ button takes a mark back');
// (the first tap above took back whichever undo button came first in the list; put everything back)
for(const [n,ft,deg] of [['Destroyer',300,0],['Buzzz',250,10],['Aviar',180,-8]])if(!(await A.field())[0].throws.some(x=>x.disc===n)){await A.walk(ft,deg);await A.mark(n)}
F=await A.field();
ok(F[0].throws.length===3&&['Destroyer','Buzzz','Aviar'].every(n=>F[0].throws.some(x=>x.disc===n)),'a disc that was taken back can be marked again');
await A.walk(150,20);await A.mark('');
F=await A.field();
ok(F[0].throws.length===4&&F[0].throws[3].disc===''&&near(F[0].throws[3].ft,150),'"Other disc" measures a disc that is not in the list');
ok(/1 marked · last 1[45]\d′/.test(await A.text('.fdrow.other')),'its row keeps count: "1 marked · last 150′"');
await A.tap('[data-fd="shelf"]');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('.fdrow .fdn b')].some(e=>e.textContent==='Leopard')),'"Show 1 disc on the shelf" adds the Leopard to the list');

console.log('THE AIM LINE');
await A.walk(30);await A.tap('[data-fd="aim"]');await A.settle();
ok(/only 3\d′ from the tee/.test(await A.text('#fdmsg'))&&!(await A.field())[0].aim,'marking the aim too close to the tee is refused with a reason');
await A.walk(420);await A.tap('[data-fd="aim"]');await A.settle();
F=await A.field();
ok(Array.isArray(F[0].aim)&&near(F[0].aim[0],spot(420)[0],1e-6),'420 feet out, "I aimed here" saves the aim spot');
const rows=await A.p.evaluate(()=>fieldRows());
const sideOf=n=>rows.find(r=>r.disc===n).side;
ok(near(sideOf('Destroyer'),0,2)&&near(sideOf('Buzzz'),43,3)&&near(sideOf('Aviar'),-25,3),'left and right now come from the aim line: Destroyer on it, Buzzz 43 feet right, Aviar 25 feet left');
ok(await A.p.evaluate(()=>{const R=[...document.querySelectorAll('#fdboard .dstat')].map(e=>e.textContent);return /flies straight/.test(R[0])&&/finishes 4\d′ right/.test(R[1])&&/finishes 2\d′ left/.test(R[2])}),'the list says it in words: flies straight, finishes 43′ right, finishes 25′ left');
ok(/Target set/.test(await A.text('.fdaim'))&&await A.seen('[data-fd="noaim"]'),'the target row says the target is in use, with a way to remove it');

console.log('A SECOND SET, THROWN FOREHAND');
await A.tap('[data-fd="set"]');
ok(/Set 2/.test(await A.text('#fdbody h3'))&&await A.p.evaluate(()=>document.querySelectorAll('.fdrow.done').length===0),'"Throw another set" starts Set 2 with every disc ready to mark again');
await A.tap('[data-fs="fh"]');
ok(await A.p.evaluate(()=>document.querySelector('[data-fs="fh"]').getAttribute('aria-pressed')==='true'),'the Backhand / Forehand switch can be set to Forehand');
await A.walk(280,3);await A.mark('Destroyer');
F=await A.field();t=F[0].throws[F[0].throws.length-1];
ok(t.disc==='Destroyer'&&t.set===2&&t.style==='fh'&&near(t.ft,280),'the next Destroyer throw is saved as set 2, forehand, 280 feet');
ok(!/your longest/.test(await A.text('#fdmsg')),'280 feet is not called a record, because 300 was thrown earlier today');
ok(/2 throws · avg 29\d′ · longest (30\d|29\d)′/.test(await A.p.evaluate(()=>document.querySelector('#fdboard .dstat').textContent)),'the list shows Destroyer with 2 throws, average 290, longest 300');
ok(await A.p.evaluate(()=>document.querySelectorAll('#fdchart svg circle[r="4.5"]').length===1),'a throw that is not that disc\'s longest (the 280) shows as a small dot on the chart');
await A.p.evaluate(()=>document.querySelector('.fdtiles').scrollIntoView({block:'start'}));await A.wait(150);
await A.p.screenshot({path:'shots/v31-field-aim.png'});

console.log('THE THROWS COUNT EVERYWHERE');
await A.p.evaluate(()=>document.querySelector('#fieldd').close());await A.wait(300);
ok(await A.p.evaluate(()=>{const r=discStats(fieldRows().concat(allThrows())).find(x=>x.name==='Destroyer');return r.flights===5&&r.max>=298&&Math.round(r.avg)>=258&&Math.round(r.avg)<=262}),'Destroyer now has 5 measured throws (3 from the round, 2 from the field), average 260, longest 300');
ok(/throws measured/.test(await A.text('#cdtiles'))&&/^3.*8/.test((await A.text('#cdtiles')).replace(/\s+/g,' ')),'the Caddy page counts 8 measured throws');
ok(/30\d′|29\d′/.test(await A.text('#cdtiles')),'the Caddy page shows the 300 foot throw as the longest');
ok(await A.p.evaluate(()=>/Buzzz/.test(document.querySelector('#cdladder').textContent)&&/25\d′|24\d′/.test(document.querySelector('#cdladder').textContent)),'the Caddy\'s distance ladder now has the Buzzz at 250 feet');
await A.p.evaluate(()=>openCard('d2'));await A.wait(250);
ok(/1/.test(await A.text('#dcstats'))&&/25\d′|24\d′/.test(await A.text('#dcstats')),'the Buzzz stat card shows its field throw');
await A.p.evaluate(()=>document.querySelector('#dcard').close());
await A.tap('#tabs [data-tab="stats"]');await A.wait(300);
ok(/Field practice:\s*5 throws · longest (30\d|29\d)′ with Destroyer/.test(await A.text('#tstats')),'the Stats page has a line: "Field practice: 5 throws · longest 300′ with Destroyer"');
ok(await A.p.evaluate(()=>/Buzzz/.test(document.querySelector('#tstats').textContent)),'the disc table on the Stats page lists the Buzzz, which was only thrown in the field');
ok(await A.p.evaluate(()=>/260′/.test([...document.querySelectorAll('#tstats .stat')][0].textContent)),'"longest drive" on the Stats page stays a round number (260), field throws do not change it');
ok(await A.p.evaluate(()=>{const T=sheetData().Throws;const i=T[0].indexOf('course'),k=T[0].indexOf('shot_type'),h=T[0].indexOf('hole');const R=T.slice(1).filter(r=>r[i]==='Field practice');return R.length===5&&R.every(r=>r[k]==='field')&&R.some(r=>r[h]===2)}),'the data tables list the 5 field throws in the Throws table (course "Field practice", hole = set number)');
await A.p.evaluate(()=>document.querySelector('[data-field]').scrollIntoView({block:'center'}));await A.p.click('[data-field]');await A.wait(300);
ok(await A.p.evaluate(()=>document.querySelector('#fieldd').open)&&/Set 2/.test(await A.text('#fdbody h3')),'the Field button on the Stats page opens the same session, still on set 2');

console.log('AFTER CLOSING AND REOPENING THE APP');
await A.p.reload();await A.wait(600);await A.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await A.tap('#tabs [data-tab="card"]');await A.tap('#fieldb');await A.wait(400);
ok(/Set 2/.test(await A.text('#fdbody h3'))&&await A.p.evaluate(()=>document.querySelectorAll('#fdboard .dstat').length===4),'the session is still there, on set 2, with all four discs in the list');
await A.walk(200);await A.wait(1200);
ok(/You are\s*(19\d|20[0-2])′/.test(await A.text('#fdlive')),'the feet-from-tee readout works again straight away');
ok(await A.p.evaluate(()=>!!document.querySelector('#fdchart svg circle[fill="#1F78B4"]')),'a blue dot on the chart shows where you are standing');

console.log('RENAMING A DISC KEEPS ITS FIELD THROWS');
await A.p.evaluate(()=>document.querySelector('#fieldd').close());await A.p.evaluate(()=>openCard('d2'));await A.wait(250);await A.p.click('#dcedit');await A.wait(500);
await A.p.evaluate(()=>{const i=[...document.querySelectorAll('#dlist input[data-dk="name"]')].find(x=>x.value==='Buzzz');i.value='Buzzz SS';i.dispatchEvent(new Event('change',{bubbles:true}))});await A.wait(300);
F=await A.field();
ok(F[0].throws.some(x=>x.disc==='Buzzz SS')&&!F[0].throws.some(x=>x.disc==='Buzzz'),'renaming Buzzz to "Buzzz SS" renames it on the saved field throws too');
await A.p.evaluate(()=>document.querySelector('#discd').close());

console.log('BACKUP AND RESTORE');
await A.tap('#tabs [data-tab="stats"]');await A.p.evaluate(()=>document.querySelector('#backup').scrollIntoView({block:'center'}));
const dl=A.p.waitForEvent('download');await A.p.click('#backup');const bkFile=await (await dl).path(),bk=JSON.parse(fs.readFileSync(bkFile,'utf8'));await A.wait(300);
ok(Array.isArray(bk.field)&&bk.field.length===1&&bk.field[0].throws.length===5,'the backup file holds the field session with its 5 throws');
const R=await phone({discs:false});
ok((await R.field()).length===0,'(a second phone starts with no field practice)');
await R.p.setInputFiles('#restore',bkFile);await R.wait(500);
ok(/Field throws\s*5\s*5 new to this phone/.test((await R.text('#rsbody')).replace(/\s+/g,' ')),'the restore preview on another phone lists "Field throws 5, 5 new to this phone"');
await R.tap('#rsgo');await R.wait(600);
F=await R.field();
ok(F.length===1&&F[0].throws.length===5&&F[0].aim,'after the restore the other phone has the session, the throws and the aim spot');
await R.p.setInputFiles('#restore',bkFile);await R.wait(500);
ok(/all already here/.test(await R.text('#rsbody')),'restoring the same file again adds nothing twice');
await R.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));

console.log('A NEW TEE, AND EARLIER SESSIONS');
await A.tap('#tabs [data-tab="card"]');await A.tap('#fieldb');await A.wait(300);
await A.tap('[data-fd="new"]');
ok(await A.seen('[data-fd="tee"]')&&/Earlier sessions/.test(await A.text('#fdbody')),'"Start at a new tee" goes back to the first step and lists the earlier session below');
ok(/5 throws · longest (30\d|29\d)′ with Destroyer/.test(await A.text('.fdpast')),'the earlier session shows 5 throws, longest 300 feet with Destroyer');
await A.tap('.fdpast [data-fddel]');
ok((await A.field()).length===0&&await A.seen('#undo')&&/Deleted the field session/.test(await A.text('#undotxt')),'the bin deletes a session and offers Undo');
ok(await A.p.evaluate(()=>document.querySelector('#fieldd').contains(document.querySelector('#undo'))),'the Undo bar shows on top of the field practice screen');
await A.p.screenshot({path:'shots/v31-field-undo.png'});
await A.p.click('#undob');await A.wait(250);
ok((await A.field()).length===1&&(await A.field())[0].throws.length===5,'Undo brings the session back with all 5 throws');
await A.tap('.fdpast [data-fdopen]');
ok(await A.p.evaluate(()=>document.querySelectorAll('#fdboard .dstat').length===4),'Wrap-up shows an earlier session again, chart and list included');
await A.tap('[data-fd="new"]');await A.walk(0,0);
await A.ctx.setGeolocation({latitude:39.6,longitude:-119.9,accuracy:4});await A.wait(300);
await A.tap('[data-fd="tee"]');await A.settle();
F=await A.field();
ok(F.length===2&&near(F[1].tee[0],39.6,1e-6)&&F[1].throws.length===0,'marking a tee somewhere else starts a second session and keeps the first');

console.log('WHEN GPS IS ROUGH OR BLOCKED');
const G=await phone();
await G.tap('#fieldb');await G.ctx.setGeolocation({latitude:TEE[0],longitude:TEE[1],accuracy:30});await G.wait(200);
await G.tap('[data-fd="tee"]');await G.settle();
ok(/GPS is rough here \(about ±9\d′\)/.test(await G.text('#fdmsg')),'with a poor signal the tee is still marked, with a warning (about ±98 feet) and advice to mark it again');
const N=await phone({},{gps:false});
await N.tap('#fieldb');await N.tap('[data-fd="tee"]');await N.settle();
ok(/Location permission was blocked/.test(await N.text('#fdmsg'))&&(await N.field()).length===0,'with location blocked, the app says so and saves nothing');
ok(await N.seen('[data-fd="tee"]')&&!(await N.p.evaluate(()=>document.querySelector('[data-fd="tee"]').disabled)),'the button is ready to try again');

console.log('TWO PLAYERS, AND A PHONE WITH NO DISCS');
const T2=await phone({two:true});
await T2.tap('#fieldb');
ok(await T2.p.evaluate(()=>[...document.querySelectorAll('#fdwho [data-fw]')].map(e=>e.textContent).join('|'))==='Dan|Sam','with two players, the top of the screen lets you pick who is throwing');
await T2.tap('[data-fd="tee"]');await T2.settle();
await T2.tap('#fdwho [data-fw="Sam"]');
ok(await T2.seen('[data-fd="tee"]')&&(await T2.field())[0].p==='Dan','switching to Sam shows a fresh start: Dan\'s session stays Dan\'s');
await T2.tap('#fdwho [data-fw="Dan"]');
ok(await T2.seen('.fdlist'),'switching back to Dan shows his session again');
const E=await phone({discs:false});
await E.tap('#fieldb');await E.tap('[data-fd="tee"]');await E.settle();
ok(/Your disc list is empty/.test(await E.text('#fdbody'))&&await E.seen('[data-fdmark=""]'),'with no discs saved, it offers to add them and still lets you measure with "Other disc"');
await E.walk(210);await E.mark('');
ok(near((await E.field())[0].throws[0].ft,210)&&/Other disc: 2\d\d′/.test(await E.text('#fdmsg')),'a 210 foot throw is measured without any disc list');
await E.p.screenshot({path:'shots/v31-field-nodiscs.png'});

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
