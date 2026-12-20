// v35: Customize your Caddy (every stat is a switch), Your game, landing and shape tags, how you felt, live weather,
// voice commands, the field training dashboard with landing ovals, the trend forecast, the Player Card, and private marks.
// The weather service and the phone's speech recognition are stand-ins, so the test can say what they answer and hear.
import {chromium} from 'playwright-core';
import {CHROME} from './env.mjs';
import fs from 'fs';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const errs=[];fs.mkdirSync('shots',{recursive:true});
const TEE=h=>[39.20+h*.0009,-119.75],BASKET=h=>[39.2006+h*.0009,-119.7494];
function seed(){
  localStorage.setItem('cg-seen-info','true');localStorage.setItem('cg-home-day','x');localStorage.setItem('cg-fieldhelp','1');
  localStorage.setItem('cg-discs',JSON.stringify([
    {id:'d1',name:'Destroyer',type:'driver',brand:'Innova',plastic:'Star',weight:175,speed:12,glide:5,turn:-1,fade:3,bag:true},{id:'d5',name:'Destroyer 170',type:'driver',brand:'Innova',plastic:'Champion',weight:170,speed:12,glide:5,turn:-1,fade:3,bag:true},
    {id:'d2',name:'Buzzz',type:'midrange',brand:'Discraft',speed:5,glide:4,turn:-1,fade:1,bag:true},{id:'d3',name:'Aviar',type:'putter',speed:2,glide:3,turn:0,fade:1,bag:true}]));
  // holes 1-9 are mapped (about 277 feet: medium); 10-13 are posted at 200 feet (short); 14-18 at 450 (long)
  const par=Array(18).fill(3),gps={},ft=par.map((_,i)=>i<9?250:i<13?200:450);for(let h=1;h<=9;h++)gps[h]={tee:[39.20+h*.0009,-119.75],basket:[39.2006+h*.0009,-119.7494]};
  localStorage.setItem('cg-courses',JSON.stringify({jl:{name:'James Lee',par,ft,gps,notes:{3:'Public note',4:'My secret line'},noteMe:{4:1},pos:{},lastPos:{},teeElev:{},
    marks:{1:[{id:'m1',k:'mando',pt:[39.2012,-119.75],txt:'pass right'},{id:'m2',k:'other',pt:[39.2013,-119.7499],txt:'where I park my bag',me:true}]}}}));
  let n=0;const thr=(h,disc,ft,side,x={})=>({id:'t'+(n++),p:'Dan',h,n:1,t:1e12+n*6e4,kind:'drive',disc,from:[39.2009+h*.0009,-119.75],to:[39.2015+h*.0009,-119.7496],ft,acc:10,before:277,left:40,side,...x});
  const putt=(h,before,made)=>({id:'t'+(n++),p:'Dan',h,n:2,t:1e12+n*6e4,kind:'putt',from:null,to:null,ft:made?before:0,before,left:made?0:null,circle:before<=33?'C1':'C2',made});
  const W=(r,s=12)=>({wind:{s,d:270,r,f:55}});
  // round 1: a good day (felt 4). 3 3 4 3 4 3 3 3 3 | short holes 2 3 3 3 | long holes 4 4 3 4 4
  const r1={id:'r1',course:'jl',courseName:'James Lee',par:Array(18).fill(3),level:'int',date:'2026-12-10',notes:'',saved:1,feel:4,players:[{name:'Dan',scores:[3,3,4,3,4,3,3,3,3,2,3,3,3,4,4,3,4,4]}],
    throws:[thr(0,'Destroyer',300,-22,{lie:'fairway',shape:'hyzer',...W('calm',2)}),thr(1,'Destroyer',310,-18,{lie:'fairway',shape:'hyzer',...W('calm',2)}),thr(2,'Destroyer',290,-25,{lie:'rough',shape:'flat',...W('calm',3)}),thr(3,'Destroyer',305,-15,{lie:'ob',shape:'flat',...W('tail')}),
      thr(4,'Destroyer',296,-20,{lie:'fairway',shape:'flat',...W('tail')}),thr(5,'Destroyer 170',318,4,{lie:'fairway',shape:'anhyzer',...W('head')}),thr(6,'Destroyer 170',322,-3,{lie:'water',shape:'anhyzer',...W('head')}),thr(7,'Destroyer 170',326,2,{lie:'fairway',shape:'hyzer',...W('head')}),
      thr(8,'Buzzz',240,40,{lie:'fairway',shape:'hyzer',...W('calm',1)}),thr(9,'Buzzz',246,38,{lie:'fairway',shape:'flat'}),thr(10,'Buzzz',243,36,{lie:'rough',shape:'flat'}),
      putt(0,12,true),putt(1,20,true),putt(2,28,false),putt(3,30,true),putt(4,45,false),putt(5,55,true)]};
  // round 2: a rough day (felt 2), every hole one over
  const r2={id:'r2',course:'jl',courseName:'James Lee',par:Array(18).fill(3),level:'int',date:'2026-12-12',notes:'',saved:2,feel:2,players:[{name:'Dan',scores:Array(18).fill(4)}],throws:[]};
  localStorage.setItem('cr-rounds2',JSON.stringify([r1,r2]));
  localStorage.setItem('cr-draft2',JSON.stringify({course:'jl',date:'2026-12-18',notes:'',throws:[],level:'int',gid:'g1',players:[{name:'Dan',scores:[]}]}));
  // three field sessions five days apart, each with a target 300 feet north; the throws get longer every session
  const F=[],day=864e5,t0=Date.now()-11*day,at=(ftN,ftE)=>[39.5+ftN/364000,-119.8+ftE/(364000*Math.cos(39.5*Math.PI/180))];
  [0,1,2].forEach(k=>{const S={id:'f'+k,t:t0+k*5*day,p:'Dan',tee:[39.5,-119.8],acc:4,aim:at(300,0),done:t0+k*5*day+36e5,throws:[]};
    [['Destroyer',[[290,-30],[305,-12],[312,-26],[298,-20]]],['Buzzz',[[236,6],[244,-4],[240,12]]],['Aviar',[[180,2]]]].forEach(([disc,L],di)=>L.forEach(([y,x],i)=>{const yy=y+k*14;
      S.throws.push({id:`ft${k}${di}${i}`,disc,to:at(yy,x),ft:Math.round(Math.hypot(yy,x)),acc:6,t:S.t+(di*4+i)*6e4,set:i<2?1:2,style:'bh'})}));F.push(S)});
  localStorage.setItem('cg-field',JSON.stringify(F));
}
let wxAsked=[];
// the "Stats" setup: what a player gets after tapping it (phone A starts with nothing picked and taps it for real)
const STATS={ovals:true,grade:true,aim:true,bylen:true,bounce:true,putts:true,forecast:true,weight:true,lie:false,shape:false,feel:false};
async function phone(opt={},at=TEE(1)){
  const ctx=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'America/Los_Angeles',acceptDownloads:true,permissions:['geolocation'],geolocation:{latitude:at[0],longitude:at[1],accuracy:4}});
  await ctx.route(u=>!/^http:\/\/localhost/.test(u.href),r=>r.abort());
  await ctx.route(u=>u.hostname==='api.open-meteo.com'&&u.pathname==='/v1/forecast',r=>{wxAsked.push(r.request().url());r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({current:{temperature_2m:54.6,wind_speed_10m:12.2,wind_direction_10m:45,wind_gusts_10m:24}})})});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
  p.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED|ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text())});
  await p.addInitScript(`window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),30)}}});
    window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){window.__sr=this;window.__srN=(window.__srN||0)+1}abort(){window.__srOff=1}stop(){}};
    if(!localStorage.getItem('cg-seen-info')){(${seed.toString()})();${opt.fresh?'':`localStorage.setItem('cg-caddyopt',${JSON.stringify(JSON.stringify({...STATS,...(opt.opts||{})}))});`}}`);
  p.setDefaultTimeout(6000);await p.goto(URL);await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  const seen=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&!e.hidden&&e.getClientRects().length)},s),text=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.textContent:''},s),wait=ms=>p.waitForTimeout(ms);
  const tap=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.click(s);await wait(200)};
  const play=async()=>{await p.click('#tabs [data-go="play"]');await wait(400);await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='play')d.close()});await wait(100)};
  const go=async ll=>{await ctx.setGeolocation({latitude:ll[0],longitude:ll[1],accuracy:4});await wait(350)};
  const said=()=>p.evaluate(()=>window.__said),draft=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cr-draft2'))),opts=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cg-caddyopt')||'{}'));
  // what the phone "heard": handed to the app the way the browser's speech recognition would
  const say=async t=>{await p.evaluate(t=>{const r=Object.assign([{transcript:t}],{isFinal:true});window.__sr.onresult({resultIndex:0,results:[r]})},t);await wait(1500)};
  const cards=()=>p.evaluate(()=>[...document.querySelectorAll('#cdgame .gcard[data-g]')].map(e=>e.dataset.g));
  return{ctx,p,seen,text,wait,tap,play,go,said,draft,opts,say,cards};
}

