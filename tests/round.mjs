// End-to-end: a simulated 2-player round on a phone-sized screen, with fake GPS.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import {tabAware} from './tabs.mjs';
const URL=process.argv[2],COURSE=process.argv[3]||'pony',SHOTS=process.argv[4]||'';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true,geolocation:{latitude:39.2,longitude:-119.75,accuracy:5},permissions:['geolocation'],serviceWorkers:'block',timezoneId:'America/Los_Angeles'});
await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
const p=tabAware(await ctx.newPage());const errs=[];let fails=0;
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message+'\n'+(e.stack||'').split('\n').slice(0,5).join('\n')));
p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text())});
const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const D=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2')));
const hole=()=>p.evaluate(()=>+document.querySelector('#phole').textContent);
const aceOpen=()=>p.evaluate(()=>document.querySelector('#ace').open);
const shot=async n=>{if(SHOTS)await p.screenshot({path:`${SHOTS}-${n}.png`})};
let base=(process.argv[5]||'39.2,-119.75').split(',').map(Number);
const at=async(dn,de)=>{await ctx.setGeolocation({latitude:base[0]+dn/364000,longitude:base[1]+de/283000,accuracy:5});await p.waitForTimeout(250)};
const tap=async sel=>{await p.click(sel);await p.waitForTimeout(60)};
const mark=async()=>{await tap('#pmark');await p.waitForFunction(()=>{const b=document.querySelector('#pmark');return !b||!b.disabled},null,{timeout:8000});await p.waitForTimeout(80)};

await p.goto(URL);await p.waitForTimeout(600);
await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await p.selectOption('#course',COURSE);await tap('#addp');
// rename the players like a real pair would
await p.fill('#board input[data-name="0"]','Dan');await p.fill('#board input[data-name="1"]','Amy');await p.click('#cardh');await p.waitForTimeout(100);
const N=await p.evaluate(()=>document.querySelectorAll('#holes li.hole').length);
const gps=await p.evaluate(c=>{const C=JSON.parse(localStorage.getItem('cg-courses')||'null');return null},COURSE);
await at(0,0);await tap('#playb');await p.waitForTimeout(400);
ok(await hole()===1,'play mode opens on hole 1');
await shot('play-start');

console.log('HOLE 1: Dan marks tee, drive, approach, makes putt; Amy scored with +');
let teeNeeded=await p.$('#pmark[data-tee]');
if(teeNeeded){await at(0,0);await mark();ok((await D()).throws.length===0,'first tap saved the tee, not a throw')}
else { // course has real GPS: stand on its tee
  const t=await p.evaluate(()=>null);
}
await shot('play-tee-marked');
await at(210,12);await mark();await p.waitForTimeout(1600);
let d=await D();
ok(d.throws.length===1&&d.throws[0].ft>0,'drive saved with a distance: '+(d.throws[0]&&d.throws[0].ft)+' ft');
ok(!(await aceOpen()),'NO ace party after marking a drive');
ok(!d.players[0].scores[0],'no score written while the hole is in progress');
await shot('play-drive');
// mark basket while standing there, then come back to the disc
await at(300,0);await tap('[data-spot="basket"]');await p.waitForTimeout(3200);
ok(await p.evaluate(()=>document.querySelector('[data-spot="basket"]').classList.contains('set')),'basket spot marked from the play screen');
await at(280,5);await mark(); // approach, lands ~20 ft out
d=await D();ok(d.throws.length===2&&d.throws[1].left!=null,'approach saved, '+d.throws[1].left+' ft left');
await shot('play-putt');
await tap('#pthrow [data-putt="1"]');await p.waitForTimeout(1500);
d=await D();ok(d.players[0].scores[0]===3,'made putt fills in Dan = 3 (got '+d.players[0].scores[0]+')');
ok(!(await aceOpen()),'no ace on a normal hole-out');
await tap('#pplayers [data-p="1"][data-pb="1"]');await tap('#pplayers [data-p="1"][data-pb="1"]');
d=await D();ok(d.players[1].scores[0]===4,'Amy scored with + on the play screen (par then +1 = '+d.players[1].scores[0]+')');
await shot('play-hole-done');
await tap('#pnext');ok(await hole()===2,'Next goes to hole 2');

console.log('HOLE 2: Amy throws; reload mid-hole');
await tap('#pplayers [data-thr="1"]');
if(await p.$('#pmark[data-tee]')){base=[39.21,-119.75];await at(0,0);await mark()}
await at(150,0);await mark();
d=await D();ok(d.throws.some(t=>t.p==='Amy'&&t.h===1),'Amy drive saved on hole 2');
await tap('#pplayers [data-p="0"][data-pb="1"]'); // Dan par on 2, Amy still open
await tap('#pnext');ok(await hole()===3,'Next goes to hole 3 even with a score missing');
const warn=await p.textContent('#pmsg');ok(/No score yet for Amy/.test(warn),'warns that Amy has no score on 2: "'+warn+'"');
await tap('#pnext');await tap('#pnext');ok(await hole()===5,'on hole 5');
await p.reload();await p.waitForTimeout(900);
ok(await p.evaluate(()=>document.querySelector('#play').open),'after a page reload the play screen comes back');
ok(await hole()===5,'after a page reload we are still on hole 5 (was: jumped to the first unscored hole), got '+await hole());
await shot('play-after-reload');