console.log('YOUR GAME ON THE CADDY PAGE');
const A=await phone({fresh:true});await A.tap('#tabs [data-tab="caddy"]');
let C=await A.cards();
ok(!C.length&&await A.seen('#cdstart')&&await A.p.evaluate(()=>[...document.querySelectorAll('#cdstart [data-custset]')].map(b=>b.dataset.custset).join()==='simple,stats,all'),'a new player sees no extra numbers, only "Train your Caddy" with three setups: Keep it simple, Stats, Everything');
console.log('   start:',JSON.stringify({C,seen:await A.seen('#cdstart'),sets:await A.p.evaluate(()=>[...document.querySelectorAll('#cdstart [data-custset]')].map(b=>b.dataset.custset).join()),tips:(await A.text('#cdtips')).slice(0,200)}));
await A.p.evaluate(()=>document.querySelector('#cdgameh').scrollIntoView({block:'start'}));await A.wait(200);await A.p.screenshot({path:'shots/v35-caddy-start.png'});
await A.tap('#cdstart [data-custset="all"]');C=await A.cards();
ok(['grade','bylen','bounce','putts','weight','lie','shape','feel'].every(k=>C.includes(k))&&!C.includes('weather')&&!(await A.opts()).weather&&!(await A.opts()).listen,'"Everything" turns on every stat and the one-tap extras, but not weather or voice (they use location and the microphone)');
await A.tap('#cdcust');await A.tap('#custd [data-custset="simple"]');
ok(await A.p.evaluate(()=>document.querySelectorAll('#custd [data-cust]:checked').length===0&&document.querySelector('#custd [data-custset="simple"]').getAttribute('aria-pressed')==='true'),'"Keep it simple" in Customize turns every switch off');
await A.tap('#custd [data-custset="stats"]');await A.p.evaluate(()=>document.querySelector('#custd').close());await A.wait(250);C=await A.cards();
ok(['grade','bylen','bounce','putts','weight'].every(k=>C.includes(k))&&!C.includes('lie')&&!C.includes('shape')&&!C.includes('feel')&&!C.includes('weather'),'the Caddy page has a "Your game" section with the stats that need no extra taps ('+C.join(', ')+'); with the "Stats" setup the one-tap extras and weather stay off');
const g=k=>A.text(`#cdgame [data-g="${k}"]`);
ok(/Buzzz/.test(await g('grade'))&&await A.p.evaluate(()=>{const v=[...document.querySelectorAll('[data-g="grade"] .gbar em')].map(e=>+e.textContent);return v.length>=3&&v.every(x=>x>=0&&x<=100)&&v[0]>=v[1]}),'Consistency grade: each disc gets a grade from 0 to 100, the steadiest first');
ok(await A.p.evaluate(()=>{const T=[...document.querySelectorAll('[data-g="bylen"] .stat')].map(e=>e.textContent);return /^\+0\.4/.test(T[0])&&/^\+0\.6/.test(T[1])&&/^\+0\.9/.test(T[2])})&&/leak most on long holes/.test(await g('bylen')),'Scoring by hole length: short +0.4, medium +0.6, long +0.9 a hole, "your strokes leak most on long holes"');
ok(/\d+%/.test(await g('bounce'))&&/right after going over par/.test(await g('bounce')),'Bounce-back rate: a percentage, with how many chances it is based on');
ok(await A.p.evaluate(()=>{const T=[...document.querySelectorAll('[data-g="putts"] .stat')].map(e=>e.textContent);return /^75%/.test(T[0])&&/4 putts/.test(T[0])&&/^50%/.test(T[1])})&&/15 to 25′/.test(await g('putts')),'Putting by distance: circle 1 75% of 4, circle 2 50% of 2, and a bar for each distance band');
ok(/Same mold/.test(await g('weight'))&&/170 g/.test(await g('weight'))&&/Destroyer 170 flies \d+′ farther/.test(await g('weight')),'Weight and plastic: the 170 g Destroyer is compared with the 175 g one (same brand and flight numbers)');
ok(/Aim that far right/.test(await A.text('#cdtips')),'the drift tip on the Caddy page (there before this version) is still there: the Destroyer finishes left, so aim right');
await A.p.evaluate(()=>document.querySelector('#cdgameh').scrollIntoView({block:'start'}));await A.wait(200);
await A.p.screenshot({path:'shots/v35-your-game.png'});

console.log('CUSTOMIZE YOUR CADDY');
await A.tap('#cdcust');
ok(await A.p.evaluate(()=>document.querySelector('#custd').open)&&await A.p.evaluate(()=>document.querySelectorAll('#custd [data-cust]').length===13),'"Customize your Caddy" opens a page with 13 switches');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#custd h3')].map(e=>e.textContent).join('|')==='Quick setup|From what you already record|One more tap|From outside the app'),'a quick setup row, then three groups: from what you already record, one more tap, from outside the app');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#custd .cust')].every(e=>e.querySelector('details p')&&e.querySelector('details p').textContent.length>80&&/Uses:/.test(e.querySelector('details').textContent))),'every switch has a "How it works" explanation and says what it uses');
ok(await A.p.evaluate(()=>{const on=k=>document.querySelector(`[data-cust="${k}"]`).checked;return on('ovals')&&on('grade')&&on('aim')&&!on('lie')&&!on('shape')&&!on('feel')&&!on('weather')&&!on('listen')}),'the extras that add a tap, send your location or use the microphone start switched off');
ok(/rounded to about half a mile/.test(await A.text('#custd .cust:has([data-cust="weather"])'))&&/Google's servers/.test(await A.text('#custd .cust:has([data-cust="listen"])')),'weather says exactly what is sent (your location, rounded), and voice says where speech is turned into words');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#custd .custsw')].every(e=>e.getBoundingClientRect().height>=48)),'each switch row is at least 48 px tall');
await A.p.screenshot({path:'shots/v35-customize.png'});
await A.p.evaluate(()=>{document.querySelector('#custd .cust:has([data-cust="listen"]) details').open=true;document.querySelector('#custd .cust:has([data-cust="listen"])').scrollIntoView({block:'start'})});await A.wait(200);
ok(await A.p.evaluate(()=>document.querySelectorAll('#custd .vhelp li').length>=12),'the voice switch lists what you can say');
await A.p.screenshot({path:'shots/v35-customize-voice.png'});
for(const k of ['lie','shape','feel','weather'])await A.tap(`#custd [data-cust="${k}"]`);
await A.tap('#custd [data-cust="grade"]');
await A.tap('#custd .cact button');
C=await A.cards();
ok(['lie','shape','feel','weather'].every(k=>C.includes(k))&&!C.includes('grade'),'switching four on and one off changes the cards right away ('+C.join(', ')+')');
ok(/64%/.test(await g('lie'))&&/7 of 11/.test(await g('lie')),'Where your throws land: fairway hit rate for drives ('+(await g('lie')).slice(0,60)+')');
ok(/in trouble/.test(await g('lie'))&&/Destroyer/.test(await g('lie')),'and which discs end up OB or in water most');
ok(/Hyzer/.test(await g('shape'))&&/fly farthest/.test(await g('shape')),'Shot shape: average distance for each shape, and which flies farthest');
ok(/Headwind/.test(await g('weather'))&&/into a headwind/.test(await g('weather')),'Wind: average drive in calm, headwind and tailwind, "your drives … into a headwind"');
ok(/Good/.test(await g('feel'))&&/Off/.test(await g('feel'))&&/better than on rough days/.test(await g('feel')),'How you felt: score on good days against rough days');
await A.p.evaluate(()=>document.querySelector('[data-g="lie"]').scrollIntoView({block:'start'}));await A.wait(200);
await A.p.screenshot({path:'shots/v35-your-game-extras.png'});
await A.tap('#cdcust');await A.tap('#custd [data-cust="aim"]');await A.tap('#custd .cact button');
ok(/Aim that far/.test(await A.text('#cdtips')),'with Aim advice off, the older drift tip on the Caddy page stays (the switch is about advice while you play)');
await A.tap('#cdcust');await A.tap('#custd [data-cust="aim"]');await A.tap('#custd [data-cust="grade"]');await A.tap('#custd .cact button');

console.log('PLAYER CARD');
await A.tap('#cdcard');await A.wait(1200);
ok(await A.p.evaluate(()=>document.querySelector('#pcardd').open&&document.querySelector('#pcimg').naturalWidth===1080&&document.querySelector('#pcimg').naturalHeight===1350),'"My Player Card" makes a 1080 by 1350 picture and shows it');
const [dl]=await Promise.all([A.p.waitForEvent('download',{timeout:20000}),A.p.click('#pcshare')]);await dl.saveAs('shots/v35-player-card.png');
ok(fs.statSync('shots/v35-player-card.png').size>40000&&/dan-chain-gang-card\.png/.test(dl.suggestedFilename()),'Share or save hands over the picture as "dan-chain-gang-card.png"');
await A.p.evaluate(()=>document.querySelector('#pcardd').close());

console.log('LIVE WEATHER');
await A.play();await A.wait(1200);
ok(wxAsked.length>=1&&/latitude=39\.20&longitude=-119\.75&/.test(wxAsked[0])&&!/39\.20\d/.test(wxAsked[0]),'with live weather on, the app asks Open-Meteo once, with the location rounded to two decimals (about half a mile)');
ok(/12 mph from the northeast/.test(await A.text('#pnote'))&&/a headwind here/.test(await A.text('#pnote'))&&/55°F/.test(await A.text('#pnote'))&&/gusts 24/.test(await A.text('#pnote')),'the Play screen shows it: "12 mph from the northeast, gusts 24 · a headwind here · 55°F" (hole 1 runs north-east)');
await A.tap('#pnote [data-hear]');
ok(/Wind 12 miles an hour, a headwind\./.test((await A.said()).pop()),'the Caddy says the wind when it describes the hole');
ok(/Try the Buzzz/.test(await A.text('#pthrow .sug'))&&/aim 1[05]′ left/.test(await A.text('#pthrow .sug')),'the disc suggestion adds the aim advice: "Try the Buzzz … aim 15′ left" (it finishes right for this player)');
await A.p.screenshot({path:'shots/v35-play-weather.png'});
await A.tap('#pmore');await A.tap('#pmcust');await A.tap('#custd [data-cust="aim"]');await A.tap('#custd .cact button');await A.wait(300);
ok(/Try the Buzzz/.test(await A.text('#pthrow .sug'))&&!/aim 1[05]′/.test(await A.text('#pthrow .sug')),'with Aim advice switched off the suggestion is just the disc, no aim advice');
await A.tap('#pmore');await A.tap('#pmcust');await A.tap('#custd [data-cust="aim"]');await A.tap('#custd .cact button');await A.wait(300);

console.log('ONE MORE TAP: WHERE IT LANDED AND THE SHOT SHAPE');
await A.go([TEE(1)[0]+.0005,TEE(1)[1]+.0005]);await A.tap('#pmark');await A.p.waitForFunction(()=>JSON.parse(localStorage.getItem('cr-draft2')).throws.length===1,null,{timeout:25000});await A.wait(300);
let D=await A.draft();
ok(D.throws[0].wind&&D.throws[0].wind.s===12&&D.throws[0].wind.r==='head'&&D.throws[0].wind.f===55,'the marked throw is saved with the wind: 12 mph, a headwind, 55°F');
ok(await A.p.evaluate(()=>document.querySelectorAll('#pthrow .tags').length===2&&document.querySelectorAll('#pthrow [data-tag]').length===8),'under the throw: four landing buttons and four shape buttons');
ok(await A.p.evaluate(()=>[...document.querySelectorAll('#pthrow [data-tag]')].every(e=>e.getBoundingClientRect().height>=42)),'each at least 42 px tall');
await A.tap('#pthrow [data-tag="lie:rough"]');await A.tap('#pthrow [data-tag="shape:hyzer"]');
D=await A.draft();
ok(D.throws[0].lie==='rough'&&D.throws[0].shape==='hyzer'&&await A.p.evaluate(()=>document.querySelector('[data-tag="lie:rough"]').getAttribute('aria-pressed')==='true'),'one tap each tags the throw: rough, hyzer');
await A.p.evaluate(()=>document.querySelector('#pthrow .tags').scrollIntoView({block:'center'}));await A.wait(150);
await A.p.screenshot({path:'shots/v35-play-tags.png'});
await A.tap('#pthrow [data-tag="lie:rough"]');
ok(!(await A.draft()).throws[0].lie,'tapping the same button again clears it');

console.log('VOICE COMMANDS');
ok(!(await A.seen('#pear')),'no microphone button while voice commands are off');
await A.tap('#pmore');await A.tap('#pmcust');await A.tap('#custd [data-cust="listen"]');await A.tap('#custd .cact button');await A.wait(300);
ok(await A.seen('#pear')&&/Listening/.test(await A.text('#pear'))&&await A.p.evaluate(()=>window.__srN>=1),'switched on from ☰ More: the Play screen starts listening and shows "🎙 Listening"');
await A.tap('#pear');
ok(/What can I say/.test(await A.text('#pmores'))&&await A.p.evaluate(()=>document.querySelectorAll('#pmores .vhelp li').length>=12),'tapping the microphone shows "What can I say?"');
await A.tap('#pmclose');
let n0=(await A.draft()).throws.length,s0=(await A.said()).length;
await A.say('landed here');
ok((await A.draft()).throws.length===n0&&(await A.said()).length===s0,'without the word "Caddy" nothing happens');
await A.go([TEE(1)[0]+.0005,TEE(1)[1]+.0006]);
await A.say('Caddy, my disc landed here with my Buzzz in the rough');
await A.p.waitForFunction(n=>JSON.parse(localStorage.getItem('cr-draft2')).throws.length===n+1,n0,{timeout:25000});await A.wait(300);
D=await A.draft();let T=D.throws[D.throws.length-1];
ok(T.disc==='Buzzz'&&T.lie==='rough'&&T.n===2,'"Caddy, my disc landed here with my Buzzz in the rough" marks throw 2 with the Buzzz, tagged rough');
ok(/Marking your throw with the Buzzz/.test((await A.said()).join('|')),'and the Caddy answers "Marking your throw with the Buzzz"');
await A.say('caddy undo');
ok((await A.draft()).throws.length===n0&&/Took it back/.test((await A.said()).pop()),'"Caddy, undo" takes it back');
await A.say('caddie I got a four');
D=await A.draft();
ok(D.players[0].scores[0]===4&&/4, bogey/.test((await A.said()).join('|')),'"Caddy, I got a four" sets the score: "4, bogey"');
await A.say('caddy how am I doing');
ok(/You are 1 over through 1/.test((await A.said()).pop()),'"Caddy, how am I doing" → "You are 1 over through 1"');
await A.say('caddy where is the next tee');
ok(/Head \w+ about \d+ feet to the hole 2 tee/.test((await A.said()).pop()),'"Caddy, where is the next tee" gives the direction and distance');
await A.say('caddy weather');
ok(/Wind 12 miles an hour from the northeast, 55 degrees/.test((await A.said()).pop()),'"Caddy, weather" reads the wind and temperature');
await A.say('caddy what should I throw');
ok(/Try the|inside the circle|three measured/.test((await A.said()).pop()),'"Caddy, what should I throw" answers with a disc');
await A.say('caddy sing me a song');
ok(/did not get that/.test((await A.said()).pop())&&/did not understand/.test(await A.text('#pmsg')),'something it does not know: "Sorry, I did not get that"');
await A.p.evaluate(()=>document.querySelector('#pear').scrollIntoView({block:'center'}));await A.wait(200);
await A.p.screenshot({path:'shots/v35-play-voice.png'});

console.log('HOW YOU FELT');
await A.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));d.players[0].scores=Array(18).fill(3);localStorage.setItem('cr-draft2',JSON.stringify(d))});
const B=await phone({opts:{feel:true}});await B.p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cr-draft2'));d.players[0].scores=Array(18).fill(3);localStorage.setItem('cr-draft2',JSON.stringify(d))});await B.p.reload();await B.wait(600);await B.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await B.play();await B.p.evaluate(()=>document.querySelector('#pstrip [data-go="17"]').click());await B.wait(300);await B.tap('#pnext');
ok(await B.seen('#pfin .feel')&&await B.p.evaluate(()=>document.querySelectorAll('#pfin [data-feel]').length===5),'the round summary asks "How did you feel today?" with five faces');
await B.tap('#pfin [data-feel="5"]');
ok((await B.draft()).feel===5,'one tap saves it on the round');
await B.p.screenshot({path:'shots/v35-feel.png'});
await B.tap('#pfsave');await B.wait(900);
ok(await B.p.evaluate(()=>{const R=JSON.parse(localStorage.getItem('cr-rounds2'));return R[R.length-1].feel===5}),'the saved round carries how you felt');