console.log('ACE: Dan throws it in from the tee on hole 5');
await tap('#pplayers [data-thr="0"]');
if(await p.$('#pmark[data-tee]')){base=[39.22,-119.75];await at(0,0);await mark()}
await tap('#pthrow [data-holeout]');await p.waitForTimeout(300);
ok(!(await D()).players[0].scores[4],'ace asks for a second tap');
await tap('#pthrow [data-holeout]');await p.waitForTimeout(1700);
ok(await aceOpen(),'real ace: party starts');d=await D();ok(d.players[0].scores[4]===1,'ace scored as 1');
await shot('ace');await tap('#acedone');
await tap('#pthrow [data-undo]');await p.waitForTimeout(200);d=await D();ok(!d.players[0].scores[4],'undo takes the ace back');

console.log('FINISH: jump to last hole, try to finish with holes missing');
await p.click(`#pstrip [data-go="${N-1}"]`);await p.waitForTimeout(100);ok(await hole()===N,'hole dots jump to the last hole');
await tap('#pnext');
ok(await p.evaluate(()=>!document.querySelector('#pfin').hidden),'summary sheet opens');
ok(await p.evaluate(()=>document.querySelector('#pfsave').disabled),'save is off while scores are missing');
await shot('finish-missing');
await p.click('#pfin .miss button');await p.waitForTimeout(100);
console.log('  jumped to hole',await hole(),'from the missing list');
// fill everything that is missing through the play screen
for(let guard=0;guard<80;guard++){
  const m=await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));for(let i=0;i<d.players[0].scores.length;i++)for(let j=0;j<d.players.length;j++)if(!d.players[j].scores[i])return [j,i];return null});
  if(!m)break;
  await p.click(`#pstrip [data-go="${m[1]}"]`);await p.waitForTimeout(40);
  await tap(`#pplayers [data-p="${m[0]}"][data-pb="1"]`);
  if((m[0]+m[1])%3===0)await tap(`#pplayers [data-p="${m[0]}"][data-pb="1"]`);
  if((m[0]+m[1])%5===0)await tap(`#pplayers [data-p="${m[0]}"][data-pb="-1"]`);
}
await p.waitForTimeout(1500);
ok(!(await aceOpen()),'no ace from tapping scores');
d=await D();console.log('  card:',d.players.map(q=>q.name+' '+q.scores.join('')).join(' | '));
await p.click(`#pstrip [data-go="${N-1}"]`);await tap('#pnext');await shot('finish-ready');
await tap('#pfsave');await p.waitForTimeout(900);
ok(await p.evaluate(()=>document.querySelector('#recap').open),'recap opens after saving from the play screen');
ok(await p.evaluate(()=>!document.querySelector('#play').open),'play screen closed after save');
const rc=await p.textContent('#rcbody');ok(/Winner|Tie/.test(rc)&&/Dan/.test(rc)&&/Amy/.test(rc),'recap shows both players');
await shot('recap');
await tap('#rcdone');
const R=await p.evaluate(()=>JSON.parse(localStorage.getItem('cr-rounds2')));
ok(R.length===1&&R[0].players.length===2&&(R[0].throws||[]).length>=3,'round saved with 2 players and '+(R[0].throws||[]).length+' throws');
console.log('HISTORY after one 2-player round');
ok(await p.inputValue('#pa')==='Dan'&&await p.inputValue('#pb')==='Amy','History compares Dan vs Amy (was: same player twice)');
const h2h=await p.textContent('#h2h');ok(/Rounds won/.test(h2h),'head-to-head filled in: '+h2h.replace(/\s+/g,' ').slice(0,90));
ok(await p.textContent('#sN')==='1','1 round counted');
await p.showTabOf('#chart');ok(await p.evaluate(()=>document.querySelectorAll('#chart circle').length>=2),'trend chart shows both players after one round');
ok(await p.evaluate(()=>document.querySelectorAll('#hbars .hbar').length)===N,'per-hole bars drawn');
ok(/longest drive/.test(await p.textContent('#tstats')),'throw stats shown');
await p.selectOption('#pa','Amy');await p.waitForTimeout(100);
ok(await p.inputValue('#pb')==='Dan','switching to Amy flips the opponent to Dan');
ok(/Amy/.test(await p.textContent('#hbh')),'Amy stats shown');
await p.click('#list button[data-recap]');await p.waitForTimeout(200);
ok(await p.evaluate(()=>document.querySelector('#recap').open),'Recap button in History opens the recap');await tap('#rcdone');
ok(await p.evaluate(()=>/Hole 1$/.test(document.querySelector('#mhole').textContent)),'new card starts back on hole 1');
if(SHOTS){await p.evaluate(()=>document.querySelector('#histh').scrollIntoView());await shot('history');}
console.log(errs.length?('ERRORS:\n'+errs.join('\n')):'no page errors');
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