console.log('FIELD: TAP A LANDING SPOT, LANDING OVALS');
const Fd=await phone();await Fd.tap('#fieldb');
await Fd.tap('.fdpast [data-fdopen]');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('.fdwrap #fdchart .fdpt').length===8),'in a session wrap-up, all 8 landing dots can be tapped');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('.fdwrap #fdchart ellipse.fdoval').length===2),'two landing ovals: Destroyer and Buzzz (three or more throws each)');
await Fd.p.evaluate(()=>{const e=document.querySelector('.fdwrap #fdchart .fdpt');e.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await Fd.wait(250);
const det=await Fd.text('.fdwrap .fddet');
ok(/′/.test(det)&&/(left of|right of|On) the target line/.test(det)&&/from the target/.test(det)&&/longest of 8 this session/.test(det)&&/Backhand/.test(det)&&/GPS within about 6′/.test(det),'tapping a dot shows that throw: disc, distance, set, left or right of the target line, feet from the target, rank, time and GPS accuracy');
await Fd.p.evaluate(()=>document.querySelector('.fdwrap .fddet').scrollIntoView({block:'center'}));await Fd.wait(200);
await Fd.p.screenshot({path:'shots/v35-field-dot.png'});
const before=await Fd.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-field')).reduce((a,S)=>a+S.throws.length,0));
await Fd.tap('.fddet [data-fdundo]');
ok(await Fd.p.evaluate(()=>JSON.parse(localStorage.getItem('cg-field')).reduce((a,S)=>a+S.throws.length,0))===before-1,'the bin on the detail card removes a mis-marked throw');

console.log('FIELD: THE TRAINING DASHBOARD');
await Fd.tap('.fdwrap [data-fd="dash"]');
ok(await Fd.seen('.fddash')&&/Shot training dashboard/.test(await Fd.text('.fddash h3')),'the wrap-up opens the Shot training dashboard');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('#fddchart .fdpt').length===23&&document.querySelectorAll('#fddchart ellipse.fdoval').length===3&&document.querySelectorAll('.fdleg span').length===3),'Where they land: all 23 throws from 3 sessions on one picture, an oval for each of the 3 discs, and a legend naming the discs');
ok(/On average you finish \d+′ left of your line/.test(await Fd.text('.fddash'))&&await Fd.p.evaluate(()=>document.querySelectorAll('.fddash svg[aria-label^="How many throws"] rect').length>=3),'Left or right: a bar chart of misses in 10-foot steps, and "on average you finish N′ left of your line"');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('.fdgauge').length===2&&/inside C1/.test(document.querySelector('.fdgauges').textContent)&&/inside C2/.test(document.querySelector('.fdgauges').textContent)),'Hitting the target: gauges for inside C1 and inside C2');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('.fddash svg[aria-label^="Landing zones"] rect').length>=6),'Landing zones: the field in 25-foot squares, darker where more discs land');
ok(await Fd.p.evaluate(()=>!!document.querySelector('.fddash svg[aria-label^="How far each disc"]')),'Distance ladder from field throws');
await Fd.p.screenshot({path:'shots/v35-dash-top.png'});
await Fd.p.screenshot({path:'shots/v35-dash-full.png',fullPage:false});
for(const [sel,name] of [['.fddash svg[aria-label^="How many throws"]','v35-dash-miss.png'],['.fddash svg[aria-label^="Landing zones"]','v35-dash-zones.png']]){await Fd.p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center'}),sel);await Fd.wait(200);await Fd.p.screenshot({path:'shots/'+name})}
await Fd.p.evaluate(()=>{const e=document.querySelector('#fddchart .fdpt');e.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await Fd.wait(250);
ok(/this session/.test(await Fd.text('.fddash .fddet'))&&/(Mon|Tue|Wed|Thu|Fri|Sat|Sun),/.test(await Fd.text('.fddash .fddet')),'tapping a dot on the dashboard shows the throw and which day it was');
await Fd.p.selectOption('#fdddisc','Buzzz');await Fd.wait(250);
ok(await Fd.p.evaluate(()=>document.querySelectorAll('#fddchart .fdpt').length===9&&document.querySelectorAll('.fdleg span').length===1),'picking one disc shows only its 9 throws');
await Fd.p.selectOption('#fdddisc','*');await Fd.tap('[data-fdlast="1"]');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('#fddchart .fdpt').length===7),'"Last" shows only the newest session (7 throws after the one that was removed)');
await Fd.tap('[data-fdlast="0"]');
await Fd.p.evaluate(S=>localStorage.setItem('cg-caddyopt',JSON.stringify({...S,ovals:false})),STATS);await Fd.tap('[data-fdlast="5"]');
ok(await Fd.p.evaluate(()=>document.querySelectorAll('#fddchart ellipse.fdoval').length===0),'with Landing ovals switched off, the ovals are not drawn');
await Fd.p.evaluate(S=>localStorage.setItem('cg-caddyopt',JSON.stringify(S)),STATS);

console.log('TREND FORECAST');
await Fd.tap('.fddash [data-fd="trend"]');
ok(await Fd.seen('.fdfore')&&/At this pace your average gains about \d+′ by \w+/.test(await Fd.text('.fdfore'))&&/straight line through 3 sessions/.test(await Fd.text('.fdfore')),'Compare sessions adds a forecast: "At this pace your average gains about N′ by <month>" ('+(await Fd.text('.fdfore')).slice(0,80)+')');
await Fd.p.screenshot({path:'shots/v35-forecast.png'});

console.log('PRIVATE MARKS AND NOTES STAY ON THE PHONE');
const P=await phone();await P.p.click('#editc');await P.wait(300);await P.p.click('#cshare');await P.wait(300);
ok(/Your throws, scores and stats stay on your phone/.test(await P.text('#cshpriv')),'Share course says: the course map only, your throws, scores and stats stay on your phone');
const [cf]=await Promise.all([P.p.waitForEvent('download',{timeout:20000}),P.p.click('#cshfile')]);const body=JSON.parse(fs.readFileSync(await cf.path(),'utf8')),raw=JSON.stringify(body);
ok(body.course.marks[1].length===1&&body.course.marks[1][0].txt==='pass right'&&!/where I park my bag/.test(raw),'the shared course carries the public mark and leaves out the one kept "just for me"');
ok(body.course.notes[3]==='Public note'&&!body.course.notes[4]&&!/My secret line/.test(raw),'a hole note kept "just for me" is left out, the other note goes along');
ok(!/"throws"|"scores"|"wind"|"feel"|"lie"|Destroyer|Dan/.test(raw)&&!/noteMe|"me"/.test(raw),'no throws, scores, weather, discs or names are in the shared course');
await P.p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await P.play();await P.tap('#pmarks');
ok(await P.seen('#mkme')&&/just for me/.test(await P.text('.mklist')),'the mark sheet has a "🔒 Just for me" tick, and shows which saved marks are private');
await P.tap('#mkme');await P.tap('[data-mksave]');await P.p.waitForFunction(()=>!document.querySelector('[data-mksave][disabled]'),null,{timeout:30000});await P.wait(200);
ok(await P.p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('cg-courses')).jl;return c.marks[1].length===3&&c.marks[1][2].me===true}),'a new mark saved with the tick is private');

console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');
console.log(fails||errs.length?`\n${fails} FAILED`:'\nALL CHECKS PASSED');
await b.close();process.exit(fails||errs.length?1:0);
