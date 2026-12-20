// Chain Gang app code. Loaded by index.html at the end of the page, after every element it uses exists.
{
// DONATION LINK: paste your Ko-fi, Buy Me a Coffee or GitHub Sponsors link here.
// While it's empty, the app shows no donation ask at all.
const DONATE_URL="";
// THE APP'S WEB ADDRESS: invite codes point here, so a friend's camera opens Chain Gang. Change it if you host elsewhere.
const APP_URL="https://chaingang.danalytics.tech/";
// THE MAKER'S MARK ON THE BAG: "patch" sews a small "Powered by DANalytics" label on the bag in the Caddy. "" leaves the bag plain.
const BAG_MARK="patch";
// SHARED COURSE LIBRARY, two ways to run it:
// LIBRARY_FILE (on now): the library is plain files on this site. data/library.json is the list, data/library/<id>.json is one course.
//   "Share with everyone" sends a course through a Netlify form to the person who looks after the library, who adds the good ones to those files.
// LIBRARY_API: set this to "/api" once the Netlify functions and the Neon database are connected. It then takes over from the files.
// With both empty, the app never contacts a server about courses and the library buttons stay hidden.
const LIBRARY_API="";
const LIBRARY_FILE="data/library.json";
const LIB_ON=!!(LIBRARY_API||LIBRARY_FILE);
const libURL=id=>LIBRARY_API?LIBRARY_API+"/courses?id="+id:LIBRARY_FILE.replace(/\.json$/,"/"+id+".json");
// GOOGLE DRIVE BACKUP: paste your Google "OAuth client ID" here (it ends in .apps.googleusercontent.com).
// It is not a password and is safe in public code. While it's empty, the app never talks to Google.
const GOOGLE_CLIENT_ID="";
// USAGE COUNTS (GoatCounter): paste your GoatCounter site code here, the "yourcode" part of yourcode.goatcounter.com.
// While it's empty, the app counts nothing and never contacts GoatCounter.
const COUNT_CODE="danalytics";
// Built-in courses. Everything here is just the starting point: once the app runs, courses live in
// browser storage ("cg-courses") so you can edit them, add tee/basket spots, notes and photos.
// Tee and basket spots for Stadium: walked and marked in the app in Dec 2026 (every tee, and a basket on every hole).
// [lat, lon, elevation ft from the phone]. Baskets of holes with A/B/C/D positions are in STADIUM_POS below.
// Hole 11 keeps its older tee spot from a GPS-tagged photo.
const STADIUM_GPS={
  1:{tee:[39.1954811,-119.6839346,4823.7]},
  2:{tee:[39.1958372,-119.6850846,4827.9],basket:[39.1967535,-119.6839276,4833.4]},
  3:{tee:[39.197605,-119.6837656,4840.9]},
  4:{tee:[39.1982435,-119.6848721,4857.6]},
  5:{tee:[39.198905,-119.6857617,4863]},
  6:{tee:[39.1988644,-119.6872333,4828.5]},
  7:{tee:[39.1984582,-119.6869473,4831]},
  8:{tee:[39.197104,-119.6862909,4812.8]},
  9:{tee:[39.1976112,-119.6855705,4826.3]},
  10:{tee:[39.1984552,-119.6869329,4825.9]},
  11:{tee:[39.1978402,-119.6849329,4842.5]},
  12:{tee:[39.1970978,-119.6845939,4828.8],basket:[39.1970386,-119.6852188,4804.7]},
  13:{tee:[39.1966889,-119.6849338,4819.1]},
  14:{tee:[39.1969407,-119.6865814,4798.5],basket:[39.1961189,-119.6870634,4802]},
  15:{tee:[39.1960236,-119.6865773,4833.5],basket:[39.1967721,-119.6860519,4855.6]},
  16:{tee:[39.1964958,-119.685966,4846.9],basket:[39.195575,-119.6859777,4845.4]},
  17:{tee:[39.195137,-119.6860359,4845],basket:[39.1950351,-119.6852619,4877]},
  18:{tee:[39.1955242,-119.6852292,4861.9],basket:[39.194399,-119.6843915,4854.5]}
};
// The spots Stadium shipped with before that walk. Only used once, to tell a spot the app put there from one a player marked.
const STADIUM_OLD={tee:{1:[39.1955018,-119.6839134],3:[39.1975781,-119.6837398],4:[39.1982012,-119.6848407],5:[39.1988751,-119.6857516],6:[39.1988274,-119.6872157],7:[39.1984659,-119.6869721],8:[39.1970792,-119.6863302],9:[39.1976154,-119.6855823],10:[39.1984493,-119.6869035],11:[39.1978402,-119.6849329],13:[39.1966452,-119.6849498]},
  basket:{3:[39.1980799,-119.6844193],4:[39.1986624,-119.685945],5:[39.1991617,-119.68674],6:[39.198076,-119.6873554],9:[39.1982149,-119.6865639],10:[39.1979305,-119.6852616],11:[39.1973999,-119.6840561],12:[39.1970273,-119.6852282],13:[39.1964364,-119.6855775]}};
const PCOL=["var(--p0)","var(--p1)","var(--p2)","var(--p3)"];
// Basket positions (A/B/C/D) read off the Carson Ridge tee signs, Dec 2026: distance, par (blue
// "intermediate" row) and elevation change from the tee to that basket. basket = GPS, marked at the basket in the app.
// lastPos = where the screw on each sign pointed that day.
// par = blue "intermediate" row, par2 = black "advanced" row (only stored when it differs)
const P=(id,ft,par,elev,basket,par2)=>({id,ft,par,...(par2!=null&&par2!==par?{par2}:{}),...(elev!=null?{elev}:{}),...(basket?{basket}:{})});
const SG=STADIUM_GPS;
const STADIUM_POS={
  1:[P("A",245,3,null,[39.1955269,-119.6847621,4832.3]),P("B",290,3)],
  3:[P("A",177,3,7),P("B",256,3,12,[39.1981094,-119.6844277,4851.7]),P("C",280,3,15)],
  4:[P("A",270,3,-7),P("B",306,3,-9),P("C",366,3,-12,[39.1986682,-119.6860214,4843.4])],
  5:[P("A",275,3,-13),P("B",316,3,-17,[39.1991543,-119.6867675,4848.3]),P("C",461,4,null,null,3)],
  6:[P("A",234,3,-27),P("B",287,3,-20,[39.1980834,-119.6873781,4817.7]),P("C",367,4,-25,null,3)],
  7:[P("A",420,3,-48),P("B",432,3,-37,[39.1973484,-119.6864834,4785.4]),P("C",584,5,-59,null,4)],
  8:[P("A",215,3,4),P("B",265,3,9),P("C",325,3,15,[39.1974264,-119.6852165,4820.5]),P("D",350,4,18,null,3)],
  9:[P("A",262,3,-9),P("B",305,3,-28),P("C",365,3,-13,[39.198209,-119.6865774,4813])],
  10:[P("A",355,4,0,null,3),P("B",420,4,16,null,3),P("C",503,4,27,null,3),P("D",527,5,31,[39.1979841,-119.6854492,4859.6],4)],
  11:[P("A",295,3,-21),P("B",297,3,-21,[39.1973786,-119.6840128,4840.5])],
  13:[P("A",200,3,23,[39.1964595,-119.6856071,4840.2]),P("B",217,3,22),P("C",240,3,6)]
};
// Hill profiles for the spots above (heights along the line from tee to basket), looked up when they were marked.
const STADIUM_ELEV={"2":{"tee":[39.1958372,-119.6850846],"basket":[39.1967535,-119.6839276],"profile":[4898.3,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4891.7,4904.9,4904.9],"src":"open-meteo"},"12":{"tee":[39.1971029,-119.6845786],"basket":[39.1970563,-119.6851787],"profile":[4895,4895,4895,4895,4895,4895,4895,4895,4895,4868.8,4868.8,4868.8,4868.8],"src":"open-meteo"},"14":{"tee":[39.1969407,-119.6865814],"basket":[39.1961425,-119.6870301],"profile":[4855.6,4855.6,4855.6,4836,4836,4816.3,4816.3,4816.3,4816.3,4816.3,4816.3,4816.3,4816.3],"src":"open-meteo"},"15":{"tee":[39.1960236,-119.6865773],"basket":[39.1967721,-119.6860519],"profile":[4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4855.6,4855.6],"src":"open-meteo"},"16":{"tee":[39.1965148,-119.6859829],"basket":[39.1955819,-119.6859835],"profile":[4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4865.5,4885.2,4885.2,4885.2,4885.2],"src":"open-meteo"},"17":{"tee":[39.195137,-119.6860359],"basket":[39.1950351,-119.6852619],"profile":[4885.2,4885.2,4885.2,4885.2,4908.1,4908.1,4908.1,4908.1,4908.1,4908.1,4908.1,4908.1,4908.1],"src":"open-meteo"},"18":{"tee":[39.1955151,-119.685285],"basket":[39.1943596,-119.6843277],"profile":[4908.1,4908.1,4908.1,4908.1,4901.6,4901.6,4931.1,4931.1,4931.1,4931.1,4931.1,4931.1,4931.1],"src":"open-meteo"},"1A":{"tee":[39.1954811,-119.6839346],"basket":[39.1955269,-119.6847621],"profile":[4895,4895,4895,4895,4901.6,4901.6,4901.6,4901.6,4901.6,4901.6,4901.6,4901.6,4901.6],"src":"open-meteo"},"3B":{"tee":[39.197605,-119.6837656],"basket":[39.1980799,-119.6844193],"profile":[4918,4918,4918,4918,4918,4918,4918,4918,4921.3,4921.3,4921.3,4921.3,4921.3],"src":"open-meteo"},"4C":{"tee":[39.1982435,-119.6848721],"basket":[39.1986624,-119.685945],"profile":[4921.3,4921.3,4898.3,4924.5,4924.5,4924.5,4924.5,4924.5,4924.5,4924.5,4924.5,4911.4,4911.4],"src":"open-meteo"},"5B":{"tee":[39.198905,-119.6857617],"basket":[39.1991543,-119.6867675],"profile":[4924.5,4911.4,4911.4,4911.4,4911.4,4911.4,4911.4,4911.4,4911.4,4911.4,4911.4,4881.9,4881.9],"src":"open-meteo"},"6B":{"tee":[39.1988644,-119.6872333],"basket":[39.198076,-119.6873554],"profile":[4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4862.2,4862.2,4862.2,4862.2],"src":"open-meteo"},"7B":{"tee":[39.1984582,-119.6869473],"basket":[39.1973484,-119.6864834],"profile":[4892.5,4889.2,4885.8,4881.4,4876.1,4870.9,4864.8,4858.3,4854.9,4857.3,4853.9,4846.9,4844],"src":"usgs"},"8C":{"tee":[39.1971151,-119.6863419],"basket":[39.1974482,-119.6852347],"profile":[4855.6,4855.6,4855.6,4855.6,4855.6,4855.6,4868.8,4868.8,4868.8,4868.8,4868.8,4868.8,4868.8],"src":"open-meteo"},"9C":{"tee":[39.1976112,-119.6855705],"basket":[39.1982149,-119.6865639],"profile":[4898.3,4898.3,4898.3,4898.3,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9,4881.9],"src":"open-meteo"},"10D":{"tee":[39.1984552,-119.6869329],"basket":[39.1979841,-119.6854492],"profile":[4881.9,4881.9,4881.9,4911.4,4881.9,4881.9,4881.9,4881.9,4881.9,4898.3,4898.3,4898.3,4898.3],"src":"open-meteo"},"13A":{"tee":[39.1966452,-119.6849498],"basket":[39.1964323,-119.6855869],"profile":[4881.9,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3,4898.3],"src":"open-meteo"}};
const STADIUM_LAST={1:"A",3:"B",4:"C",5:"B",6:"B",7:"B",8:"C",9:"C",10:"D",11:"B",13:"A"};
const STADIUM_TEE_ELEV={1:4901,3:4911,4:4927,5:4933,6:4898,8:4883,9:4891,10:4893,11:4917,13:4883};
const BUILTIN={
  stadium:{name:"Carson Ridge: Stadium",builtin:true,rev:2,par:[3,4,3,3,3,3,3,3,3,4,3,3,3,3,3,3,3,5],ft:[251,564,171,306,271,287,411,267,288,512,294,191,238,224,243,371,216,314],gps:STADIUM_GPS,notes:{},pos:STADIUM_POS,lastPos:STADIUM_LAST,teeElev:STADIUM_TEE_ELEV,elev:STADIUM_ELEV},
  pony:{name:"Carson Ridge: Pony Express",builtin:true,par:[3,3,3,3,3,3,3,3,3],ft:[150,114,182,134,85,163,271,179,134],gps:{},notes:{}}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const fmt=r=>{r=Math.round(r*10)/10;return r===0?"E":(r>0?"+"+r:String(r))};
const cls=r=>r<0?"under":r>0?"over":"";
const sum=a=>a.reduce((x,y)=>x+y,0);
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// ---------- Usage counts: how many people use Chain Gang, without knowing who ----------
// A count is one tiny web request to GoatCounter that carries a name like "round-saved" and nothing else from the app:
// no player names, scores, courses, places or ids. GoatCounter sees only what every website sees (the phone's internet
// address and browser type), keeps no cookie, and turns that into "about how many phones" without storing who.
// Opening the app is counted like a page visit ("/app", or "/installed" from the home screen icon) so GoatCounter can show
// where new players came from (Facebook, a text...). Everything else is an "event".
// Out on the course there is often no signal: a count made then waits here (just the names, at most 40) and goes once the
// phone is back online. A player can switch counting off under Privacy, and phones that ask websites not to track
// (Global Privacy Control) are never counted.
const COUNT_MAX=40;
const countOn=()=>!!COUNT_CODE&&ls.get("cg-count",true)!==false&&!navigator.globalPrivacyControl&&/^https?:$/.test(location.protocol);
function countQueue(item){const Q=ls.get("cg-countq",[]);if(Q.length<COUNT_MAX){Q.push(item);ls.set("cg-countq",Q)}}
function countSend(item){ // item = [name, is it an event, how many tries so far]
  const [name,ev,tries=0]=item,q=new URLSearchParams({p:name});
  if(ev){q.set("e","true");q.set("t",name)}
  // where a first visit came from: only the other site's address (like facebook.com), never a full link
  else if(!tries&&document.referrer){try{const r=new URL(document.referrer);if(r.origin!==location.origin)q.set("r",r.origin)}catch{}}
  if(navigator.webdriver)q.set("b","153"); // a robot browser (like our tests): GoatCounter files it as a bot and leaves it out
  q.set("rnd",Math.random().toString(36).slice(2,8)); // so no phone or proxy answers from an old copy
  const img=new Image();img.referrerPolicy="no-referrer";
  // a weak bar of signal can say "online" and still fail: keep it for later, but give up after 3 tries (an ad blocker, say)
  img.onerror=()=>{if(tries<2&&countOn())countQueue([name,ev,tries+1])};
  img.src=`https://${COUNT_CODE}.goatcounter.com/count?${q}`;
}
function count(name,ev=true){if(!countOn())return;if(navigator.onLine)countSend([name,ev]);else countQueue([name,ev])}
function countFlush(){
  const Q=ls.get("cg-countq",[]);if(!Q.length)return;
  if(!countOn()){ls.set("cg-countq",[]);return}
  if(!navigator.onLine)return;
  ls.set("cg-countq",[]);Q.forEach((it,i)=>setTimeout(()=>countSend(it),i*250));
}
addEventListener("online",countFlush);
// Courses: start from the built-ins, then layer on whatever is saved on this phone
let COURSES=ls.get("cg-courses",null)||{};
for(const [k,c] of Object.entries(BUILTIN))if(!COURSES[k])COURSES[k]=JSON.parse(JSON.stringify(c));
// Phones that saved Stadium before basket positions existed get them now (their own edits stay)
for(const [k,b] of Object.entries(BUILTIN)){const c=COURSES[k];if(b.pos&&!c.pos){
  c.pos=JSON.parse(JSON.stringify(b.pos));c.lastPos={...b.lastPos,...(c.lastPos||{})};c.teeElev={...b.teeElev,...(c.teeElev||{})};
  for(const h of Object.keys(b.pos))if(c.gps[h]&&c.gps[h].basket&&b.gps[h]&&String(c.gps[h].basket)===String(b.gps[h].basket))delete c.gps[h].basket}}
for(const [k,b] of Object.entries(BUILTIN)){const c=COURSES[k];if(b.pos&&c.pos&&!c.levelsSeeded){c.levelsSeeded=1;
  for(const [h,L] of Object.entries(b.pos))for(const q of L){const m=(c.pos[h]||[]).find(x=>x.id===q.id);if(m&&q.par2!=null&&m.par2==null)m.par2=q.par2}}}
// Stadium was walked again in Dec 2026. BUILTIN.stadium.rev says which set of spots this is. A phone that already holds
// Stadium gets the new spots once, and only where its spot is still the one the app shipped with (or it has none), so a
// spot a player marked themselves stays. One exception: a tee marked within 40 ft of its own basket is a slip and is replaced.
{const b=BUILTIN.stadium,c=COURSES.stadium;if(c&&(c.rev||1)<b.rev){
  const O=STADIUM_OLD,same=(a,o)=>!!(a&&o&&Math.abs(a[0]-o[0])<2e-6&&Math.abs(a[1]-o[1])<2e-6),
    close=(a,o)=>Math.hypot((a[0]-o[0])*364000,(a[1]-o[1])*282000)<40;
  c.gps=c.gps||{};c.pos=c.pos||{};
  for(const [h,L] of Object.entries(b.pos))for(const q of L){if(!q.basket)continue;
    const m=(c.pos[h]||[]).find(x=>x.id===q.id);if(m&&(!m.basket||same(m.basket,O.basket[h])))m.basket=q.basket.slice()}
  for(const [h,n] of Object.entries(b.gps)){const g=c.gps[h]=c.gps[h]||{},L=c.pos[h]&&c.pos[h].length?c.pos[h]:null;
    if(L&&g.basket&&same(g.basket,O.basket[h]))delete g.basket; // left over from before positions existed
    if(n.basket&&!L&&(!g.basket||same(g.basket,O.basket[h])))g.basket=n.basket.slice();
    const bs=L?L.map(q=>q.basket).filter(Boolean):g.basket?[g.basket]:[];
    if(n.tee&&(!g.tee||same(g.tee,O.tee[h])||bs.some(k=>close(g.tee,k))))g.tee=n.tee.slice()}
  if(c.par[17]===3)c.par[17]=b.par[17];
  c.elev=c.elev||{};for(const [k,e] of Object.entries(b.elev))if(!c.elev[k]||!c.elev[k].profile)c.elev[k]=JSON.parse(JSON.stringify(e));
  c.rev=b.rev}}
for(const c of Object.values(COURSES)){c.gps=c.gps||{};c.notes=c.notes||{};c.ft=c.ft||c.par.map(()=>0);c.pos=c.pos||{};c.lastPos=c.lastPos||{};c.teeElev=c.teeElev||{}}
const saveCourses=()=>ls.set("cg-courses",COURSES);
const courseLabel=c=>`${c.name} (${c.par.length})`;
const gpsOf=k=>(COURSES[k]&&COURSES[k].gps)||{};
const parOf=k=>COURSES[k]?sum(COURSES[k].par):0;
// ---- Basket positions: the hole as it's set up today ----
const posList=(c,h)=>c&&c.pos&&c.pos[h]&&c.pos[h].length?c.pos[h]:null;
function activePos(h){const c=COURSES[draft.course],L=posList(c,h);if(!L)return null;
  const id=(draft.pos||{})[h]||c.lastPos[h]||L[0].id;return L.find(p=>p.id===id)||L[0]}
// Par level: "int" (intermediate) or "adv" (advanced). Courses that only list one par ignore it.
const hasLevels=c=>Object.values(c.pos||{}).some(L=>L.some(q=>q.par2!=null))||(c.par2||[]).some(v=>v!=null);
const level=()=>hasLevels(COURSES[draft.course])?(draft.level||ls.get("cg-level","int")):"int";
function hp(i){ // everything about hole i (0-based) for today's basket position
  const c=COURSES[draft.course],h=i+1,p=activePos(h),g=c.gps[h]||{},adv=level()==="adv";
  const par=p?(adv&&p.par2!=null?p.par2:p.par):(adv&&c.par2&&c.par2[i]!=null?c.par2[i]:c.par[i]);
  return{par,ft:p?(p.ft||0):(c.ft[i]||0),tee:g.tee,basket:p?p.basket:g.basket,pos:p,list:posList(c,h)};
}
const curPars=()=>COURSES[draft.course].par.map((_,i)=>hp(i).par);
function effGps(){const c=COURSES[draft.course],o={};
  c.par.forEach((_,i)=>{const x=hp(i);if(x.tee||x.basket)o[i+1]={tee:x.tee,basket:x.basket}});return o}
function setPos(h,id){const c=COURSES[draft.course];draft.pos=draft.pos||{};draft.pos[h]=id;c.lastPos[h]=id;saveCourses();saveDraft()}
// ---- Which holes you're playing, and where you start ----
// draft.holes = list of hole indexes (null = every hole). draft.start = the hole you tee off on first.
function played(){const n=COURSES[draft.course].par.length;const h=(draft.holes||[]).filter(i=>i<n);return h.length?h:[...Array(n).keys()]}
function playOrder(){const h=played().slice().sort((a,b)=>a-b),k=Math.max(0,h.indexOf(draft.start??h[0]));return h.slice(k).concat(h.slice(0,k))}
const draftKey=()=>{const n=COURSES[draft.course].par.length,h=played();return h.length===n?"all":h.slice().sort((a,b)=>a-b).join("-")};
// Rounds only compare with rounds on the same holes. A round saved before the course grew (18 pars on a course that now has 22)
// counts as "holes 1 to 18", so it still lines up with a round on those 18 today and never with a full 22.
const layoutKey=r=>{if(r.holes)return r.holes.join("-");const c=COURSES[r.course],n=(r.par||[]).length;return c&&n&&n<c.par.length?[...Array(n).keys()].join("-"):"all"};
function holesLabel(){const n=COURSES[draft.course].par.length,h=played().slice().sort((a,b)=>a-b);
  if(h.length===n)return `All ${n}`;const half=Math.ceil(n/2);
  if(n>18&&h.length===18&&h[17]===17)return "Holes 1 to 18";
  if(h.length===half&&h[0]===0&&h[h.length-1]===half-1)return "Front "+half;
  if(h.length===n-half&&h[0]===half)return "Back "+(n-half);return h.length+" holes"}
// Each saved round keeps its own pars, so editing a course later never rewrites old scores
const parsOf=r=>r.par||(COURSES[r.course]&&COURSES[r.course].par)||[];

const blank=(course,players)=>({course,date:today(),notes:"",throws:[],gid:Date.now().toString(36),st:{},gone:[],level:ls.get("cg-level","int"),players:players.map(p=>({name:p.name,scores:[]}))});
let draft=ls.get("cr-draft2",null)||blank("stadium",[{name:"Player 1"}]);
let rounds=[],coll=null;
let sel=null,wholeCourse=false,me=null,watchId=null; // selected hole index, map mode, my GPS position
let selSaved=null,mapAt=0;
// Coming back to a round in progress: start on the hole we were on, not the first one with a missing score
{const S=ls.get("cg-sel",null);if(S&&S.g===(draft.gid||"")&&Number.isInteger(S.s)&&(draft.players.some(p=>(p.scores||[]).some(Boolean))||(draft.throws||[]).length))sel=S.s}

// Older single-player rounds become one-player rounds
const norm=r=>r&&(r.players?r:r.scores?{...r,players:[{name:"Dan",scores:r.scores}]}:null);
const chrono=rs=>rs.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.saved-b.saved);
const relOf=(r,p)=>sum(p.scores)-sum(parsOf(r));

function avgBefore(name,course,beforeIdx,list,lk="all"){ // mean of last 5 rounds before a point in time, same holes
  const rs=list.slice(0,beforeIdx).filter(r=>r.course===course&&layoutKey(r)===lk).map(r=>{const p=r.players.find(q=>q.name===name);return p?relOf(r,p):null}).filter(v=>v!==null).slice(-5);
  return rs.length?sum(rs)/rs.length:null;
}
function strokes(names,course,idx,list,lk="all"){
  const av=names.map(n=>avgBefore(n,course,idx,list,lk));
  const known=av.filter(v=>v!==null);if(known.length<2)return names.map(()=>0);
  const base=Math.min(...known);return av.map(v=>v===null?0:Math.round(v-base));
}

function fillCourses(){
  $("course").innerHTML=Object.entries(COURSES).map(([k,c])=>`<option value="${esc(k)}">${esc(courseLabel(c))}</option>`).join("")+(LIB_ON?`<option value="__lib">🌍 Find a course…</option>`:"")+`<option value="__swap">🔁 Swap courses with a friend…</option><option value="__new">+ New course…</option>`;
}
fillCourses();
if(!COURSES[draft.course])draft.course="stadium";
function saveDraft(){ls.set("cr-draft2",draft);aceWatch()}
// If something breaks, say so on screen (with the line number) instead of failing silently. Your scores are already saved by then.
function oops(err,what){const t=`⚠ ${what||"Something went wrong"}: ${err&&err.message||err}. Your scores are safe. A screenshot of this helps me fix it.`;
  try{$("msg").textContent=t;if($("play").open)playSay(t,true)}catch{}console.error(err)}
addEventListener("error",e=>{if(e.error)oops(e.error,`Something went wrong (line ${e.lineno})`)});
addEventListener("unhandledrejection",e=>{if(e.reason instanceof Error&&e.reason.name!=="AbortError"&&e.reason.name!=="NotAllowedError")oops(e.reason)});
const stamp=(name,i)=>{draft.st=draft.st||{};draft.st[name+"|"+i]=Date.now()};

let foldY=null; // where the score list sat before the card top folded or unfolded
function renderCard(){
  const c=COURSES[draft.course],n=draft.players.length;warmCourse();
  $("course").value=draft.course;$("date").value=draft.date;$("notes").value=draft.notes||"";
  $("addp").hidden=n>=4;
  $("lvl").hidden=!hasLevels(c);$("lvl").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lvl===level()));
  for(const p of draft.players)if(p.scores.length!==c.par.length)p.scores=c.par.map((_,i)=>p.scores[i]||0);
  const PARS=curPars(),ORDER=playOrder(),ON=new Set(ORDER);
  if(sel===null||sel>=c.par.length||!ON.has(sel)){const f=ORDER.find(i=>draft.players.some(p=>!p.scores[i]));sel=f??ORDER[0]}
  // Remember the hole we are on. If the phone reloads the page mid-round (it does that to save memory), we come back to this hole.
  if(selSaved!==sel){selSaved=sel;ls.set("cg-sel",{g:draft.gid||"",s:sel})}
  // Has the round started? Then fold the set-up row into one line (tap it to change something).
  {const inr=draft.players.some(p=>p.scores.some(Boolean))||(draft.throws||[]).length>0,B=document.body.classList,ss=$("setupsum");
    // folding moves everything below it: remember where the scores are so the button under your thumb does not jump
    foldY=B.contains("inround")!==inr&&!$("play").open?$("holes").getBoundingClientRect().top:null;
    B.toggle("inround",inr);if(!inr)B.remove("setupopen");ss.hidden=!inr;
    if(inr){const open=B.contains("setupopen"),d=new Date(draft.date+"T12:00"),when=isNaN(d)?draft.date:d.toLocaleDateString(undefined,{month:"short",day:"numeric"}),g=$("game").selectedOptions[0];
      ss.innerHTML=`<span><b>${esc(c.name)}</b><small>${[holesLabel(),when,hasLevels(c)?(level()==="adv"?"Advanced":"Intermediate"):"",g&&draft.game&&draft.game!=="stroke"?g.textContent:"",n>1?n+" players":""].filter(Boolean).map(esc).join(" · ")}</small></span><span class="chg">${open?"▲ Done":"✎ Change"}</span>`;
      ss.setAttribute("aria-expanded",open);ss.setAttribute("aria-label",`Round set-up: ${c.name}. Tap to ${open?"hide":"change"} it`)}}
  // On the play screen the card is hidden behind it: draw only the play screen (much less work for each tap).
  if($("play").open){renderGame();renderPlay();return}
  const all=chrono(rounds),st=strokes(draft.players.map(p=>p.name),draft.course,all.length,all,draftKey());
  $("board").innerHTML=draft.players.map((p,j)=>{
    const pl=p.scores.map((s,i)=>[s,PARS[i]]).filter((x,i)=>x[0]&&ON.has(i));
    const rel=sum(pl.map(x=>x[0]))-sum(pl.map(x=>x[1]));
    return `<div class="chip" style="--pc:${PCOL[j]}"><div class="nm"><input data-name="${j}" value="${esc(p.name)}" aria-label="Player ${j+1} name">${n>1?`<button class="x" data-rm="${j}" aria-label="Remove ${esc(p.name)}">×</button>`:""}</div>
    <div class="rel num ${cls(rel)}">${pl.length?fmt(rel):"E"}</div>
    <small>${pl.length?`${sum(pl.map(x=>x[0]))} thru ${pl.length}`:"Not started"}${st[j]?` · gets ${st[j]} · net ${fmt(rel-st[j])}`:""}</small></div>`}).join("")+ghostChip();
  $("holes").className="holes"+(n>2?" many":"");$("holes").style.setProperty("--n",n);
  const busy=draft.players.some(p=>p.scores.some(Boolean))||draft.throws.length>0;
  $("playb").innerHTML=busy?`▶ Keep playing · Hole ${sel+1} <small>par ${hp(sel).par} · big buttons · live distance</small>`:`▶ Play mode <small>one hole at a time · big buttons · live distance</small>`;
  $("holesb").textContent="⛳ "+holesLabel()+(ORDER[0]!==Math.min(...ORDER)?` · start #${ORDER[0]+1}`:"");
  {const b=$("addhole"),N=c.par.length;b.hidden=N>=36;b.innerHTML=`➕ Add hole ${N+1}<small>More holes out there than on the card? Add them here, even in the middle of a round.</small>`}
  const g=effGps();
  const rows=(n>1?[`<li class="hhead" aria-hidden="true"><span></span>${draft.players.map((p,j)=>`<span style="color:${PCOL[j]}">${esc(p.name)}</span>`).join("")}</li>`]:[]).concat(
    ORDER.map(i=>{const par=PARS[i],x=hp(i);return `<li class="hole${i===sel?" cur":""}">${x.pos?`<button class="pin" data-pin="${i}" aria-label="Hole ${i+1} basket position ${x.pos.id}. Tap to change">${x.pos.id}</button>`:""}<button class="hn" data-sel="${i}" aria-label="Show hole ${i+1} on the map"><span class="n num">${i+1}</span><span class="meta">Par ${par}${g[i+1]?`<span class="gps" title="Has GPS"> ●</span>`:""}<br>${x.ft?x.ft+"′":"&nbsp;"}${ghostOn(i)?`<span class="gh" title="${esc(draft.ghost.n)}'s ghost"> 👻${draft.ghost.sc[i]}</span>`:""}</span></button>`+
    draft.players.map((p,j)=>{const s=p.scores[i],d=s-par;
      const k=!s?"z":s===1||d<=-2?"e":d===-1?"b":d===1?"o":d>=2?"d":"";
      return `<span class="step" style="--pc:${PCOL[j]}"><button data-h="${i}" data-p="${j}" data-d="-1" aria-label="${esc(p.name)} hole ${i+1} minus">−</button><span class="s num ${k}">${s||"–"}</span><button class="plus" data-h="${i}" data-p="${j}" data-d="1" aria-label="${esc(p.name)} hole ${i+1} plus">+</button></span>`}).join("")+`</li>`}));
  // Only replace the rows that changed. A score tap changes one row (two when the current hole moves), not all 18:
  // the browser then has one row to lay out again, which is what makes a tap feel instant on a slow phone.
  {const UL=$("holes"),old=UL._rows;
    if(!old||old.length!==rows.length||UL.children.length!==rows.length)UL.innerHTML=rows.join("");
    else rows.forEach((h,k)=>{if(h!==old[k])UL.children[k].outerHTML=h});
    UL._rows=rows}
  renderGame();
  renderMap();renderHoleTools();renderThrows();renderPlay();
  if(foldY!==null){const dy=$("holes").getBoundingClientRect().top-foldY;foldY=null;if(dy)scrollBy(0,dy)}
}

// ---------- Course map ----------
// Turns lat/lon into feet on a flat grid (fine over a park-sized area), then draws it as SVG.
// No map tiles, so it works with zero signal.
const FT_PER_DEG=364000;
const toXY=(ll,o)=>[(ll[1]-o[1])*FT_PER_DEG*Math.cos(o[0]*Math.PI/180),(o[0]-ll[0])*FT_PER_DEG];
const feet=(a,b)=>{const R=20902231,p1=a[0]*Math.PI/180,p2=b[0]*Math.PI/180,dp=p2-p1,dl=(b[1]-a[1])*Math.PI/180;
  return Math.round(2*R*Math.asin(Math.sqrt(Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2)))};
// ---------- Course marks: a mando, a sign, OB, a hazard... saved on the hole at its GPS spot ----------
// c.marks = {hole: [{id, k: kind, pt:[lat,lon], txt}]}. They travel with the course (share, backup, library),
// show on the hole map and in the Course guide, and the Caddy reads them out as you walk up to the hole.
const MARK_KINDS={mando:["↪","Mando"],sign:["🪧","Sign"],ob:["🚧","OB line"],water:["💧","Water"],tree:["🌳","Tree"],gap:["🚪","Gap"],drop:["⬇","Drop zone"],hazard:["⚠","Hazard"],other:["📍","Note"]};
const MK_HINT={mando:"e.g. pass it on the right",sign:"e.g. the 250 ft sign",ob:"e.g. the road on the left is OB",water:"e.g. pond short of the basket",tree:"e.g. big pine guards the left",gap:"e.g. low gap, about 10 ft wide",drop:"e.g. use it if you go in the water",hazard:"e.g. poison oak, cactus",other:"anything worth knowing"};
const markKind=k=>MARK_KINDS[k]||MARK_KINDS.other;
const holeMarks=(c,i)=>((c&&c.marks)||{})[i+1]||[];
// Where a mark sits on a hole: feet from the tee, feet to the basket, and which side of the tee-to-basket line
function markInfo(m,X){
  const tee=X&&X.tee,bk=X&&X.basket,o={};
  if(tee)o.fromTee=feet(tee,m.pt);if(bk)o.toBasket=feet(m.pt,bk);
  if(tee&&bk){const a=toXY(bk,tee),b=toXY(m.pt,tee),L=Math.hypot(a[0],a[1]);if(L>1){const s=(a[0]*b[1]-a[1]*b[0])/L;o.side=Math.abs(s)<15?"":s>0?"right":"left"}}
  return o}
function markWords(m,X){const [ic,l]=markKind(m.k),o=markInfo(m,X),bits=[];
  if(o.fromTee!=null)bits.push(`${o.fromTee}′ from the tee`);else if(o.toBasket!=null)bits.push(`${o.toBasket}′ from the basket`);
  if(o.side)bits.push(`on the ${o.side}`);
  return{ic,l,txt:m.txt||"",where:bits.join(", "),o}}
// What leaves the phone when a course is shared: marks and notes flagged "just for me" stay behind
const shareMarks=c=>{const o={};for(const [h,L] of Object.entries((c&&c.marks)||{})){const M=(L||[]).filter(m=>m&&!m.me).map(({me,...m})=>m);if(M.length)o[h]=M}return o};
const shareNotes=c=>Object.fromEntries(Object.entries((c&&c.notes)||{}).filter(([h])=>!((c.noteMe||{})[h])));
const sortedMarks=(c,i,X)=>holeMarks(c,i).map(m=>({m,w:markWords(m,X)})).sort((a,b)=>(a.w.o.fromTee??1e9)-(b.w.o.fromTee??1e9));
// A backup or a shared course: tidy its marks (only known kinds, real points, short text)
function cleanMarks(src,n){const out={};if(!src||typeof src!=="object"||Array.isArray(src))return out;
  for(const [h,L] of Object.entries(src)){if(!/^\d{1,2}$/.test(h)||+h<1||+h>n||!Array.isArray(L))continue;
    const M=L.slice(0,30).map(m=>m&&Array.isArray(m.pt)&&m.pt.length>=2&&m.pt.slice(0,2).every(v=>typeof v==="number"&&Number.isFinite(v))&&Math.abs(m.pt[0])<=90&&Math.abs(m.pt[1])<=180
      ?{id:String(m.id||"m"+Math.random().toString(36).slice(2,9)).slice(0,24),k:MARK_KINDS[m.k]?m.k:"other",pt:m.pt.slice(0,2).map(v=>+(+v).toFixed(7)),...(typeof m.txt==="string"&&m.txt.trim()?{txt:m.txt.replace(/\s+/g," ").trim().slice(0,80)}:{}),...(m.me===true?{me:true}:{})}:null).filter(Boolean);
    if(M.length)out[h]=M}
  return out}
// Add marks from another copy of the course, skipping ones already here (same id, or the same kind within 10 ft). Returns how many were added.
function mergeMarks(into,from){let n=0;
  for(const [h,L] of Object.entries((from&&from.marks)||{})){if(!Array.isArray(L))continue;into.marks=into.marks||{};const mine=(into.marks[h]=into.marks[h]||[]);
    for(const m of L)if(m&&m.pt&&!mine.some(x=>x.id===m.id||(x.k===m.k&&feet(x.pt,m.pt)<10))){mine.push(m);n++}}
  return n}
// The sheet on the Play screen: pick what is here, add a note, save it at your GPS spot
let mkKind="mando",mkBusy=false,mkMsg="",mkTxt="",mkMe=false;
function renderMarks(){
  const c=COURSES[draft.course],i=sel,L=sortedMarks(c,i,hp(i));
  $("pmores").innerHTML=`<div class="sheet mksheet" role="dialog" aria-label="Mark a spot on hole ${i+1}"><h2>📌 Mark a spot on hole ${i+1}</h2>
    <p class="note">Stand at the sign, mando, tree or hazard and tap Save. The spot is saved with the course, with its distance from the tee, and the Caddy tells you about it when you walk up to this hole.</p>
    <div class="mkkinds" role="group" aria-label="What is here">${Object.entries(MARK_KINDS).map(([k,[ic,l]])=>`<button type="button" data-mk="${k}" aria-pressed="${k===mkKind}"><span aria-hidden="true">${ic}</span>${l}</button>`).join("")}</div>
    <label class="mktxt">Note (optional)<input id="mktxt" maxlength="80" autocomplete="off" placeholder="${esc(MK_HINT[mkKind])}" value="${esc(mkTxt)}"></label>
    <label class="chk mkme"><input type="checkbox" id="mkme"${mkMe?" checked":""}> 🔒 Just for me (leave it out when I share this course)</label>
    <button type="button" class="primary mksave" data-mksave${mkBusy?" disabled":""}>${mkBusy?"Getting GPS fix…":`📍 Save the ${esc(markKind(mkKind)[1].toLowerCase())} here`}</button>
    <div class="fdmsg" id="mkmsg" role="status">${esc(mkMsg)}</div>
    ${L.length?`<h3>On this hole</h3><ul class="mklist">${L.map(({m,w})=>`<li><span class="mkic" aria-hidden="true">${w.ic}</span><span><b>${esc(w.l)}</b>${w.txt?" · "+esc(w.txt):""}<small>${esc(w.where||"spot saved")}${m.me?" · 🔒 just for me":""}</small></span><button type="button" data-mkdel="${esc(m.id)}" aria-label="Delete ${esc(w.l)}">🗑</button></li>`).join("")}</ul>`:""}
    <div class="act"><button type="button" id="pmclose">Done</button></div></div>`;
}
function openMarks(){mkMsg="";mkTxt="";$("pmores").hidden=false;renderMarks()}
async function saveMark(){
  if(mkBusy)return;const key=draft.course,i=sel,txt=mkTxt.trim(),k=mkKind;mkBusy=true;mkMsg="";renderMarks();
  try{const f=await getFix(),c=COURSES[key];if(!c)throw new Error("That course is gone.");
    const m={id:"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k,pt:f.pt.slice(0,2),...(txt?{txt:txt.slice(0,80)}:{}),...(mkMe?{me:true}:{})};
    c.marks=c.marks||{};(c.marks[i+1]=c.marks[i+1]||[]).push(m);saveCourses();
    const w=markWords(m,hp(i));mkTxt="";mkMsg=`Saved: ${w.l}${w.where?", "+w.where:""}.${f.acc>50?` GPS was rough here (about ±${f.acc}′).`:""}`;if(navigator.vibrate)navigator.vibrate(30);
    renderMap();renderPlay();
  }catch(e){mkMsg=e.message||"Couldn't get a GPS fix. Try again in the open."}
  mkBusy=false;if(!$("pmores").hidden&&$("pmores").querySelector(".mksheet"))renderMarks();
}
function deleteMark(id){
  const c=COURSES[draft.course],h=sel+1,L=(c.marks||{})[h]||[],m=L.find(x=>x.id===id);if(!m)return;
  c.marks[h]=L.filter(x=>x!==m);if(!c.marks[h].length)delete c.marks[h];saveCourses();mkMsg="";renderMarks();renderMap();renderPlay();
  showUndo(`Deleted the ${markKind(m.k)[1].toLowerCase()} on hole ${h}.`,()=>{c.marks=c.marks||{};(c.marks[h]=c.marks[h]||[]).push(m);saveCourses();if(!$("pmores").hidden&&$("pmores").querySelector(".mksheet"))renderMarks();renderMap();renderPlay()},$("play"));
}
// The pins on a map. P turns a map point into drawing units; u is the drawing units per screen pixel.
function marksSVG(L,P,u){return L.map(m=>{const q=P(m.pt),[ic,l]=markKind(m.k);
  return `<g class="mkpin"><circle cx="${q[0]}" cy="${q[1]}" r="${10*u}" fill="#fff" stroke="#0B416B" stroke-width="${1.6*u}"/><text x="${q[0]}" y="${q[1]+4*u}" text-anchor="middle" font-size="${11*u}">${ic}</text><title>${esc(l)}${m.txt?": "+esc(m.txt):""}</title></g>`}).join("")}
let vb=null,vbAnim=0;
function setViewBox(svg,t){ // glide between views
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!t.every(Number.isFinite)||t[2]<=0||t[3]<=0)return; // never hand the browser a broken view
  cancelAnimationFrame(vbAnim);
  if(!vb||reduce){vb=t;svg.setAttribute("viewBox",t.join(" "));return}
  const from=vb.slice(),t0=performance.now();
  const step=now=>{const k=Math.max(0,Math.min(1,(now-t0)/350)),e=1-Math.pow(1-k,3);vb=from.map((v,i)=>v+(t[i]-v)*e);svg.setAttribute("viewBox",vb.join(" "));if(k<1)vbAnim=requestAnimationFrame(step)};
  vbAnim=requestAnimationFrame(step);
}
// Aerial tiles (public-domain USGS imagery) and elevation profiles live in the site itself,
// made once by scripts/fetch_course_assets.py, so the map works with no signal and calls no one.
let AERIAL=null,ELEV={},OVERVIEW=null;
fetch("aerial/course.json").then(r=>r.ok?r.json():null).then(j=>{if(j&&j.image){OVERVIEW=j;renderMap()}}).catch(()=>{});
fetch("aerial/index.json").then(r=>r.ok?r.json():null).then(j=>{if(j&&j.tiles&&j.tiles.length){AERIAL={set:new Set(j.tiles),zooms:j.zooms};renderMap()}}).catch(()=>{});
fetch("data/elevation.json").then(r=>r.ok?r.json():null).then(j=>{if(j){ELEV=j;renderMap()}}).catch(()=>{});
const tile2lon=(x,z)=>x/2**z*360-180;
const tile2lat=(y,z)=>{const n=Math.PI-2*Math.PI*y/2**z;return 180/Math.PI*Math.atan(Math.sinh(n))};
const lon2tile=(lon,z)=>Math.floor((lon+180)/360*2**z);
const lat2tile=(lat,z)=>{const r=lat*Math.PI/180;return Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**z)};
// ---------- Aerial photos for any course ----------
// Built-in courses ship their photo squares inside the app. For a course you map yourself, the app asks the
// US Geological Survey (public-domain NAIP imagery) for the squares around your tees, baskets and throws, once,
// and keeps them on the phone (Cache Storage), so the photo is there next time with no signal.
// All that is sent is the corner coordinates of each map square. Off switch: Caddy page (saved as "cg-aerial").
const AER_HOST="https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage";
const aerURL=(z,x,y)=>{const M=20037508.342789244,s=2*M/2**z,x0=-M+x*s,y1=M-y*s,f=v=>v.toFixed(2);
  return `${AER_HOST}?bbox=${f(x0)},${f(y1-s)},${f(x0+s)},${f(y1)}&bboxSR=3857&imageSR=3857&size=256,256&format=jpg&f=image`};
const aerialOn=()=>ls.get("cg-aerial",true)!==false;
const TILE_CACHE="cg-aerial-tiles",TILES=new Map(); // "z/x/y" -> {st:"wait"|"ok"|"direct"|"bad", url, t}
let tileDirect=false,tileT=0,tileRun=0,tileLow=false,tileOK=0,tileNo=0;const tileQ=[],tileQlow=[]; // tileQlow = squares saved ahead of time; they wait behind whatever a map on screen needs
const warmed=new Set(),warmTries=new Map();let warmT=0; // courses whose photos were already asked for ahead of time (see warmCourse)
function tileURL(z,x,y){ // the picture for one map square, or "" while it is still on its way
  const k=`${z}/${x}/${y}`;
  if(AERIAL&&AERIAL.set.has(k))return `aerial/${k}.jpg`;
  if(!aerialOn())return "";
  let t=TILES.get(k);
  if(t&&(t.st==="bad"||(t.st==="direct"&&!tileDirect))&&Date.now()-t.t>45000)t=null; // failed a while ago (no signal?): try again
  if(!t){t={st:"wait",url:"",t:Date.now(),low:tileLow};TILES.set(k,t);(tileLow?tileQlow:tileQ).push([k,z,x,y]);pumpTiles()}
  else if(t.low&&!tileLow&&t.st==="wait"){t.low=false;const i=tileQlow.findIndex(q=>q[0]===k);if(i>=0){tileQ.push(tileQlow.splice(i,1)[0]);pumpTiles()}} // a map on screen wants it now: move it up
  return t.url;
}
// Up to 4 downloads at a time for the screen, and no more than 2 of those for squares saved ahead of time
function pumpTiles(){while((tileRun<4&&tileQ.length)||(tileRun<2&&tileQlow.length)){tileRun++;loadTile(...(tileQ.length?tileQ:tileQlow).shift()).finally(()=>{tileRun--;pumpTiles()})}}
async function loadTile(k,z,x,y){
  const t=TILES.get(k),src=aerURL(z,x,y);
  try{
    let cache=null,res=null;
    try{cache=await caches.open(TILE_CACHE);res=await cache.match(src)}catch{} // some private windows have no Cache Storage
    if(!res&&tileDirect){t.st="direct";t.url=src}
    else{
      if(!res){res=await fetch(src,{mode:"cors",credentials:"omit"});
        if(!res.ok||!/^image\//.test(res.headers.get("content-type")||""))throw new Error("no picture");
        if(cache)cache.put(src,res.clone()).catch(()=>{})}
      t.url=URL.createObjectURL(await res.blob());t.st="ok";tileOK++;tileNo=0}
  }catch(err){
    // Could not read the picture. If the server still answers a plain picture request, only the "may a web page read this" rule failed:
    // show the picture straight from USGS instead (it then cannot be kept for offline or drawn into a share picture).
    let reach=false;if(err instanceof TypeError)try{await fetch(src,{mode:"no-cors",credentials:"omit"});reach=true}catch{}
    // That one square is shown straight from USGS. The whole app only switches over when no square has ever been readable and three in a row were refused:
    // a single hiccup of the photo service must not leave every later square out of the poster and the share picture.
    // The square itself is asked for again a little later (up to three times), in the background, so it can still be kept and drawn.
    if(reach){t.st="direct";t.url=src;if(!tileOK&&++tileNo>=3)tileDirect=true;
      else if((t.tries=(t.tries||0)+1)<=3)setTimeout(()=>{if(TILES.get(k)===t&&t.st==="direct"&&!tileDirect){tileQlow.push([k,z,x,y]);pumpTiles()}},6000*t.tries)}
    else t.st="bad";
  }
  t.t=Date.now();if(t.url){clearTimeout(tileT);tileT=setTimeout(tilesIn,180)}
}
// photos arrived: redraw whatever map is on screen
function tilesIn(){try{renderMap();if($("recap").open&&recapRound)paintRecapMap();if($("guide").open)paintGuide()}catch(e){console.error(e)}}
// The photo squares that cover a view. view = [x, y, width, height] in feet around the centre point o; u = feet per screen pixel.
// fine = use the sharpest squares that fit in "max" (the recap and its share picture are looked at closely)
function tileRange(view,o,pad=.3,max=40,fine=false){ // which zoom, and which columns and rows of squares
  const lonOf=x=>o[1]+x/(FT_PER_DEG*Math.cos(o[0]*Math.PI/180)),latOf=y=>o[0]-y/FT_PER_DEG,P=view[2]*pad;
  let z=fine?18:view[2]>2600?16:view[2]>1300?17:18,r;
  for(;;){r=[lon2tile(lonOf(view[0]-P),z),lon2tile(lonOf(view[0]+view[2]+P),z),lat2tile(latOf(view[1]-P),z),lat2tile(latOf(view[1]+view[3]+P),z)];
    if((r[1]-r[0]+1)*(r[3]-r[2]+1)<=max||z<=13)break;z--}
  return{z,r}}
function aerialTiles(view,o,u,pad=.3,max=40,fine=false){
  const {z,r}=tileRange(view,o,pad,max,fine);
  let svg="",n=0,wait=0;const list=[];
  for(let x=r[0];x<=r[1];x++)for(let y=r[2];y<=r[3];y++){const url=tileURL(z,x,y),rec=TILES.get(`${z}/${x}/${y}`);
    if(!url){if(rec&&rec.st==="wait")wait++;continue}n++;
    const A=toXY([tile2lat(y,z),tile2lon(x,z)],o),B=toXY([tile2lat(y+1,z),tile2lon(x+1,z)],o);
    list.push({url,x:A[0],y:A[1],w:B[0]-A[0],h:B[1]-A[1],safe:!rec||rec.st==="ok"});
    svg+=`<image href="${esc(url)}" x="${A[0]}" y="${A[1]}" width="${B[0]-A[0]+.6*u}" height="${B[1]-A[1]+.6*u}" preserveAspectRatio="none"/>`}
  return{svg:`<g class="aerial">${svg}</g>`,n,wait,z,list};
}
// wait (a few seconds at most) until the squares for a view have arrived or failed
// The photo squares a picture needs (course poster, recap share picture). The photo service takes a second or two per square, so:
// these squares go to the front of the line, one that failed gets two more tries, and say(arrived, of) reports how it is going.
// It stops waiting when everything has arrived or failed, when nothing new has come for "stall" ms, or after "ms" in all.
async function tilesFor(view,o,max,say,ms=90000,stall=25000){
  if(!aerialOn())return{of:0,got:0};
  const {z,r}=tileRange(view,o,0,max,true),keys=[];
  for(let x=r[0];x<=r[1];x++)for(let y=r[2];y<=r[3];y++)keys.push([`${z}/${x}/${y}`,z,x,y]);
  const want=new Set(keys.map(q=>q[0])),t0=Date.now(),lost=s=>s==="bad"||(s==="direct"&&!tileDirect);let again=2,got=-1,last=t0;
  for(;;){
    for(const q of keys)tileURL(q[1],q[2],q[3]);
    tileQ.sort((a,b)=>want.has(b[0])-want.has(a[0]));
    let wait=0,bad=0,ok=0;
    for(const q of keys){if(AERIAL&&AERIAL.set.has(q[0])){ok++;continue}const s=(TILES.get(q[0])||{}).st;if(s==="wait")wait++;else if(lost(s))bad++;else if(s==="ok")ok++}
    const now=Date.now();if(ok!==got){got=ok;last=now;if(say)try{say(got,keys.length)}catch{}}
    const late=now-t0>ms||now-last>stall;
    if(!wait){if(bad&&again&&!late){again--;for(const q of keys){const t=TILES.get(q[0]);if(t&&lost(t.st))TILES.delete(q[0])}await new Promise(r=>setTimeout(r,again?300:1200));continue}break}
    if(late)break;
    await new Promise(r=>setTimeout(r,200))}
  return{of:keys.length,got};
}
const loadImg=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src});
// Rough "plays like": add about 1 ft of distance for every foot you throw uphill (subtract downhill). Tune to taste.
const PLAYS_LIKE_FT_PER_FT=1.0;
// Where elevation comes from: "sign" (the number printed on the tee sign) or "model" (USGS elevation data).
// The player picks; if their pick isn't available for a hole, the other one is used.
let elevPref=ls.get("cg-elev-src","sign");
function holeElev(h){
  const c=COURSES[draft.course],x=hp(h-1),near=(a,b)=>a&&b&&feet(a,b)<60;
  const e=(ELEV[draft.course]||{})[h];
  const own=(c.elev||{})[elevKey(h,x.pos)],ownOk=own&&own.profile&&own.profile.length>1&&near(own.basket,x.basket)&&(!x.tee||near(own.tee,x.tee));
  const model=e&&e.profile&&e.profile.length>1&&(!x.pos||near(e.basket,x.basket))?{pts:e.profile,src:"model",label:"USGS elevation model"}
    :ownOk?{pts:own.profile,src:"model",label:own.src==="usgs"?"USGS elevation model":"Open-Meteo elevation model"}:null;
  const t=c.teeElev[h]??(x.tee&&x.tee[2])??null;
  const sign=x.pos&&x.pos.elev!=null?{pts:[t??0,(t??0)+x.pos.elev],src:"sign",label:"tee sign",noAbs:t==null}:null;
  const phone=x.tee&&x.basket&&x.tee[2]!=null&&x.basket[2]!=null?{pts:[x.tee[2],x.basket[2]],src:"phone",label:`phone GPS (rough${own&&own.pending?", will update when you're online":""})`}:null;
  const first=elevPref==="model"?model||sign:sign||model;
  const r=first||phone;if(r)r.alt=r.src==="sign"?(model?"model":null):r.src==="model"?(sign?"sign":null):null;
  return r;
}
// ---- Elevation lookup for courses people build ----
// When a hole has both a tee and a basket, ask a free elevation service for heights along the line
// between them, once, and save the answer in the course (so it works offline and travels when shared).
// USGS first (best in the US), Open-Meteo as the worldwide backup. Only the coordinates are sent.
const ELEV_SAMPLES=13;
const elevKey=(h,p)=>String(h)+(p?p.id:"");
function linePts(a,b,n){return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/(n-1),a[1]+(b[1]-a[1])*k/(n-1)])}
async function getJSON(url,ms){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms);
  try{const r=await fetch(url,{signal:ac.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}}
async function usgsProfile(pts){
  const v=await Promise.all(pts.map(([la,lo])=>getJSON(`https://epqs.nationalmap.gov/v1/json?x=${lo.toFixed(6)}&y=${la.toFixed(6)}&wkid=4326&units=Feet&includeDate=false`,9000).then(j=>parseFloat(j.value))));
  if(v.some(x=>!isFinite(x)||x<-1000))throw 0; // outside the US the service answers with no value
  return v;
}
async function meteoProfile(pts){
  const j=await getJSON(`https://api.open-meteo.com/v1/elevation?latitude=${pts.map(p=>p[0].toFixed(6)).join(",")}&longitude=${pts.map(p=>p[1].toFixed(6)).join(",")}`,9000);
  if(!Array.isArray(j.elevation)||j.elevation.length!==pts.length)throw 0;
  return j.elevation.map(m=>Math.round(m*3.28084*10)/10);
}
const elevBusy=new Set();
async function lookupElev(key,h,p){ // p = basket position or null
  const c=COURSES[key];if(!c)return false;const g=c.gps[h]||{},tee=g.tee,basket=p?p.basket:g.basket,k=elevKey(h,p);
  if(!tee||!basket||elevBusy.has(key+k))return false;
  c.elev=c.elev||{};const old=c.elev[k];
  if(old&&old.profile&&feet(old.tee,tee)<30&&feet(old.basket,basket)<30)return false; // already have it
  if(!navigator.onLine){c.elev[k]={tee:tee.slice(0,2),basket:basket.slice(0,2),pending:true};saveCourses();return false}
  elevBusy.add(key+k);
  const pts=linePts(tee,basket,ELEV_SAMPLES);let profile=null,src=null;
  try{profile=(await usgsProfile(pts)).map(v=>Math.round(v*10)/10);src="usgs"}catch{
    try{profile=await meteoProfile(pts);src="open-meteo"}catch{}}
  elevBusy.delete(key+k);
  c.elev[k]=profile?{tee:tee.slice(0,2),basket:basket.slice(0,2),profile,src}:{tee:tee.slice(0,2),basket:basket.slice(0,2),pending:true};
  saveCourses();return !!profile;
}
// Fill in anything still waiting (marked offline, or a service didn't answer). Runs at start and when the phone gets signal back.
async function retryElev(){
  let got=0;
  for(const [key,c] of Object.entries(COURSES)){
    for(const h of Object.keys(c.gps||{}).map(Number)){
      const L=posList(c,h);
      for(const p of L?L.filter(q=>q.basket):[null]){
        const e=(c.elev||{})[elevKey(h,p)];
        if(e&&e.pending)if(await lookupElev(key,h,p))got++;
      }
    }
  }
  if(got){renderMap();$("msg").textContent=`Got elevation for ${got} hole${got>1?"s":""}.`}
}
addEventListener("online",retryElev);
function renderMap(){
  const svg=$("map"),c=COURSES[draft.course],g=effGps(),holes=Object.keys(g).map(Number).filter(h=>h<=c.par.length&&(g[h].tee||g[h].basket));
  $("mhole").textContent="Hole "+(sel+1);$("mall").setAttribute("aria-pressed",wholeCourse);$("mheat").setAttribute("aria-pressed",heatOn&&!wholeCourse);
  if(!holes.length){vb=null;svg.removeAttribute("viewBox");$("elev").hidden=true;svg._pic=null;svg.innerHTML=`<text x="50%" y="46%" text-anchor="middle" fill="currentColor" opacity=".65" font-size="14">No tee or basket spots yet</text><text x="50%" y="56%" text-anchor="middle" fill="currentColor" opacity=".65" font-size="13">Stand on one and tap "Mark tee" below</text>`;$("minfo").innerHTML=`<span>Par ${hp(sel).par}${hp(sel).ft?` · ${hp(sel).ft}′ posted`:""}</span>`;renderElev(hp(sel).ft);return}
  const all=holes.flatMap(h=>[g[h].tee,g[h].basket].filter(Boolean));
  const o=[all.reduce((a,p)=>a+p[0],0)/all.length,all.reduce((a,p)=>a+p[1],0)/all.length];
  const W=svg.clientWidth||360,H=svg.clientHeight||330;
  const box=pts=>{const xy=pts.map(p=>toXY(p,o)),xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]);
    let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    let w=Math.max(x1-x0,260),h=Math.max(y1-y0,260*H/W);const cx=(x0+x1)/2,cy=(y0+y1)/2;
    if(w/h<W/H)w=h*W/H;else h=w*H/W;w*=1.35;h*=1.35;return[cx-w/2,cy-h/2,w,h]};
  const cur=holes.includes(sel+1)?g[sel+1]:null,TH=(draft.throws||[]).filter(t=>t.h===sel),GT=cur&&!wholeCourse?ghostThrows(sel):[],
    HEAT=heatOn&&cur&&!wholeCourse?heatLayer(o,1):null,
    focus=wholeCourse||!cur?all:[cur.tee,cur.basket,me&&cur.basket?me:null,...TH.map(t=>t.to),...GT.map(t=>t.to),...(HEAT&&HEAT.pts||[]),...holeMarks(c,sel).map(m=>m.pt)].filter(Boolean);
  const view=box(focus);
  // on the play screen the distance sits on top of the map: leave room for it so it never hides the basket
  if($("play").open){const k=1.42;view[0]-=view[2]*(k-1)/2;view[1]-=view[3]*(k-1)*.92;view[2]*=k;view[3]*=k}
  setViewBox(svg,view);
  const u=view[2]/W; // feet per screen pixel, so marks stay the same size when zoomed
  let out="";
  // ---- background: aerial photo tiles when we have them, otherwise a light grid ----
  // built-in courses use the photo squares that ship with the app; a course you mapped gets its squares from USGS (see aerialTiles)
  const builtin=draft.course in BUILTIN,AV=builtin?null:aerialTiles(view,o,u),hasAerial=builtin?!!(AERIAL||OVERVIEW):AV.n>0;
  if(AV&&AV.n)out+=`<rect x="${view[0]-view[2]}" y="${view[1]-view[3]}" width="${view[2]*3}" height="${view[3]*3}" fill="#6f7a5c"/>`+AV.svg;
  if(builtin&&hasAerial&&!AERIAL)out+=`<rect x="${view[0]-view[2]}" y="${view[1]-view[3]}" width="${view[2]*3}" height="${view[3]*3}" fill="#6f7a5c"/>`;
  if(builtin&&hasAerial&&AERIAL){
    const want=view[2]>2600?16:view[2]>1300?17:18,z=AERIAL.zooms.includes(want)?want:Math.max(...AERIAL.zooms.filter(q=>q<=want),Math.min(...AERIAL.zooms));
    const pad=view[2]*.6,lonOf=x=>o[1]+x/(FT_PER_DEG*Math.cos(o[0]*Math.PI/180)),latOf=y=>o[0]-y/FT_PER_DEG;
    const tx0=lon2tile(lonOf(view[0]-pad),z),tx1=lon2tile(lonOf(view[0]+view[2]+pad),z),ty0=lat2tile(latOf(view[1]-pad),z),ty1=lat2tile(latOf(view[1]+view[3]+pad),z);
    out+=`<g class="aerial">`;
    for(let x=tx0;x<=tx1;x++)for(let y=ty0;y<=ty1;y++){if(!AERIAL.set.has(`${z}/${x}/${y}`))continue;
      const A=toXY([tile2lat(y,z),tile2lon(x,z)],o),B=toXY([tile2lat(y+1,z),tile2lon(x+1,z)],o);
      out+=`<image href="aerial/${z}/${x}/${y}.jpg" x="${A[0]}" y="${A[1]}" width="${B[0]-A[0]+.6*u}" height="${B[1]-A[1]+.6*u}" preserveAspectRatio="none"/>`}
    out+=`</g>`;
  }
  if(hasAerial){const pad=view[2]*.6;
    if(OVERVIEW&&builtin){const A=toXY([OVERVIEW.north,OVERVIEW.west],o),B=toXY([OVERVIEW.south,OVERVIEW.east],o);
      out+=`<image class="aerial" href="aerial/${OVERVIEW.image}" x="${A[0]}" y="${A[1]}" width="${B[0]-A[0]}" height="${B[1]-A[1]}" preserveAspectRatio="none"/>`}
    out+=`<rect x="${view[0]-pad}" y="${view[1]-pad}" width="${view[2]+2*pad}" height="${view[3]+2*pad}" fill="#0B416B" opacity=".18"/>`;
  }else{
    const gs=view[2]>1200?250:100,gx0=Math.floor((view[0]-view[2])/gs)*gs,gy0=Math.floor((view[1]-view[3])/gs)*gs;
    for(let x=gx0;x<view[0]+view[2]*2;x+=gs)out+=`<line x1="${x}" x2="${x}" y1="${view[1]-view[3]}" y2="${view[1]+view[3]*2}" stroke="currentColor" opacity=".07" vector-effect="non-scaling-stroke"/>`;
    for(let y=gy0;y<view[1]+view[3]*2;y+=gs)out+=`<line y1="${y}" y2="${y}" x1="${view[0]-view[2]}" x2="${view[0]+view[2]*2}" stroke="currentColor" opacity=".07" vector-effect="non-scaling-stroke"/>`;
  }
  const ink=hasAerial?"#ffffff":"var(--jun)";
  // ---- other holes: quiet tee pads, baskets and dashed lines ----
  for(const h of holes){if(h===sel+1&&!wholeCourse)continue;const on=h===sel+1,{tee,basket}=g[h],T=tee&&toXY(tee,o),B=basket&&toXY(basket,o),op=on?1:.7,col=on?"var(--acc)":ink;
    if(T&&B)out+=`<line x1="${T[0]}" y1="${T[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${col}" stroke-width="${on?3.5:2}" stroke-dasharray="${on?"":"5 6"}" stroke-linecap="round" opacity="${op}" vector-effect="non-scaling-stroke"/>`;
    if(T)out+=`<g data-sel="${h-1}" opacity="${op}"><rect x="${T[0]-8*u}" y="${T[1]-5*u}" width="${16*u}" height="${10*u}" rx="${2*u}" fill="#c9ced3" stroke="#0B416B" stroke-width="${1.5*u}"/><title>Hole ${h} tee</title></g>`;
    if(B)out+=`<g data-sel="${h-1}" opacity="${op}"><circle cx="${B[0]}" cy="${B[1]}" r="${11*u}" fill="${on?"var(--acc)":"#0B416B"}" stroke="#fff" stroke-width="${2*u}"/><text x="${B[0]}" y="${B[1]+4*u}" text-anchor="middle" font-size="${11*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff">${h}</text><title>Hole ${h} basket</title></g>`;
    else if(T)out+=`<text x="${T[0]}" y="${T[1]-9*u}" text-anchor="middle" font-size="${11*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="${ink}" opacity="${op}" paint-order="stroke" stroke="${hasAerial?"#0B416B":"var(--card)"}" stroke-width="${3*u}">${h}</text>`;
  }
  // ---- the selected hole, drawn like a real hole ----
  if(cur&&!wholeCourse){const T=cur.tee&&toXY(cur.tee,o),B=cur.basket&&toXY(cur.basket,o);
    if(T&&B){const dx=B[0]-T[0],dy=B[1]-T[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
      // a gentle S-curve flight: turns right early, fades left at the end (right-handed backhand)
      const c1=[T[0]+dx*.33+nx*L*.07,T[1]+dy*.33+ny*L*.07],c2=[T[0]+dx*.72-nx*L*.05,T[1]+dy*.72-ny*L*.05];
      const path=`M${T[0]},${T[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${B[0]},${B[1]}`;
      out+=`<path d="${path}" fill="none" stroke="#72AE5A" stroke-width="${Math.max(34,26*u)}" stroke-linecap="round" opacity="${hasAerial?.32:.22}"/>`; // fairway glow
      out+=`<path d="${path}" fill="none" stroke="#fff" stroke-width="${6*u}" stroke-linecap="round" opacity=".9"/><path id="flight" d="${path}" fill="none" stroke="var(--acc)" stroke-width="${3*u}" stroke-linecap="round" stroke-dasharray="${8*u} ${6*u}"/>`;
      // distance markers every 100 ft along the straight line
      const real=feet(cur.tee,cur.basket),scale=L/real;
      for(let d=100;d<real-30;d+=100){const k=d*scale/L,mx=T[0]+dx*k,my=T[1]+dy*k;
        out+=`<g><circle cx="${mx}" cy="${my}" r="${4*u}" fill="#fff" stroke="#0B416B" stroke-width="${1.5*u}"/><text x="${mx+nx*14*u}" y="${my+ny*14*u+4*u}" text-anchor="middle" font-size="${11*u}" font-weight="700" font-family="Montserrat,sans-serif" fill="#fff" paint-order="stroke" stroke="#0B416B" stroke-width="${3*u}">${d}</text></g>`}
      // a little disc flying the line (skipped if the phone asks for less motion)
      if(!matchMedia("(prefers-reduced-motion: reduce)").matches)out+=`<circle r="${5*u}" fill="var(--gold1)" stroke="#a86b00" stroke-width="${1.5*u}"><animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.75;1" calcMode="linear"><mpath href="#flight"/></animateMotion></circle>`;
    }
    if(T){const ang=B?Math.atan2(B[1]-T[1],B[0]-T[0])*180/Math.PI:-90;
      out+=`<g transform="translate(${T[0]},${T[1]}) rotate(${ang+90})"><rect x="${-7*u}" y="${-13*u}" width="${14*u}" height="${26*u}" rx="${2*u}" fill="#d5d9dd" stroke="#0B416B" stroke-width="${2*u}"/><line x1="${-7*u}" x2="${7*u}" y1="${-13*u}" y2="${-13*u}" stroke="var(--acc)" stroke-width="${3*u}"/></g>`+
        `<g transform="translate(${T[0]},${T[1]})"><rect x="${-22*u}" y="${-38*u}" width="${44*u}" height="${18*u}" rx="${9*u}" fill="#0B416B"/><text y="${-25*u}" text-anchor="middle" font-size="${11*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff">TEE ${sel+1}</text></g>`}
    if(B)out+=`<g transform="translate(${B[0]},${B[1]})"><circle r="${22*u}" fill="var(--acc)" opacity=".25"><animate attributeName="r" values="${14*u};${26*u};${14*u}" dur="2.4s" repeatCount="indefinite"/></circle><circle r="${14*u}" fill="#fff" stroke="var(--acc)" stroke-width="${3*u}"/>`+
      `<path d="M${-8*u},${-6*u}h${16*u}M${-6*u},${-6*u}l${3*u},${10*u}M0,${-6*u}v${10*u}M${6*u},${-6*u}l${-3*u},${10*u}M${-7*u},${4*u}h${14*u}" stroke="#0B416B" stroke-width="${1.8*u}" stroke-linecap="round" fill="none"/></g>`;
  }
  if(HEAT&&cur&&!wholeCourse)out+=heatLayer(o,u).svg; // redrawn at this zoom so marks stay the same size
  // throws marked on this hole this round: one colored line per player, a numbered dot where each landed
  if(cur&&!wholeCourse)for(const t of TH){if(!t.from||!t.to||t.made)continue;const j=draft.players.findIndex(p=>p.name===t.p);if(j<0)continue;
    const F=toXY(t.from,o),Q=toXY(t.to,o),col=PCOL[j];
    out+=`<line x1="${F[0]}" y1="${F[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#fff" stroke-width="${5*u}" stroke-linecap="round" opacity=".85"/><line x1="${F[0]}" y1="${F[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${col}" stroke-width="${3*u}" stroke-linecap="round"/>`+
      `<g><circle cx="${Q[0]}" cy="${Q[1]}" r="${8*u}" fill="${col}" stroke="#fff" stroke-width="${2*u}"/><text x="${Q[0]}" y="${Q[1]+3.5*u}" text-anchor="middle" font-size="${9*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff">${t.n}</text><title>${esc(t.p)} throw ${t.n}: ${t.ft} ft</title></g>`}
  // the ghost's throws on this hole: faded dashed path from the tee, a 👻 where each one landed
  if(GT.length){let prev=cur.tee&&toXY(cur.tee,o);
    for(const t of GT){const Q=toXY(t.to,o);
      if(prev)out+=`<line x1="${prev[0]}" y1="${prev[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#fff" stroke-width="${3*u}" stroke-dasharray="${5*u} ${5*u}" stroke-linecap="round" opacity=".75"/>`;
      out+=`<g class="gdot" opacity=".85"><circle cx="${Q[0]}" cy="${Q[1]}" r="${10*u}" fill="#8a96a3" stroke="#fff" stroke-width="${2*u}"/><text x="${Q[0]}" y="${Q[1]+4*u}" text-anchor="middle" font-size="${11*u}">👻</text><title>${esc(draft.ghost.n)} throw ${t.n}: ${t.ft} ft</title></g>`;prev=Q}}
  // the hole's other basket positions, faint, tap one to switch
  if(cur&&!wholeCourse){const X=hp(sel);if(X.list)for(const q of X.list){if(q===X.pos||!q.basket)continue;const Q=toXY(q.basket,o);
    out+=`<g data-mappos="${esc(q.id)}" style="cursor:pointer"><circle cx="${Q[0]}" cy="${Q[1]}" r="${10*u}" fill="#fff" fill-opacity=".85" stroke="#0B416B" stroke-width="${1.5*u}" stroke-dasharray="${3*u} ${2*u}"/><text x="${Q[0]}" y="${Q[1]+4*u}" text-anchor="middle" font-size="${11*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="#0B416B">${esc(q.id)}</text><title>Basket ${esc(q.id)}: tap to use</title></g>`}}
  if(cur&&!wholeCourse)out+=marksSVG(holeMarks(c,sel),p=>toXY(p,o),u);
  if(me){const M=toXY(me,o);
    if(cur&&cur.basket){const B=toXY(cur.basket,o);out+=`<line x1="${M[0]}" y1="${M[1]}" x2="${B[0]}" y2="${B[1]}" stroke="var(--blue-l)" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`}
    out+=`<circle cx="${M[0]}" cy="${M[1]}" r="${16*u}" fill="var(--blue-l)" opacity=".25"/><circle cx="${M[0]}" cy="${M[1]}" r="${7*u}" fill="var(--blue)" stroke="#fff" stroke-width="${2.5*u}"/>`}
  // north arrow + scale bar
  out+=`<g transform="translate(${view[0]+view[2]-22*u},${view[1]+26*u})"><circle r="${15*u}" fill="${hasAerial?"#0B416B":"var(--card)"}" opacity=".75"/><path d="M0 ${-10*u}L${5*u} ${5*u}L0 ${2*u}L${-5*u} ${5*u}Z" fill="${hasAerial?"#fff":"currentColor"}"/><text y="${26*u}" text-anchor="middle" font-size="${10*u}" font-weight="800" fill="${ink}">N</text></g>`;
  const sb=view[2]>1300?500:view[2]>650?200:100;
  out+=`<g transform="translate(${view[0]+12*u},${view[1]+view[3]-14*u})"><rect x="${-4*u}" y="${-16*u}" width="${sb+8*u+34*u}" height="${22*u}" rx="${4*u}" fill="${hasAerial?"#0B416B":"var(--card)"}" opacity=".7"/><line x2="${sb}" stroke="${ink}" stroke-width="${3*u}"/><text x="${sb+6*u}" y="${4*u}" font-size="${11*u}" font-weight="700" fill="${ink}">${sb} ft</text></g>`;
  if(hasAerial)out+=`<text x="${view[0]+view[2]-6*u}" y="${view[1]+view[3]-6*u}" text-anchor="end" font-size="${9*u}" fill="#fff" opacity=".85">Imagery: USGS</text>`;
  if(svg._pic!==out){svg.innerHTML=out;svg._pic=out} // same picture as last time: leave it alone
  // ---- info line under the map ----
  const X=hp(sel);
  let info=`<span>${X.pos?`<b>Basket ${X.pos.id}</b> · `:""}${hasLevels(c)?(level()==="adv"?"Adv ":"Int "):""}Par ${X.par}${X.ft?` · ${X.ft}′ posted`:""}</span>`;
  const gd=cur&&cur.tee&&cur.basket?feet(cur.tee,cur.basket):null;
  if(gd)info+=`<span>${gd}′ by GPS</span>`;
  else info+=`<span style="color:var(--mute)">${cur&&(cur.tee||cur.basket)?"No "+(cur.tee?"basket":"tee")+" spot yet":"No GPS spots for this hole yet"}</span>`;
  if(me&&cur&&cur.basket)info=`<span class="big">${feet(me,cur.basket)}′</span><span>to the basket</span>`+info;
  else if(watchId!==null&&!me)info=`<span>Finding your location…</span>`+info;
  if(cur&&cur.basket)info+=`<a href="https://www.google.com/maps/search/?api=1&query=${cur.basket[0]},${cur.basket[1]}" target="_blank" rel="noopener">Open in Maps</a>`;
  if(HEAT&&HEAT.note)info+=`<span style="flex-basis:100%;font-size:13px">${HEAT.note}</span>`;
  const GL=ghostLine(sel);if(GL)info+=`<span style="flex-basis:100%;font-size:13px">${GL}</span>`;
  $("minfo").innerHTML=info;
  renderElev(gd||X.ft||0);
}
$("elev").addEventListener("click",e=>{const a=e.target.closest("[data-esrc]");if(!a)return;e.preventDefault();elevPref=a.dataset.esrc;ls.set("cg-elev-src",elevPref);renderMap()});
// ---- elevation profile for the selected hole ----
function renderElev(dist){
  const e=holeElev(sel+1),box=$("elev");
  if(!e){box.hidden=true;return}
  const pts=e.pts,d=Math.round(pts[pts.length-1]-pts[0]),lo=Math.min(...pts),hi=Math.max(...pts),span=Math.max(hi-lo,12);
  const Wc=300,Hc=70,x=i=>i/(pts.length-1)*Wc,y=v=>6+(1-(v-(lo+hi)/2+span/2)/span)*(Hc-18);
  const line=pts.map((v,i)=>`${i?"L":"M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const word=Math.abs(d)<3?`<span class="flat">▬ about level</span>`:d>0?`<span class="up">▲ ${d}′ uphill</span>`:`<span class="down">▼ ${-d}′ downhill</span>`;
  const plays=dist?Math.round(dist+d*PLAYS_LIKE_FT_PER_FT):null;
  box.hidden=false;
  box.innerHTML=`<div class="row">${word}${plays?`<span>plays like <b class="num">${plays}′</b></span>`:""}<small>From the ${e.label}${e.alt?` · <a href="#" data-esrc="${e.alt}">use ${e.alt==="sign"?"tee sign":"elevation model"}</a>`:""}</small></div>
  <svg viewBox="0 0 ${Wc} ${Hc}" preserveAspectRatio="none" role="img" aria-label="Elevation from tee (${Math.round(pts[0])} ft) to basket (${Math.round(pts[pts.length-1])} ft)">
    <defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#72AE5A" stop-opacity=".55"/><stop offset="1" stop-color="#1F78B4" stop-opacity=".08"/></linearGradient></defs>
    <path d="${line}L${Wc},${Hc}L0,${Hc}Z" fill="url(#eg)"/><path d="${line}" fill="none" stroke="#0B416B" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
  </svg><div class="row" style="justify-content:space-between">${e.noAbs?`<small>Tee</small><small>Basket</small>`:`<small>Tee ${Math.round(pts[0]).toLocaleString()}′</small><small>Basket ${Math.round(pts[pts.length-1]).toLocaleString()}′</small>`}</div>`;
}
$("map").addEventListener("click",e=>{const mp=e.target.closest("[data-mappos]");if(mp){setPos(sel+1,mp.dataset.mappos);renderCard();return}
  const t=e.target.closest("[data-sel]");if(!t||!wholeCourse)return; // only the Course overview switches holes: a stray tap on a neighbour hole must not
  sel=+t.dataset.sel;wholeCourse=false;renderCard()});
$("mprev").onclick=()=>{const O=playOrder(),k=O.indexOf(sel);sel=O[(k-1+O.length)%O.length];wholeCourse=false;renderCard()};
$("mnext").onclick=()=>{const O=playOrder(),k=O.indexOf(sel);sel=O[(k+1)%O.length];wholeCourse=false;renderCard()};
$("mall").onclick=()=>{wholeCourse=!wholeCourse;renderMap()};
$("mheat").onclick=()=>{heatOn=!heatOn;wholeCourse=false;renderMap()};
// Live distance: the phone's GPS works with no cell signal, so this works at the course offline
$("mgps").onclick=()=>{
  if(watchId!==null){navigator.geolocation.clearWatch(watchId);watchId=null;me=null;$("mgps").setAttribute("aria-pressed","false");renderMap();return}
  if(!navigator.geolocation||!isSecureContext){$("msg").textContent="Live distance needs the installed app or an https:// address.";return}
  $("mgps").setAttribute("aria-pressed","true");
  watchId=navigator.geolocation.watchPosition(p=>{me=[p.coords.latitude,p.coords.longitude];gotFix(p);trackWalk(p);if($("play").open){playDist();if($("pstage").classList.contains("map")&&Date.now()-mapAt>2000){mapAt=Date.now();renderMap()}}else renderMap()},
    err=>{$("msg").textContent=err.code===1?"Location permission was blocked. Allow it in your browser settings.":"Couldn't get a GPS fix yet.";},
    {enableHighAccuracy:true,maximumAge:3000,timeout:20000});
  renderMap();
};
$("holes").addEventListener("click",e=>{
  const pn=e.target.closest("button[data-pin]");
  if(pn){const i=+pn.dataset.pin,x=hp(i),L=x.list,k=L.findIndex(q=>q.id===x.pos.id);setPos(i+1,L[(k+1)%L.length].id);sel=i;renderCard();return}
  const hs=e.target.closest("button[data-sel]");if(hs){sel=+hs.dataset.sel;wholeCourse=false;renderCard();$("map").scrollIntoView({behavior:"smooth",block:"nearest"});return}
  const b=e.target.closest("button[data-h]");if(!b)return;
  sel=+b.dataset.h;bump(+b.dataset.p,sel,+b.dataset.d);
});
$("board").addEventListener("input",e=>{const j=e.target.dataset.name;if(j===undefined)return;const old=draft.players[+j].name,nw=e.target.value.trim()||("Player "+(+j+1));
  draft.players[+j].name=nw;for(const t of draft.throws||[])if(t.p===old)t.p=nw;saveDraft()});
// Redraw once you leave the name boxes. (Redrawing on every change stole the keyboard when you tapped from one name to the next.)
$("board").addEventListener("focusout",e=>{if(e.target.dataset.name!==undefined&&!(e.relatedTarget&&e.relatedTarget.dataset&&e.relatedTarget.dataset.name!==undefined)){renderCard();renderHist()}});
$("board").addEventListener("click",e=>{const b=e.target.closest("button[data-rm]");if(!b)return;draft.players.splice(+b.dataset.rm,1);saveDraft();renderCard();renderHist()});
$("addp").onclick=()=>{if(draft.players.length<4){draft.players.push({name:"Player "+(draft.players.length+1),scores:[]});saveDraft();renderCard();renderHist()}};
$("course").onchange=e=>{if(e.target.value==="__new"){e.target.value=draft.course;openEditor(null);return}
  if(e.target.value==="__lib"){e.target.value=draft.course;openLibrary();return}
  if(e.target.value==="__swap"){e.target.value=draft.course;openSwap("scan");return}
  draft.course=e.target.value;draft.holes=null;draft.start=null;draft.throws=[];sel=null;vb=null;draft.players.forEach(p=>p.scores=[]);saveDraft();renderCard();renderHist()};
$("date").onchange=e=>{draft.date=e.target.value||today();saveDraft();renderCard()};
$("setupsum").onclick=()=>{document.body.classList.toggle("setupopen");renderCard()};
$("notes").oninput=e=>{draft.notes=e.target.value;saveDraft()};
let clearArm=0;
$("clear").onclick=()=>{
  if(!clearArm){clearArm=1;$("clear").textContent="Tap again to clear";setTimeout(()=>{clearArm=0;$("clear").textContent="Clear card"},3000);return}
  clearArm=0;$("clear").textContent="Clear card";draft={...blank(draft.course,draft.players),holes:draft.holes,start:draft.start,pos:draft.pos,...(draft.game?{game:draft.game}:{}),...(draft.ghost?{ghost:draft.ghost}:{})};sel=null;walkAt=null;saveDraft();renderCard();renderHist();
  $("msg").textContent="";resumeChallenge(true);
};
$("save").onclick=()=>{
  const ON=new Set(played());
  if(draft.players.some(p=>p.scores.some((s,i)=>ON.has(i)&&!s))){const M=missing();
    $("msg").textContent=`Score every hole before saving. Still missing: ${M.slice(0,4).map(([j,i])=>`${draft.players[j].name} #${i+1}`).join(", ")}${M.length>4?` and ${M.length-4} more`:""}.`;
    if($("play").open){finOpen=true;$("pfin").hidden=false;renderFinish()}return}
  const r={id:draft.gid?"g"+draft.gid:"r"+Date.now(),course:draft.course,courseName:COURSES[draft.course].name,par:curPars().map((v,i)=>ON.has(i)?v:0),...(draftKey()==="all"?{}:{holes:[...ON].sort((a,b)=>a-b)}),level:level(),...(draft.start!=null?{start:draft.start}:{}),pos:Object.fromEntries(COURSES[draft.course].par.map((_,i)=>[i+1,hp(i).pos&&hp(i).pos.id]).filter(x=>x[1])),date:draft.date,notes:draft.notes||"",saved:Date.now(),players:draft.players.map(p=>({name:p.name,scores:p.scores.map((v,i)=>ON.has(i)?v:0)}))};
  // analysis-ready extras: every marked throw, and each hole's elevation change (ft, + = uphill) as played
  const names=new Set(r.players.map(p=>p.name)),th=(draft.throws||[]).filter(t=>ON.has(t.h)&&names.has(t.p));if(th.length)r.throws=th;
  const el={};for(const i of ON){const e=holeElev(i+1);if(e&&e.src!=="phone")el[i+1]=Math.round(e.pts[e.pts.length-1]-e.pts[0])}if(Object.keys(el).length)r.elev=el;
  if(draft.game)r.game=draft.game;
  if(draft.feel){r.feel=draft.feel;delete draft.feel}
  {const W=con("weather")&&wxFresh();if(W)r.wx={temp:W.temp,wind:W.wind,gust:W.gust,dir:W.dir}}
  // round facts: first and last moment anything was scored or thrown, and the ground covered
  const stamps=[...Object.values(draft.st||{}),...th.map(t=>t.t)].filter(Number.isFinite);
  if(stamps.length>1){r.t0=Math.min(...stamps);r.t1=Math.max(...stamps)}
  if(draft.walk>0)r.walk=Math.round(draft.walk);
  const before=new Set(milestones(rounds).map(m=>m.key));
  if(draft.ghost&&draft.ghost.course===draft.course)r.ghost={...(draft.ghost.sk?{sk:draft.ghost.sk}:{}),n:draft.ghost.n,sc:draft.ghost.sc,par:draft.ghost.par,d:draft.ghost.d,id:draft.ghost.id};
  if(rounds.some(x=>x.id===r.id))r.id="r"+Date.now(); // saved this card before: keep both
  rounds.push(r);persist(r);count("round-saved");
  const fresh=milestones(rounds).filter(m=>!before.has(m.key)&&m.id===r.id);
  const line=r.players.map(p=>`${p.name} ${sum(p.scores)} (${fmt(relOf(r,p))})`).join(", ");
  $("msg").textContent=`Saved: ${line}.`+(fresh.length?" 🏅 "+fresh.map(m=>`${m.name}: ${m.text}`).join(" · "):"");
  draft={...blank(draft.course,draft.players),holes:draft.holes,start:draft.start,pos:draft.pos,...(draft.game?{game:draft.game}:{})};sel=null;walkAt=null;saveDraft();
  closeFinish();if($("play").open)$("play").close();
  renderCard();renderHist();
  safetyCopy();driveAuto();
  try{openRecap(r)}catch(err){oops(err,"The round is saved, but the recap hit a problem")}
  renderInstall(); // a first saved round is the moment to offer the home screen icon
  resumeChallenge(true); // a challenge that was waiting for this round to finish goes on the fresh card
  // Gentle backup reminder once there are 5 rounds that aren't in a backup yet
  const since=rounds.length-ls.get("cg-backup-at",0);
  if(since>=5&&since%5===0&&!(GOOGLE_CLIENT_ID&&gd()))$("msg").insertAdjacentHTML("beforeend",`<br>💾 ${since} rounds since your last backup. <a href="#" id="bnow">Back up now</a>`);
  if($("bnow"))$("bnow").onclick=e=>{e.preventDefault();$("recap").close();showTab("stats");$("bk").scrollIntoView({block:"center"});$("backup").click()};
  // Gentle ask: only after a saved round, and only every 3rd round
  if(DONATE_URL&&rounds.length%3===0)$("msg").insertAdjacentHTML("beforeend",`<br><a class="tip" href="${esc(DONATE_URL)}" target="_blank" rel="noopener">Enjoying the app? Buy me a coffee ☕</a>`);
};
async function persist(r,del){
  if(coll){try{del?await coll.doc(r.id).delete():await coll.doc(r.id).set(r);return}catch{$("store").textContent="Couldn't reach cloud storage; saved on this device."}}
  ls.set("cr-rounds2",rounds);
}

function milestones(list){
  const out=[],best={},birdie={},seen={},far={};
  for(const r of chrono(list)){const c=COURSES[r.course];if(!c)continue;const pars=parsOf(r);
    for(const p of r.players){const k=p.name+"|"+r.course+"|"+layoutKey(r),kb=p.name+"|"+r.course,rel=relOf(r,p);
      const add=(t,key)=>out.push({id:r.id,date:r.date,name:p.name,text:t,key:k+"|"+key});
      if(!seen[kb]){seen[kb]=1;seen[k]=1;add(`First round on ${c.name.replace(/ \(\d+\)/,"")}`,"first")}
      else if(!seen[k]){seen[k]=1}
      else if(rel<best[k])add(`Personal best: ${fmt(rel)}`,"pb"+r.id);
      best[k]=Math.min(best[k]??99,rel);
      p.scores.forEach((s,i)=>{
        if(!s)return; // hole not played this round
        if(s===1)add(`ACE on #${i+1}!`,"ace"+r.id+i);
        else if(s<pars[i]&&!birdie[kb+i]){birdie[kb+i]=1;add(`First birdie on #${i+1}`,"bird"+i)}
      });
      // longest drive ever (GPS-marked, decent fix only)
      const dr=(r.throws||[]).filter(t=>t.p===p.name&&t.kind==="drive"&&t.ft>0&&(t.acc==null||t.acc<=50));
      if(dr.length){const m=dr.reduce((a,t)=>t.ft>a.ft?t:a);if(far[p.name]!=null&&m.ft>far[p.name])add(`Longest drive yet: ${m.ft}′ on #${m.h+1}`,"far"+r.id);far[p.name]=Math.max(far[p.name]??0,m.ft)}
    }
  }
  return out;
}

const histPick={a:"",b:""}; // the players chosen by hand in History
function names(){const s=new Set();for(const r of rounds)for(const p of r.players)s.add(p.name);for(const p of draft.players)s.add(p.name);return [...s]}
// ---------- Backup center: one light that says whether your rounds are safe, one tap to back up, a preview before any restore ----------
// The whole backup as one object. The same shape goes to a file, to Google Drive and into the safety copies.
async function backupObject(withPhotos){
  const photos={};
  if(withPhotos){try{for(const k of await photoDB.keys()){const b=await photoDB.get(k);if(b)photos[k]=await blobToDataURL(b)}}catch{}}
  return{app:"chain-gang",version:2,exported:new Date().toISOString(),rounds,courses:COURSES,discs:discs(),practice:practice(),field:fieldAll(),photos};
}
// A short fingerprint of the data. If it matches the one saved at the last backup, nothing has changed since.
const dataStamp=()=>[rounds.length,Math.max(0,...rounds.map(r=>r.saved||0)),practice().length,discs().length,JSON.stringify(COURSES).length,fieldAll().length+"f"+fieldCount()].join("|");
const plural=(k,w)=>`${k} ${w}${k===1?"":"s"}`;
function whenTxt(t){const d=new Date(t),n=new Date(),day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),dd=Math.round((day(n)-day(d))/864e5),tm=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
  return dd===0?"today at "+tm:dd===1?"yesterday at "+tm:d.toLocaleDateString([],{month:"short",day:"numeric",...(d.getFullYear()!==n.getFullYear()?{year:"numeric"}:{})})}
function markBacked(where){ls.set("cg-backup",{t:Date.now(),n:rounds.length,stamp:dataStamp(),where});ls.set("cg-backup-at",rounds.length);renderBackup()}
function bkSay(t){$("bkmsg").textContent=t;$("msg").textContent=t}
let safeInfo=null,driveBusy=false;
function renderBackup(){
  const el=$("bkst"),B=ls.get("cg-backup",null),G=GOOGLE_CLIENT_ID?gd():null,n=rounds.length,st=dataStamp();
  let cls="",icon="ℹ️",head,sub;
  if(!n&&!practice().length&&!fieldCount()){
    if(safeInfo&&safeInfo.n){cls="warn";icon="⚠️";head=`No rounds on this phone, but a safety copy from ${whenTxt(safeInfo.t)} has ${plural(safeInfo.n,"round")}.`;sub=`<button type="button" class="primary" data-snap="${safeInfo.k}">Bring them back</button>`}
    else{head="Nothing to back up yet";sub="After your first saved round, this light tells you whether it is backed up."}}
  else if(B&&B.stamp===st){cls="good";icon="✅";head=`Backed up: all ${plural(n,"round")}`;sub=`Last backup ${whenTxt(B.t)}${B.where==="drive"?" to Google Drive":B.where==="share"?", handed to the share menu":B.where==="restore"?" (matches the file you restored)":" as a file"}.`}
  else{cls="warn";icon="⚠️";const nw=rounds.filter(r=>(r.saved||0)>(B?B.t:0)).length;
    head=!B?`Not backed up: ${plural(n,"round")} live only on this phone`:nw?`${plural(nw,"round")} not backed up yet`:"Changes since your last backup";
    sub=B?`Last backup ${whenTxt(B.t)}.`:G?"Tap Sync to send a copy to your Google Drive.":"One tap sends a copy to Google Drive, email or your files."}
  if(G)sub+=`<br>☁ Google Drive: ${esc(G.email||"connected")}${driveBusy?" · saving…":G.t?` · saved ${whenTxt(G.t)}`:""}${G.sheet?` · <a href="https://docs.google.com/spreadsheets/d/${esc(G.sheet)}" target="_blank" rel="noopener">open my stats sheet</a>`:""}${G.err?`<br>⚠️ ${esc(G.err)}`:""}`;
  el.className="bkst "+cls;el.innerHTML=`<span class="ic" aria-hidden="true">${icon}</span><div><b>${head}</b><small>${sub}</small></div>`;
  $("gdnow").hidden=!G;$("gdnow").disabled=driveBusy;$("backup").className=G?"":"primary";$("backup").textContent=G?"💾 File copy":"💾 Back up now";
}
$("backup").onclick=async()=>{
  const o=await backupObject($("bphotos").checked),np=Object.keys(o.photos).length,fname=`chain-gang-backup-${today()}.json`;
  const blob=new File([JSON.stringify(o,null,1)],fname,{type:"application/json"});
  // On phones, open the share menu so the backup can go straight to Google Drive or email
  let shared=false;
  try{if(navigator.canShare&&navigator.canShare({files:[blob]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[blob],title:"Chain Gang backup"});shared=true}}catch(err){if(err&&err.name==="AbortError"){bkSay("Backup cancelled.");return}}
  if(!shared){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  markBacked(shared?"share":"file");
  bkSay(`Backup ${shared?"handed to the share menu":"downloaded"}: ${plural(rounds.length,"round")}, ${plural(Object.keys(COURSES).length,"course")}${np?`, ${plural(np,"photo")}`:""} (${Math.round(blob.size/1024)} KB). Keep it in Google Drive or email it to yourself.`);
};
// What a backup file holds, compared with this phone. Nothing is changed here: it only counts.
function backupSummary(data){
  const list=(Array.isArray(data)?data:data.rounds||[]).map(norm).filter(r=>r&&r.id&&(r.par||COURSES[r.course]||(data.courses||{})[r.course]));
  const have=new Set(rounds.map(r=>r.id)),cs=Object.entries(data.courses||{}).filter(([,c])=>c&&Array.isArray(c.par)),ds=(Array.isArray(data.discs)?data.discs:[]).filter(d=>d&&d.name);
  const L=discs(),seen=new Set(practice().map(x=>x.t+"|"+x.p)),pr=(Array.isArray(data.practice)?data.practice:[]).filter(x=>x&&x.p&&Number.isFinite(x.d)),fd=fieldClean(data.field),fhave=new Set(fieldAll().map(S=>S.id)),dates=list.map(r=>r.date).filter(Boolean).sort();
  return{list,rounds:list.length,newRounds:list.filter(r=>!have.has(r.id)).length,courses:cs.length,newCourses:cs.filter(([k])=>!COURSES[k]).length,discs:ds.length,newDiscs:ds.filter(d=>!L.some(x=>x.name===d.name)).length,
    practice:pr.length,newPractice:pr.filter(x=>!seen.has(x.t+"|"+x.p)).length,field:sum(fd.map(S=>S.throws.length)),newField:sum(fd.filter(S=>!fhave.has(S.id)).map(S=>S.throws.length)),photos:Object.keys(data.photos||{}).length,players:[...new Set(list.flatMap(r=>r.players.map(p=>p.name)))],from:dates[0],to:dates[dates.length-1],exported:data.exported};
}
// Merge a backup into this phone. It only ever adds: same id = same round, so nothing is overwritten or removed.
// auto = a quiet merge during a Google Drive sync: rounds you deleted on this phone stay deleted.
async function mergeBackup(data,auto){
  // Courses: add any this phone doesn't have yet, and fill in missing tee/basket spots and notes
  let nc=0,np=0,npr=0;
  for(const [k,c] of Object.entries(data.courses||{})){if(!c||!Array.isArray(c.par))continue;
    if(!COURSES[k]){COURSES[k]={...c,gps:c.gps||{},notes:c.notes||{},ft:c.ft||c.par.map(()=>0),pos:c.pos||{},lastPos:c.lastPos||{},teeElev:c.teeElev||{}};nc++}
    else{const m=COURSES[k];for(const [h,g] of Object.entries(c.gps||{}))m.gps[h]={...g,...(m.gps[h]||{})};for(const [h,t] of Object.entries(c.notes||{}))if(!m.notes[h])m.notes[h]=t;mergeMarks(m,{marks:cleanMarks(c.marks,m.par.length)})}}
  saveCourses();fillCourses();
  if(Array.isArray(data.practice)){const P=practice(),seen=new Set(P.map(x=>x.t+"|"+x.p)),add=data.practice.filter(x=>x&&x.p&&Number.isFinite(x.d)&&!seen.has(x.t+"|"+x.p)).map(x=>({p:String(x.p).slice(0,40),d:+x.d,m:x.m?1:0,t:+x.t||0}));
    npr=add.length;if(npr)ls.set("cg-practice",[...P,...add])}
  // Field practice: add the sessions this phone doesn't have (same id = same session)
  let nf=0;{const FL=fieldAll(),goneF=ls.get("cg-gone-field",[]),back=[];
    for(const S of fieldClean(data.field)){if(FL.some(x=>x.id===S.id)||(auto&&goneF.includes(S.id)))continue;FL.push(S);nf+=S.throws.length;back.push(S.id)}
    if(back.length){ls.set("cg-field",FL.sort((a,b)=>a.t-b.t));if(!auto)ls.set("cg-gone-field",goneF.filter(id=>!back.includes(id)))}}
  // Disc library: add discs this phone doesn't have (matched by name), fill in missing details
  let nd=0;if(Array.isArray(data.discs)){const L=discs();for(const d of data.discs){if(!d||!d.name)continue;const m=L.find(x=>x.name===d.name);
    if(!m){L.push({...d,id:d.id||"d"+Date.now().toString(36)+nd});nd++}else for(const k of Object.keys(d))if(m[k]==null||m[k]==="")m[k]=d[k]}saveDiscs(L)}
  for(const [k,u] of Object.entries(data.photos||{})){try{if(!(await photoDB.get(k))){await photoDB.put(k,await dataURLToBlob(u));np++}}catch{}}
  const list=(Array.isArray(data)?data:data.rounds||[]).map(norm).filter(r=>r&&r.id&&(r.par||COURSES[r.course]));
  let gone=ls.get("cg-gone-rounds",[]);
  const fresh=list.filter(r=>!rounds.some(x=>x.id===r.id)&&!(auto&&gone.includes(r.id)));
  if(!auto&&gone.length){const back=new Set(fresh.map(r=>r.id));ls.set("cg-gone-rounds",gone.filter(id=>!back.has(id)))}
  rounds.push(...fresh);if(coll)fresh.forEach(r=>persist(r));else ls.set("cr-rounds2",rounds);
  return{fresh:fresh.length,dupe:list.length-fresh.length,nc,nd,np,npr,nf,ids:new Set(list.map(r=>r.id))};
}
let pendingRestore=null;
function previewRestore(data,label){
  const S=backupSummary(data);
  if(!S.rounds&&!S.courses&&!S.discs&&!S.practice&&!S.field)throw new Error("empty");
  pendingRestore={data,label};
  const row=(a,n,k,w)=>n?`<tr><td>${a}</td><td class="num">${n}</td><td>${k?`${k} new to this phone`:"all already here"}${w||""}</td></tr>`:"";
  const any=S.newRounds||S.newCourses||S.newDiscs||S.newPractice||S.newField||S.photos;
  $("rsbody").innerHTML=`<p style="margin:0 0 6px">${esc(label)}${S.exported&&!isNaN(Date.parse(S.exported))?`, made ${whenTxt(Date.parse(S.exported))}`:""}.</p>
    <table class="rstab">${row("Rounds",S.rounds,S.newRounds,S.from?` · ${esc(S.from)}${S.to!==S.from?" to "+esc(S.to):""}`:"")}${row("Courses",S.courses,S.newCourses)}${row("Discs",S.discs,S.newDiscs)}${row("Practice putts",S.practice,S.newPractice)}${row("Field throws",S.field,S.newField)}${S.photos?`<tr><td>Photos</td><td class="num">${S.photos}</td><td>added if missing</td></tr>`:""}</table>
    ${S.players.length?`<p class="note" style="margin:0 0 6px">Players: ${esc(S.players.slice(0,8).join(", "))}</p>`:""}
    <p class="note" style="margin:0">${any?"Nothing on this phone is removed or overwritten. Only the missing items are added.":"This phone already has everything in this backup."}</p>`;
  $("rsgo").hidden=!any;$("rsd").showModal();
}
$("rsgo").onclick=async()=>{
  const P=pendingRestore;if(!P)return;pendingRestore=null;$("rsd").close();if($("bkd").open)$("bkd").close();
  try{const c=await mergeBackup(P.data);
    // if every round on this phone is also in that file, the file IS an up-to-date backup
    if(rounds.every(r=>c.ids.has(r.id))&&!ls.get("cg-backup",null))ls.set("cg-backup",{t:Date.now(),n:rounds.length,stamp:dataStamp(),where:"restore"});
    renderCard();renderHist();safetyCopy();
    bkSay(`Restored ${plural(c.fresh,"round")} (${c.dupe} already here)${c.nc?`, ${plural(c.nc,"course")}`:""}${c.nd?`, ${plural(c.nd,"disc")}`:""}${c.npr?`, ${plural(c.npr,"practice putt")}`:""}${c.nf?`, ${plural(c.nf,"field throw")}`:""}${c.np?`, ${plural(c.np,"photo")}`:""}.`);
  }catch(err){oops(err,"The restore hit a problem")}
};
$("restoreb").onclick=()=>$("restore").click();
$("restore").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  try{previewRestore(JSON.parse(await f.text()),"Backup file "+f.name)}catch{bkSay("That file isn't a Chain Gang backup.")}
};

// ---- Safety copies: the last few backups, kept in IndexedDB (a second storage area in the browser, separate from the one the app normally uses) ----
const safeDB=(()=>{
  let dbp=null;
  const open=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open("chaingang-safe",1);r.onupgradeneeded=()=>r.result.createObjectStore("snaps");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const run=(mode,fn)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction("snaps",mode),q=fn(t.objectStore("snaps"));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
  return{put:(k,v)=>run("readwrite",st=>st.put(v,k)),get:k=>run("readonly",st=>st.get(k)),del:k=>run("readwrite",st=>st.delete(k)),keys:()=>run("readonly",st=>st.getAllKeys())};
})();
async function snapList(){try{const out=[];for(const k of (await safeDB.keys()).sort((a,b)=>b-a)){const v=await safeDB.get(k);if(v)out.push({k,t:v.t,n:v.n})}return out}catch{return[]}}
async function safetyCopy(){ // called after anything worth keeping changes; skips when nothing changed
  try{
    if(rounds.length||practice().length||fieldCount()){const st=dataStamp();
      if(ls.get("cg-safe-stamp","")!==st){const t=Date.now();await safeDB.put(t,{t,n:rounds.length,json:JSON.stringify(await backupObject(false))});ls.set("cg-safe-stamp",st);
        // keep the newest six, plus whichever copy holds the most rounds (so a bad day can never push out the fullest copy)
        const L=await snapList(),full=L.reduce((a,b)=>b.n>a.n?b:a,L[0]);for(const x of L.slice(6))if(x!==full)await safeDB.del(x.k)}}
    const L=await snapList();safeInfo=L.reduce((a,b)=>!a||b.n>a.n?b:a,null);
    if(!rounds.length)renderBackup();
  }catch{}
}
async function renderBkd(){
  let keep="";try{if(navigator.storage&&navigator.storage.persisted){const p=await navigator.storage.persisted(),e=navigator.storage.estimate?await navigator.storage.estimate():null,mb=e&&e.usage?` It is using ${(e.usage/1048576).toFixed(1)} MB.`:"";
    keep=p?`✅ Locked in: this browser has promised not to clear Chain Gang's data to free up space.${mb}`:`ℹ️ This browser may clear saved data if the phone runs very low on space. Installing the app to your home screen (browser menu, then "Add to Home screen") makes it keep the data.${mb}`}}catch{}
  $("bkpersist").textContent=keep||"Your rounds are saved in this browser's storage.";
  const L=await snapList();
  $("bksnaps").innerHTML=L.length?L.map(x=>`<div class="snap"><span>${whenTxt(x.t)} · ${plural(x.n,"round")}</span><button type="button" data-snap="${x.k}">Look inside</button></div>`).join(""):`<p class="note" style="margin:0">No safety copies yet. The first one is made after your first saved round.</p>`;
  $("bkdrive").hidden=!GOOGLE_CLIENT_ID;if(!GOOGLE_CLIENT_ID)return;
  const G=gd();
  $("gdbody").innerHTML=G?`<p style="margin:0 0 8px">✅ Connected${G.email?` as <b>${esc(G.email)}</b>`:""}. After every saved round the app updates two things in the <b>Chain Gang</b> folder of your Drive: a backup file, and a Google Sheet with a row for every round, hole and throw.</p>
      <div class="row"><button type="button" class="primary" id="gdsync">☁ Sync now</button>${G.sheet?`<a class="btn" href="https://docs.google.com/spreadsheets/d/${esc(G.sheet)}" target="_blank" rel="noopener">📊 Open my stats sheet</a>`:""}<button type="button" id="gdoff">Disconnect</button></div>`
    :`<p style="margin:0 0 8px">Keep a copy of everything in <b>your own</b> Google Drive, updated after every round, plus a Google Sheet of your stats you can chart any way you like. A new phone gets everything back by connecting to the same Google account.</p>
      <p class="note" style="margin:0 0 8px">Google will ask for one permission: files this app creates. Chain Gang cannot see anything else in your Drive, and the developer never sees your data.</p>
      <div class="row"><button type="button" class="primary" id="gdconnect">☁ Connect Google Drive</button></div>`;
}
$("bkmore").onclick=async()=>{await renderBkd();$("bkd").showModal()};
document.addEventListener("click",async e=>{
  const sn=e.target.closest("[data-snap]");
  if(sn){try{const v=await safeDB.get(+sn.dataset.snap);previewRestore(JSON.parse(v.json),"Safety copy from "+whenTxt(v.t))}catch{bkSay("That safety copy can't be read.")}return}
  if(e.target.closest("#gdconnect")){$("bkd").close();driveSync({connect:true});return}
  if(e.target.closest("#gdsync")){$("bkd").close();driveSync();return}
  if(e.target.closest("#gdoff")){driveOff();$("bkd").close()}
});
$("gdnow").onclick=()=>driveSync();

// ---------- Google Drive: a backup file and a stats sheet in the player's own Drive ----------
// How it works: the app asks Google for a short pass (an "access token", good for about an hour) limited to
// "files this app created" (the drive.file permission). With that pass it talks to Google's Drive and Sheets web APIs.
// Nothing goes through a DANalytics server, and there is no password anywhere in this code.
const GD_SCOPE="https://www.googleapis.com/auth/drive.file",GD_API="https://www.googleapis.com/drive/v3",GD_UP="https://www.googleapis.com/upload/drive/v3",GS_API="https://sheets.googleapis.com/v4/spreadsheets";
const GD_FOLDER="application/vnd.google-apps.folder",GD_SHEET="application/vnd.google-apps.spreadsheet",GD_FILE="chain-gang-backup.json";
const gd=()=>ls.get("cg-gdrive",null); // {email, folder, file, sheet, t, n, err}
let gTok=null;
async function gToken(consent){
  if(gTok&&gTok.exp>Date.now()+60000)return gTok.t;
  if(!navigator.onLine)throw new Error("You're offline. Google Drive will catch up the next time you sync.");
  await loadScript("https://accounts.google.com/gsi/client");
  if(!window.google||!google.accounts||!google.accounts.oauth2)throw new Error("Google's sign-in script did not load.");
  return new Promise((ok,no)=>{
    const G=gd(),tc=google.accounts.oauth2.initTokenClient({client_id:GOOGLE_CLIENT_ID,scope:GD_SCOPE,
      callback:r=>{if(!r||r.error||!r.access_token)return no(new Error(r&&r.error==="access_denied"?"Google Drive was not allowed, so nothing was sent.":"Google sign-in did not finish."));
        if(google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(r,GD_SCOPE))return no(new Error("Tick the Google Drive box on Google's screen so the app can save your backup."));
        gTok={t:r.access_token,exp:Date.now()+(+r.expires_in||3600)*1000};ok(gTok.t)},
      error_callback:e=>no(new Error(e&&e.type==="popup_failed_to_open"?"The browser blocked Google's sign-in window. Tap Sync again.":e&&e.type==="popup_closed"?"Google's sign-in window was closed before it finished.":"Google sign-in did not finish."))});
    tc.requestAccessToken({prompt:consent?"consent":"",...(G&&G.email?{login_hint:G.email}:{})});
  });
}
// One request to Google with the pass attached. soft = hand back "not found" answers instead of stopping.
async function gFetch(url,opt={},soft){
  const r=await fetch(url,{...opt,headers:{Authorization:"Bearer "+await gToken(),...(opt.headers||{})}});
  if(r.status===401){gTok=null;throw new Error("Google's pass ran out. Tap Sync again.")}
  if(!r.ok&&!(soft&&r.status===404)){let m="";try{m=((await r.json()).error||{}).message||""}catch{}throw new Error(`Google answered ${r.status}${m?": "+m.slice(0,160):""}`)}
  return r;
}
const gJSON={"Content-Type":"application/json"},gq=v=>v.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
async function gFind(name,parent,mime){
  const q=[`name='${gq(name)}'`,"trashed=false",parent?`'${gq(parent)}' in parents`:"",mime?`mimeType='${mime}'`:""].filter(Boolean).join(" and ");
  const j=await (await gFetch(`${GD_API}/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent("files(id,name,modifiedTime)")}&spaces=drive&orderBy=${encodeURIComponent("modifiedTime desc")}&pageSize=5`)).json();
  return (j.files||[])[0]||null;
}
async function gCreate(meta,body,type){ // with no body: an empty file or folder. With a body: the file and its contents in one request.
  if(body===undefined)return (await gFetch(`${GD_API}/files?fields=id`,{method:"POST",headers:gJSON,body:JSON.stringify(meta)})).json();
  const b="chaingang"+Date.now().toString(36),payload=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: ${type}\r\n\r\n${body}\r\n--${b}--`;
  return (await gFetch(`${GD_UP}/files?uploadType=multipart&fields=id`,{method:"POST",headers:{"Content-Type":"multipart/related; boundary="+b},body:payload})).json();
}
const gUpdate=(id,body,type)=>gFetch(`${GD_UP}/files/${encodeURIComponent(id)}?uploadType=media`,{method:"PATCH",headers:{"Content-Type":type},body});
async function gPut(name,folder,text){const f=await gFind(name,folder);if(f){await gUpdate(f.id,text,"application/json");return f.id}return (await gCreate({name,parents:[folder],mimeType:"application/json"},text,"application/json")).id}

// Every marked throw as a table (used by the data tables, the Excel and CSV files and the Google sheet)
function throwTable(T){
  const cols=["round_id","date","course","layout","level","player","hole","basket","par","hole_elev_ft","hole_score","throw_no","shot_type","disc","start_lat","start_lon","end_lat","end_lon","distance_ft","to_basket_before_ft","to_basket_after_ft","elev_change_ft","gps_accuracy_ft","putt_circle","putt_made","side_ft","disc_type","disc_brand","disc_weight_g","disc_speed","disc_glide","disc_turn","disc_fade","timestamp","landed_in","shot_shape","wind_mph","wind","temp_f"];
  const rows=T.map(t=>{const d=t.disc&&discBy(t.disc)||{};return [t.round,t.date,t.courseName,t.layout,t.level,t.p,t.h+1,t.pos,t.par,t.holeElev,t.score,t.n,t.kind,t.disc||"",t.from&&t.from[0],t.from&&t.from[1],t.to&&t.to[0],t.to&&t.to[1],t.ft,t.before,t.left,t.dz,t.acc,t.circle||"",t.kind==="putt"?(t.made?"TRUE":"FALSE"):"",t.side,d.type||"",d.brand||"",d.weight??"",d.speed??"",d.glide??"",d.turn??"",d.fade??"",Number.isFinite(t.t)?new Date(t.t).toISOString():"",t.lie||"",t.shape||"",t.wind?t.wind.s:"",t.wind?t.wind.r:"",t.wind&&t.wind.f!=null?t.wind.f:""]});
  return{cols,rows};
}
// The stats sheet: tidy tables (one row per thing, one column per fact), which is the shape Sheets, Excel, R and Tableau all like best
const SHEET_TABS=["Rounds","Holes","Throws","Putting practice","About"];
function sheetData(){
  const cn=r=>r.courseName||(COURSES[r.course]||{}).name||r.course,v=x=>x==null||(typeof x==="number"&&!Number.isFinite(x))?"":x;
  const Rounds=[["round_id","date","course","layout","level","game","player","total","par","to_par","holes_played","minutes","walk_ft","notes"]],Holes=[["round_id","date","course","player","hole","basket","par","score","to_par","hole_elev_ft"]];
  for(const r of chrono(rounds)){const P=parsOf(r),mins=r.t0&&r.t1?Math.round((r.t1-r.t0)/60000):"";
    for(const p of r.players){Rounds.push([r.id,r.date,cn(r),layoutKey(r),r.level||"int",r.game||"stroke",p.name,sum(p.scores),sum(P),relOf(r,p),P.filter(x=>x>0).length,mins,v(r.walk),r.notes||""]);
      P.forEach((par,i)=>{if(par>0&&p.scores[i]>0)Holes.push([r.id,r.date,cn(r),p.name,i+1,(r.pos||{})[i+1]||"",par,p.scores[i],p.scores[i]-par,v((r.elev||{})[i+1])])})}}
  const T=throwTable(throwsPlus());
  return{Rounds,Holes,Throws:[T.cols,...T.rows.map(r=>r.map(v))],
    "Putting practice":[["player","distance_ft","circle","made","time"],...practice().map(x=>[x.p,x.d,x.d<=C1?"C1":"C2",x.m?"TRUE":"FALSE",x.t?new Date(x.t).toISOString():""])],
    About:[["Chain Gang stats"],["Written by the Chain Gang app on "+new Date().toLocaleString()],["The app rewrites the Rounds, Holes, Throws and Putting practice tabs every time it syncs."],["Build your own charts and pivot tables on NEW tabs: the app never touches tabs it did not make."],["Rounds: one row per player per round. Holes: one row per player per hole. Throws: one row per marked throw."]]};
}
async function sheetSync(G){
  if(G.sheet){const r=await gFetch(`${GD_API}/files/${encodeURIComponent(G.sheet)}?fields=id,trashed`,{},true);if(!r.ok||(await r.json()).trashed)G.sheet=""}
  if(!G.sheet){const f=await gFind("Chain Gang stats",G.folder,GD_SHEET);G.sheet=f?f.id:(await gCreate({name:"Chain Gang stats",parents:[G.folder],mimeType:GD_SHEET})).id}
  const D=sheetData(),meta=await (await gFetch(`${GS_API}/${G.sheet}?fields=${encodeURIComponent("sheets.properties(sheetId,title,gridProperties(rowCount,columnCount))")}`)).json();
  const have=(meta.sheets||[]).map(x=>x.properties),reqs=[],size=t=>({rows:D[t].length,cols:Math.max(...D[t].map(r=>r.length))});
  // a brand-new spreadsheet has one blank tab called "Sheet1" (or its translation): make it our first tab
  if(have.length===1&&!SHEET_TABS.includes(have[0].title)){reqs.push({updateSheetProperties:{properties:{sheetId:have[0].sheetId,title:SHEET_TABS[0]},fields:"title"}});have[0].title=SHEET_TABS[0]}
  for(const t of SHEET_TABS){const h=have.find(x=>x.title===t),z=size(t);
    if(!h)reqs.push({addSheet:{properties:{title:t,gridProperties:{rowCount:Math.max(200,z.rows+100),columnCount:Math.max(12,z.cols),frozenRowCount:t==="About"?0:1}}}});
    else{const g=h.gridProperties||{};if((g.rowCount||0)<z.rows||(g.columnCount||0)<z.cols)reqs.push({updateSheetProperties:{properties:{sheetId:h.sheetId,gridProperties:{rowCount:Math.max(g.rowCount||0,z.rows+100),columnCount:Math.max(g.columnCount||0,z.cols)}},fields:"gridProperties.rowCount,gridProperties.columnCount"}})}}
  if(reqs.length)await gFetch(`${GS_API}/${G.sheet}:batchUpdate`,{method:"POST",headers:gJSON,body:JSON.stringify({requests:reqs})});
  await gFetch(`${GS_API}/${G.sheet}/values:batchClear`,{method:"POST",headers:gJSON,body:JSON.stringify({ranges:SHEET_TABS.map(t=>`'${t}'`)})});
  await gFetch(`${GS_API}/${G.sheet}/values:batchUpdate`,{method:"POST",headers:gJSON,body:JSON.stringify({valueInputOption:"RAW",data:SHEET_TABS.map(t=>{const z=size(t);return{range:`'${t}'!R1C1:R${z.rows}C${z.cols}`,majorDimension:"ROWS",values:D[t]}})})});
}
// Sync = 1) bring in anything Drive has that this phone is missing, 2) write the backup file, 3) rewrite the stats sheet.
async function driveSync(opt={}){
  if(!GOOGLE_CLIENT_ID||driveBusy||(!gd()&&!opt.connect))return;
  driveBusy=true;renderBackup();if(!opt.quiet)bkSay(opt.connect?"Opening Google sign-in…":"Saving to Google Drive…");
  try{
    await gToken(opt.connect);
    const G=gd()||{};
    if(!G.email){try{G.email=((await (await gFetch(`${GD_API}/about?fields=${encodeURIComponent("user(emailAddress)")}`)).json()).user||{}).emailAddress||""}catch{}}
    if(G.folder){const r=await gFetch(`${GD_API}/files/${encodeURIComponent(G.folder)}?fields=id,trashed`,{},true);if(!r.ok||(await r.json()).trashed){G.folder="";G.file="";G.sheet=""}}
    if(!G.folder){const f=await gFind("Chain Gang",null,GD_FOLDER);G.folder=f?f.id:(await gCreate({name:"Chain Gang",mimeType:GD_FOLDER})).id}
    ls.set("cg-gdrive",G);
    // 1. what is already in Drive? Add anything this phone is missing (another phone's rounds, or everything on a new phone)
    let added=0;const f=await gFind(GD_FILE,G.folder);G.file=f?f.id:"";
    if(f){const r=await gFetch(`${GD_API}/files/${encodeURIComponent(f.id)}?alt=media`);let data=null;try{data=await r.json()}catch{}
      if(data&&data.app==="chain-gang"){added=(await mergeBackup(data,true)).fresh;if(added){renderCard();renderHist()}}}
    // 2. the backup file, plus one copy per month so there is always an older version to go back to
    const text=JSON.stringify(await backupObject(false));
    if(G.file)await gUpdate(G.file,text,"application/json");else G.file=(await gCreate({name:GD_FILE,parents:[G.folder],mimeType:"application/json"},text,"application/json")).id;
    await gPut(`chain-gang-backup-${today().slice(0,7)}.json`,G.folder,text);
    // 3. the stats sheet. If only this part fails, the backup itself is still safe.
    let sheetErr="";try{await sheetSync(G)}catch(e){sheetErr=e.message||String(e)}
    G.t=Date.now();G.n=rounds.length;G.err=sheetErr?"The backup file is saved, but the stats sheet did not update. "+sheetErr:"";ls.set("cg-gdrive",G);
    driveBusy=false;markBacked("drive");safetyCopy();
    bkSay(`${opt.connect?"Google Drive is connected. ":""}Saved ${plural(rounds.length,"round")} to your Google Drive${added?`, and brought ${plural(added,"round")} over from Drive`:""}.${sheetErr?" The stats sheet did not update: "+sheetErr:""}`);
  }catch(e){const G=gd(),m=e&&e.message||String(e);if(G){G.err=m;ls.set("cg-gdrive",G)}bkSay("Google Drive: "+m)}
  finally{driveBusy=false;renderBackup()}
}
// After a saved round: sync by itself when online. Offline, the orange light stays on until the next sync.
function driveAuto(){if(GOOGLE_CLIENT_ID&&gd()&&navigator.onLine)driveSync({quiet:true})}
function driveOff(){
  try{if(gTok&&window.google)google.accounts.oauth2.revoke(gTok.t,()=>{})}catch{}
  gTok=null;localStorage.removeItem("cg-gdrive");renderBackup();bkSay("Google Drive is disconnected. The files already in your Drive stay there.");
}

function renderHist(){
  renderBackup();
  const k=draft.course,c=COURSES[k],ns=names();
  // Player = whoever you picked, else the first name on the card. Opponent = your pick, else the next name on the card.
  // (Before, both lists could land on the same person, so head-to-head stayed empty after a two-player round.)
  const on=draft.players.map(p=>p.name);
  let keepA=histPick.a&&ns.includes(histPick.a)?histPick.a:on.find(x=>ns.includes(x))||ns[0];
  let keepB=histPick.b&&ns.includes(histPick.b)&&histPick.b!==keepA?histPick.b:on.find(x=>x!==keepA)||ns.find(x=>x!==keepA)||keepA;
  $("pa").innerHTML=ns.map(x=>`<option>${esc(x)}</option>`).join("");$("pb").innerHTML=ns.map(x=>`<option>${esc(x)}</option>`).join("");
  $("pa").value=keepA;$("pb").value=keepB;
  const A=$("pa").value,B=$("pb").value;
  $("histsub").textContent=`${c.name.replace(/ \(\d+\)$/,"")} · ${holesLabel()}. Pick another course at the top to see its history.`;
  $("allrounds").innerHTML=`🗂 Saved rounds (${rounds.length})<small>every course · open, share or delete</small>`;
  const LK=draftKey(),all=chrono(rounds),cr=all.filter(r=>r.course===k&&layoutKey(r)===LK);
  const series=nm=>cr.filter(r=>r.players.some(p=>p.name===nm)).map(r=>{const p=r.players.find(q=>q.name===nm);return{r,p,rel:relOf(r,p)}});
  const sa=series(A);
  $("sN").textContent=sa.length;$("sBest").textContent=sa.length?fmt(Math.min(...sa.map(x=>x.rel))):"–";
  const l5=sa.slice(-5);$("sAvg").textContent=l5.length?fmt(sum(l5.map(x=>x.rel))/l5.length):"–";
  renderForecast(A,sa);
  drawChart([{nm:A,pts:sa,col:"var(--acc)"},...(B&&B!==A?[{nm:B,pts:series(B),col:"var(--jun)"}]:[])]);

  // Head-to-head: gross, net (handicap from rounds before each one) and holes won
  const both=cr.filter(r=>r.players.some(p=>p.name===A)&&r.players.some(p=>p.name===B));
  if(!B||A===B||!both.length)$("h2h").innerHTML=`<div class="empty">Save a round with both players to start the rivalry.</div>`;
  else{let g=[0,0,0],nt=[0,0,0],h=[0,0];
    for(const r of both){const pa=r.players.find(p=>p.name===A),pb=r.players.find(p=>p.name===B),ga=sum(pa.scores),gb=sum(pb.scores);
      const st=strokes([A,B],k,all.indexOf(r),all,LK);
      g[ga<gb?0:ga>gb?1:2]++;const na=ga-st[0],nb=gb-st[1];nt[na<nb?0:na>nb?1:2]++;
      pa.scores.forEach((s,i)=>{if(!s||!pb.scores[i])return;if(s<pb.scores[i])h[0]++;else if(s>pb.scores[i])h[1]++});}
    const line=(lab,a,b,t)=>`<b class="num a">${a}</b><span class="l">${lab}${t?`<br>${t} tied`:""}</span><b class="num">${b}</b>`;
    $("h2h").innerHTML=`<div class="h2h"><span class="a">${esc(A)}</span><span></span><span>${esc(B)}</span>${line("Rounds won",g[0],g[1],g[2])}${line("Net (handicap)",nt[0],nt[1],nt[2])}${line("Holes won",h[0],h[1],0)}</div>`;}

  const ms=milestones(rounds).filter(m=>m.name===A).reverse().slice(0,10);
  $("ms").innerHTML=ms.length?ms.map(m=>`<li><span>${esc(m.date.slice(5))}</span>${esc(m.text)}</li>`).join(""):`<li class="empty">Milestones show up as you play.</li>`;

  renderThrowStats(A);
  $("hbh").textContent=`Where ${A||"you"} gains and loses strokes (avg vs par)`;
  const PL=new Set(played());
  const sh=sa.filter(x=>[...PL].every(i=>x.p.scores[i]>0)); // only rounds that scored every hole in today's layout
  $("hbars").innerHTML=sh.length?c.par.map((par,i)=>{if(!PL.has(i))return "";
    const a=sum(sh.map(x=>x.p.scores[i]-(parsOf(x.r)[i]??par)))/sh.length,w=Math.min(50,Math.abs(a)*25);
    return `<div class="hbar"><span class="num">#${i+1}</span><span class="track"><i style="left:${a>=0?50:50-w}%;width:${w}%;background:${a>0?"var(--bad)":"var(--good)"}"></i></span><span class="num ${cls(Math.round(a*10))}" style="text-align:right">${a>0?"+":""}${a.toFixed(2)}</span></div>`}).join(""):`<div class="empty">Save a round to see the toughest holes.</div>`;

  $("list").innerHTML=cr.length?cr.slice().reverse().map(r=>`<li><span>${esc(r.date)}<span class="ps num">${r.players.map(p=>{const v=relOf(r,p);return ` · ${esc(p.name)} <b class="${cls(v)}">${sum(p.scores)} (${fmt(v)})</b>`}).join("")}</span><small>${esc(r.notes||"")}</small></span><span style="display:flex;gap:6px"><button data-recap="${esc(r.id)}">Recap</button><button data-del="${esc(r.id)}">Delete</button></span></li>`).join(""):`<li class="empty" style="display:block">No rounds on this course yet.</li>`;
}
$("pa").onchange=()=>{histPick.a=$("pa").value;renderHist()};$("pb").onchange=()=>{histPick.b=$("pb").value;renderHist()};
$("list").addEventListener("click",e=>{
  const rc=e.target.closest("button[data-recap]");if(rc){const r=rounds.find(x=>x.id===rc.dataset.recap);if(r)openRecap(r);return}
  const b=e.target.closest("button[data-del]");if(!b)return;
  if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Confirm";setTimeout(()=>{if(b.isConnected){b.dataset.arm="";b.textContent="Delete"}},3000);return}
  deleteRound(b.dataset.del);
});

const svg=$("chart");let last=[];
function drawChart(sets){last=sets;
  const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
  const pts=sets.flatMap(s=>s.pts);
  if(!pts.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" opacity=".55" font-size="14">Save a round to start your trend</text>`;return}
  const dates=[...new Set(pts.map(x=>x.r.date))].sort(),pad={l:34,r:10,t:22,b:24};
  const v=pts.map(x=>x.rel);let lo=Math.min(0,...v)-1,hi=Math.max(0,...v)+1;
  const x=d=>pad.l+(dates.length<2?0.5:dates.indexOf(d)/(dates.length-1))*(W-pad.l-pad.r),y=t=>pad.t+(hi-t)*(H-pad.t-pad.b)/(hi-lo);
  const step=hi-lo>12?4:hi-lo>6?2:1;let g="";
  for(let t=Math.ceil(lo/step)*step;t<=hi;t+=step)g+=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${y(t)}" y2="${y(t)}" stroke="currentColor" opacity="${t===0?.45:.12}"/><text x="${pad.l-6}" y="${y(t)+4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${fmt(t)}</text>`;
  sets.forEach((s,si)=>{if(!s.pts.length)return;
    const ma=s.pts.map((_,i)=>{const w=s.pts.slice(Math.max(0,i-4),i+1);return sum(w.map(q=>q.rel))/w.length});
    g+=`<path d="${ma.map((t,i)=>(i?"L":"M")+x(s.pts[i].r.date).toFixed(1)+","+y(t).toFixed(1)).join("")}" fill="none" stroke="${s.col}" stroke-width="3"/>`+
      s.pts.map(q=>`<circle cx="${x(q.r.date)}" cy="${y(q.rel)}" r="3.5" fill="${s.col}" opacity=".55"><title>${esc(s.nm)} ${esc(q.r.date)}: ${fmt(q.rel)}</title></circle>`).join("")+
      `<text x="${si?W-pad.r:pad.l}" y="14" text-anchor="${si?"end":"start"}" font-size="12" font-weight="600" fill="${s.col}">${esc(s.nm)} (5-round avg)</text>`});
  const lb=W<520?[0,dates.length-1]:[0,Math.floor((dates.length-1)/2),dates.length-1];
  g+=[...new Set(lb)].map(i=>`<text x="${x(dates[i])}" y="${H-6}" text-anchor="${i===0?"start":i===dates.length-1?"end":"middle"}" font-size="12" fill="currentColor" opacity=".6">${esc(dates[i].slice(5))}</text>`).join("");
  svg.innerHTML=g;
}
const ro=new ResizeObserver(()=>drawChart(last));ro.observe(svg);



// Merge rounds from the old storage key once, drop duplicates, then clear the old key
{const seen=new Set();rounds=[...ls.get("cr-rounds2",[]),...ls.get("cr-rounds",[])].map(norm).filter(Boolean).map((r,i)=>r.id?r:{...r,id:"r"+(r.saved||0)+"-"+i}).filter(r=>{const k=r.id;if(seen.has(k))return false;seen.add(k);return true});
 if(localStorage.getItem("cr-rounds")!==null){ls.set("cr-rounds2",rounds);localStorage.removeItem("cr-rounds")}}
// ---------- Photos: stored in IndexedDB ----------
// IndexedDB is the browser's built-in database for bigger things like pictures. Regular
// localStorage only holds about 5 MB, which a handful of photos would fill.
const photoDB=(()=>{
  let dbp=null;
  const open=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open("chaingang",1);
    r.onupgradeneeded=()=>r.result.createObjectStore("photos");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const run=(mode,fn)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction("photos",mode),req=fn(t.objectStore("photos"));
    t.oncomplete=()=>res(req&&req.result);t.onerror=()=>rej(t.error)}));
  return{get:k=>run("readonly",st=>st.get(k)),put:(k,v)=>run("readwrite",st=>st.put(v,k)),del:k=>run("readwrite",st=>st.delete(k)),
    keys:()=>run("readonly",st=>st.getAllKeys())};
})();
const photoKey=(course,hole)=>course+"|"+hole;
// Shrink a phone photo (often 4 to 7 MB) to about 1000 px wide, roughly 100 KB
async function shrinkPhoto(file){
  const bmp=await createImageBitmap(file,{imageOrientation:"from-image"});
  const k=Math.min(1,900/Math.max(bmp.width,bmp.height)),cv=document.createElement("canvas");
  cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);cv.getContext("2d").drawImage(bmp,0,0,cv.width,cv.height);
  return new Promise(res=>cv.toBlob(res,"image/jpeg",0.66));
}
const blobToDataURL=b=>new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(b)});
const dataURLToBlob=u=>fetch(u).then(r=>r.blob());

// ---------- Hole tools: mark tee/basket, photo, notes ----------
let photoURL=null,toolsToken=0;
async function renderHoleTools(){
  const c=COURSES[draft.course],h=sel+1,X=hp(sel),g={tee:X.tee,basket:X.basket};
  if(X.list){const letters=[...new Set(Object.values(c.pos).flat().map(p=>p.id))].sort();
    $("posbar").hidden=false;
    $("posbar").innerHTML=`<span class="lbl">Basket</span>`+X.list.map(p=>`<button data-pos="${esc(p.id)}" aria-pressed="${p.id===X.pos.id}"><b>${esc(p.id)}</b>${p.ft?p.ft+"′":""} · par ${level()==="adv"&&p.par2!=null?p.par2:p.par}</button>`).join("")+
      `<span class="all">All holes:${letters.map(L=>`<button data-allpos="${esc(L)}" aria-label="Set every hole to ${esc(L)}">${esc(L)}</button>`).join("")}</span>`;
  }else $("posbar").hidden=true;
  $("mtee").textContent=g.tee?"⛳ Tee marked ✓":"⛳ Mark tee here";$("mtee").classList.toggle("set",!!g.tee);
  $("mbasket").textContent=g.basket?"🥏 Basket marked ✓":"🥏 Mark basket here";$("mbasket").classList.toggle("set",!!g.basket);
  if(document.activeElement!==$("hnotes"))$("hnotes").value=c.notes[h]||"";
  $("hnme").checked=!!(c.noteMe||{})[h];
  const token=++toolsToken;let blob=null;
  try{blob=await photoDB.get(photoKey(draft.course,h))}catch{}
  if(token!==toolsToken)return; // the user moved to another hole while this loaded
  if(photoURL){URL.revokeObjectURL(photoURL);photoURL=null}
  if(blob){photoURL=URL.createObjectURL(blob);$("himg").src=photoURL;$("himg").alt=`Photo of hole ${h}`;$("hfig").hidden=false;$("hphotob").textContent="📷 Replace photo"}
  else{$("hfig").hidden=true;$("himg").removeAttribute("src");$("hphotob").textContent="📷 Photo"}
}
const armed={};
function markSpot(which,from){
  const c=COURSES[draft.course],h=sel+1,btn=from||$(which==="tee"?"mtee":"mbasket");
  if(!navigator.geolocation||!isSecureContext){$("msg").textContent="Marking spots needs the installed app or an https:// address.";return}
  const already=which==="basket"?hp(sel).basket:(c.gps[h]||{}).tee;
  if(already&&!armed[which]){armed[which]=1;btn.textContent="Tap again to move it here";setTimeout(()=>{armed[which]=0;renderHoleTools();renderPlay()},3000);return}
  armed[which]=0;btn.textContent="Getting GPS fix…";
  const key=draft.course;
  // getFix() shares the live-distance GPS stream when it is on, so two GPS requests never fight each other
  getFix().then(f=>{
    const acc=f.acc,spot=f.pt,ap=which==="basket"&&posList(c,h)&&activePos(h);
    if(ap)ap.basket=spot;else c.gps[h]={...(c.gps[h]||{}),[which]:spot};saveCourses();
    $("msg").textContent=`Hole ${h} ${ap?"basket "+ap.id:which} marked (accurate to about ${acc} ft${acc>40?". Try again in the open for a better fix":""}).`;
    renderCard();
    const L=posList(c,h);
    // Marking a tee affects every basket position on that hole
    Promise.all((which==="tee"&&L?L.filter(q=>q.basket):[ap||null]).map(q=>lookupElev(key,h,q))).then(r=>{if(r.some(Boolean)&&draft.course===key){renderMap();renderPlay()}});
  },err=>{$("msg").textContent=err.message;renderHoleTools();renderPlay()});
}
// ---------- Mark your throw ----------
// Every throw is one tidy record (one row = one throw), so the data drops straight into R later:
// {id, p:player, h:hole index, n:throw number, kind:"drive"|"approach"|"putt", from:[lat,lon,alt?], to:[lat,lon,alt?]|null,
//  ft:distance thrown, before:ft to basket before, left:ft to basket after, dz:elevation change (phone GPS),
//  acc:GPS accuracy ft, disc, circle:"C1"|"C2", made:true|false (putts only), t:time}
// C1 = inside 33 ft (10 m), C2 = 33 to 66 ft (20 m): the standard putting circles.
const C1=33,C2=66;
draft.throws=draft.throws||[];
// ---- My discs: a personal library that stays on this phone across rounds and courses ----
// {id, name, type: driver|fairway|midrange|putter, brand, weight (g), speed, glide, turn, fade, bag: true if in the bag now}
const DTYPES=["driver","fairway","midrange","putter"];
function discs(){let L=ls.get("cg-discs",null);
  if(!L){L=ls.get("cg-bag",[]).map((n,i)=>({id:"d"+Date.now().toString(36)+i,name:n,type:"",bag:true}));ls.set("cg-discs",L)} // older simple bag
  return L}
const saveDiscs=L=>{ls.set("cg-discs",L);caddySoon()};
const discBy=name=>discs().find(d=>d.name===name)||null;
const bag=()=>discs().filter(d=>d.bag).map(d=>d.name);
// The disc buttons on the Play screen and the card: most used first (this player's throws in saved rounds, so the order
// never shifts under your thumb during a round), or the order you set with ▲ ▼ in My discs. ls cg-discorder = "used" | "mine"
const discOrder=()=>ls.get("cg-discorder","used")==="mine"?"mine":"used";
let useCount=null;
function bagOrder(pn){const B=bag();if(discOrder()==="mine")return B;
  if(!useCount||useCount.r!==rounds||useCount.n!==rounds.length){const m={};for(const t of allThrows())if(t.disc&&t.kind!=="field"){const k=t.p+"|"+t.disc;m[k]=(m[k]||0)+1}useCount={r:rounds,n:rounds.length,m}}
  const c=x=>useCount.m[pn+"|"+x]||0;return B.map((x,i)=>[x,i]).sort((a,b)=>c(b[0])-c(a[0])||a[1]-b[1]).map(a=>a[0])}
// each player picks their own disc: draft.discs = {name: disc}
const curDisc=()=>(draft.discs||{})[draft.players[thrower()].name]||null;
function setDisc(v){draft.discs=draft.discs||{};draft.discs[draft.players[thrower()].name]=v||null}
// "Track throws for": one player only (ls cg-track = their name), or everyone (""). Never picked = null.
// Scores still work for every player with − and +; only Mark throw, putts, penalties and the disc picker follow this.
const trackPick=()=>ls.get("cg-track",null);
function tracked(){const n=trackPick();return n&&draft.players.length>1?draft.players.findIndex(p=>p.name===n):-1}
function thrower(){const n=draft.players.length,t=tracked();return t>=0?t:Math.min(draft.thrower||0,n-1)}
let trkOpen=false;
function trackRow(){const n=draft.players.length;if(n<2)return "";const t=tracked(),open=trkOpen||trackPick()===null;
  return `<div class="ptrk"><button type="button" class="ptrkb" data-trk aria-expanded="${open}">${t>=0?`🔒 Tracking throws for ${esc(draft.players[t].name)} only`:"👥 Tracking throws for everyone"} <small>change</small></button>`+
    (open?`<div class="ptrkrow" role="group" aria-label="Track throws for"><span>Whose throws do you mark?</span>${draft.players.map((p,k)=>`<button type="button" data-trkset="${esc(p.name)}" aria-pressed="${t===k}" style="--pc:${PCOL[k]}">${esc(p.name)} only</button>`).join("")}<button type="button" data-trkset="" aria-pressed="${t<0&&trackPick()!==null}">Everyone</button><small>Scores still work for everyone with − and +. Remembered on this phone.</small></div>`:"")+`</div>`}
const myThrows=(h,pn)=>draft.throws.filter(t=>t.h===h&&t.p===pn).sort((a,b)=>a.n-b.n);
function lieOf(h,pn){ // where this player's disc is now on hole h
  const L=myThrows(h,pn);for(let k=L.length-1;k>=0;k--){if(L[k].made)return null;if(L[k].to)return L[k].to;if(L[k].from)return L[k].from}
  return hp(h).tee||null}
// When live distance is on, use its next GPS reading (asking for a second one at the same time can stall on some phones)
let lastFix=null,fixWaiters=[];
const fixOf=p=>({pt:[+p.coords.latitude.toFixed(7),+p.coords.longitude.toFixed(7),...(p.coords.altitude!=null?[Math.round(p.coords.altitude*3.28084*10)/10]:[])],acc:Math.round(p.coords.accuracy*3.28084)});
function gotFix(p){lastFix={...fixOf(p),t:Date.now()};wxSoon(lastFix.pt);const w=fixWaiters;fixWaiters=[];w.forEach(f=>f(lastFix))}
function getFix(){
  if(watchId!==null)return new Promise(ok=>{let done=false;const fin=f=>{if(!done){done=true;ok(f)}};fixWaiters.push(fin);
    setTimeout(()=>{if(lastFix&&Date.now()-lastFix.t<60000)fin(lastFix)},2500);setTimeout(()=>fin(null),20000)}).then(f=>f||Promise.reject(new Error("Couldn't get a GPS fix. Try again in the open.")));
  return new Promise((ok,no)=>{
  if(!navigator.geolocation||!isSecureContext)return no(new Error("Marking throws needs the installed app or an https:// address."));
  navigator.geolocation.getCurrentPosition(p=>ok(fixOf(p)),
    e=>no(new Error(e.code===1?"Location permission was blocked. Allow it in your browser settings.":"Couldn't get a GPS fix. Try again in the open.")),{enableHighAccuracy:true,maximumAge:0,timeout:25000})})}
const circleOf=d=>d==null?null:d<=C1?"C1":d<=C2?"C2":null;
// Marked throws keep score by themselves, but only once the disc is in the basket:
// hole score = throws + penalty strokes, written when a throw is marked "made". Until then the hole is "in progress"
// and its score stays empty. (That was the false-ace bug: the first marked drive used to write a score of 1.)
const penOf=(name,h)=>(draft.pen||{})[name+"|"+h]||0;
const holedOut=(h,name)=>draft.throws.some(t=>t.h===h&&t.p===name&&t.made);
function autoScore(pl,h){if(!holedOut(h,pl.name))return;pl.scores[h]=myThrows(h,pl.name).length+penOf(pl.name,h);stamp(pl.name,h)}
function addThrow(o){
  const pl=draft.players[thrower()],h=sel,L=myThrows(h,pl.name);
  const t={id:"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),p:pl.name,h,n:L.length+1,t:Date.now(),...(curDisc()?{disc:curDisc()}:{}),...o};
  if(!t.kind)t.kind=t.n===1?"drive":"approach";
  if(t.kind!=="putt"){Object.assign(t,windOf(t.from,t.to)); // the wind at this moment, when live weather is on
    if(voiceTags&&Date.now()-voiceTags.t<45000){const {t:_,...tags}=voiceTags;Object.assign(t,tags)}voiceTags=null}
  const was=holeDone(h);
  draft.throws.push(t);
  // a made throw finishes the hole: fill in the score from the throws (tap − or + to fix it)
  autoScore(pl,h);
  if(t.made)$("msg").textContent=`${pl.name}: ${pl.scores[h]} on #${h+1}, counted from your throws.`;
  saveDraft();renderCard();if(t.made)cheerSoon(draft.players.indexOf(pl),h,350);
  if(!was&&holeDone(h)){if(!(t.made&&pl.scores[h]===1))startAuto();setTimeout(holeFinished,60)} // not after an ace: let the party play
  return t;
}
async function markThrow(ev,opt={}){
  const pl=draft.players[thrower()],h=sel,X=hp(h),btn=ev&&ev.currentTarget||$("tmark")||$("pmark");
  if(btn){btn.disabled=true;btn.textContent="Getting GPS fix…"}
  try{const f=await getFix(),L=myThrows(h,pl.name);
    if(!L.length&&!X.tee&&!opt.noTee){ // no tee on file: the first tap marks where you threw from
      COURSES[draft.course].gps[h+1]={...(COURSES[draft.course].gps[h+1]||{}),tee:f.pt};saveCourses();
      $("msg").textContent=`Tee for #${h+1} saved here. Throw, walk to your disc, and tap Mark throw.`;renderCard();return}
    const from=lieOf(h,pl.name)||f.pt,ft=feet(from,f.pt),B=X.basket;
    let side=null;if(B&&ft>0){const a=toXY(B,from),b=toXY(f.pt,from),L=Math.hypot(a[0],a[1]);if(L>1)side=Math.round((a[0]*b[1]-a[1]*b[0])/L)} // + = right of the line, looking at the basket
    const t=addThrow({from,to:f.pt,ft,acc:f.acc,...(B?{before:feet(from,B),left:feet(f.pt,B),...(side!=null?{side}:{})}:{}),...(from[2]!=null&&f.pt[2]!=null?{dz:Math.round((f.pt[2]-from[2])*10)/10}:{})});
    $("msg").textContent=`${pl.name} throw ${t.n}: ${ft}′${B?` · ${t.left}′ to go`:""}${f.acc>40?` (GPS is rough here, about ±${f.acc}′)`:""}.`;
  }catch(e){$("msg").textContent=e.message;renderThrows()}
}
// The throw went in the basket from outside the putting circles (a throw-in), or straight off the tee (an ace).
function holeOut(){
  const pl=draft.players[thrower()],h=sel,X=hp(h),from=lieOf(h,pl.name),B=X.basket,d=from&&B?feet(from,B):null,n=myThrows(h,pl.name).length+1;
  addThrow({kind:n===1?"drive":"approach",from,to:B?B.slice(0,2):null,ft:d||0,...(d!=null?{before:d,left:0}:{}),made:true});
}
function undoThrow(){
  const pl=draft.players[thrower()],h=sel,L=myThrows(h,pl.name),last=L[L.length-1];if(!last)return;
  draft.throws=draft.throws.filter(t=>t!==last);(draft.gone=draft.gone||[]).push(last.id);
  if(last.made){pl.scores[h]=0;stamp(pl.name,h)} // the disc is back out of the basket: the hole is open again
  saveDraft();renderCard();$("msg").textContent=`Took back ${pl.name}'s throw ${last.n} on #${h+1}.`;
}
function addPenalty(d=1){
  const pl=draft.players[thrower()],h=sel,k=pl.name+"|"+h;draft.pen=draft.pen||{};
  draft.pen[k]=Math.max(0,(draft.pen[k]||0)+d);const n=draft.pen[k];if(!n)delete draft.pen[k];
  autoScore(pl,h);saveDraft();renderCard();
  $("msg").textContent=d>0?`${pl.name}: +1 penalty stroke on #${h+1} (${n} total). It is added to the score when the disc goes in.`:`${pl.name}: took a penalty stroke off #${h+1} (${n} left).`;
}
// One tap on − or + for a player's score. The first + starts at par, or at one more than the throws already marked.
function bump(j,i,d){
  const p=draft.players[j],par=hp(i).par;let s=p.scores[i];
  const was=holeDone(i);
  if(!s){if(d<0)return;const n=myThrows(i,p.name).length+penOf(p.name,i);s=Math.max(par,n?n+1:0)}else s=Math.max(0,s+d);
  p.scores[i]=s;stamp(p.name,i);saveDraft();renderCard();cheerSoon(j,i);
  if(!was&&holeDone(i)){startAuto();setTimeout(holeFinished,60)} // after the "#msg" copy reaches the Play screen
}
function putt(made,circle){
  const pl=draft.players[thrower()],h=sel,X=hp(h),from=lieOf(h,pl.name),d=from&&X.basket?feet(from,X.basket):null;
  addThrow({kind:"putt",from,to:made&&X.basket?X.basket.slice(0,2):null,ft:made&&d!=null?d:0,...(d!=null?{before:d,left:made?0:null}:{}),circle:circle||circleOf(d)||"C2+",made});
  if(!made)$("msg").textContent=`Missed from ${d!=null?d+"′":circle}. Putt again, or tap Mark throw where it landed.`;
}
const relWord=d=>d===0?"par":d<0?(d===-1?"birdie":d===-2?"eagle":d+""):(d===1?"bogey":"+"+d);
let aceArm=0;
// The buttons that finish a hole. Inside 66 ft it is a putt (Made / Missed); farther out it is a throw-in.
function finishButtons(L,c,d,X){
  if(c)return `<button class="made" data-putt="1">✅ Made · ${c} ${d}′</button><button class="miss" data-putt="0">✗ Missed</button>`;
  if(!X.basket&&L.length)return `<button class="made" data-putt="1" data-c="C1">✅ C1</button><button class="miss" data-putt="0" data-c="C1">✗ C1</button><button class="made" data-putt="1" data-c="C2">✅ C2</button><button class="miss" data-putt="0" data-c="C2">✗ C2</button><button class="made thin" data-holeout>⛓ Threw it in</button>`;
  return `<button class="made thin" data-holeout>${!L.length?(aceArm?"🏆 Ace? Tap again":"⛓ In the basket (ace!)"):"⛓ In the basket"}</button>`;
}
function throwList(L){return L.length?`<ol>${L.map(t=>`<li>${t.kind==="putt"?(t.made?"✅":"✗")+" "+(t.circle||"putt"):(t.made?"⛓ ":"")+"#"+t.n} <b>${t.ft?t.ft+"′":""}</b>${t.disc?" · "+esc(t.disc):""}</li>`).join("")}</ol>`:""}
function renderThrows(){
  if($("play").open){renderPlay();return} // the play screen has its own, bigger version of this box
  const box=$("throwbox"),n=draft.players.length,j=thrower(),pl=draft.players[j],h=sel,X=hp(h),L=myThrows(h,pl.name);
  const lie=lieOf(h,pl.name),d=lie&&X.basket?feet(lie,X.basket):null,done=L.some(t=>t.made),c=circleOf(d),pen=penOf(pl.name,h);
  let html="";
  if(n>1)html+=tracked()>=0?trackRow():`<div class="who"><span>Throwing:</span>${draft.players.map((p,k)=>`<button data-thr="${k}" aria-pressed="${k===j}" style="--pc:${PCOL[k]}">${esc(p.name)}</button>`).join("")}</div>`+trackRow();
  const B=bagOrder(pl.name);
  html+=`<div class="bag"><span>Disc:</span><button data-disc="" aria-pressed="${!curDisc()}">Any</button>${B.map(x=>`<button data-disc="${esc(x)}" aria-pressed="${curDisc()===x}"><span class="dmini">${discSVG(discBy(x)||{name:x,id:x},{small:true})}</span>${esc(x)}</button>`).join("")}<button data-mydiscs>${B.length?"🎒 My discs":"+ Add your discs"}</button></div>`;
  if(done)html+=`<div class="go"><span class="holed">✅ ${esc(pl.name)} holed out: <b>${pl.scores[h]}</b> (${relWord(pl.scores[h]-X.par)})</span><button class="undo" data-undo>Undo</button></div>`;
  else{
    html+=`<div class="go"><button class="mark" id="tmark">${!L.length&&!X.tee?"⛳ Mark tee here":"🥏 Mark throw"+(L.length?` ${L.length+1}`:"")}</button>`+finishButtons(L,c,d,X);
    if(L.length)html+=`<button class="undo" data-undo>Undo</button>`;
    html+=`<button class="undo" data-pen="1" title="Out of bounds or other penalty">+1 penalty${pen?` (${pen})`:""}</button>`;
    if(pen)html+=`<button class="undo" data-pen="-1">−1 penalty</button>`;
    html+=`</div>`;
  }
  html+=throwList(L)+tagRows(L);
  if(!L.length)html+=`<small style="color:var(--mute)">${X.tee?"Throw from the tee, walk to your disc, then tap Mark throw. The app measures it by GPS. Your score is filled in when the disc goes in the basket.":"No tee spot yet for this hole: stand on the tee pad and tap Mark tee here."}</small>`;
  box.innerHTML=html;
  if($("tmark"))$("tmark").onclick=markThrow;
}
// Taps inside the throw box. The same handler runs on the card and on the play screen.
function throwTap(e){
  const t=e.target;
  const tk=t.closest("[data-trk]");if(tk){trkOpen=!(trkOpen||trackPick()===null);if(!trkOpen&&trackPick()===null)ls.set("cg-track","");renderThrows();return true}
  const ts=t.closest("[data-trkset]");if(ts){const v=ts.dataset.trkset;ls.set("cg-track",v);trkOpen=false;aceArm=0;const k=draft.players.findIndex(p=>p.name===v);if(k>=0)draft.thrower=k;saveDraft();renderThrows();renderMap();
    $("msg").textContent=v?`Mark throw is now for ${v} only. Everyone's scores still work with − and +.`:"Mark throw follows whoever you tap again.";return true}
  const w=t.closest("[data-thr]");if(w){const tr=tracked();if(tr>=0&&+w.dataset.thr!==tr){$("msg").textContent=`Throws are only tracked for ${draft.players[tr].name}. Tap "change" to track someone else.`;return true}
    draft.thrower=+w.dataset.thr;aceArm=0;saveDraft();renderThrows();renderMap();return true}
  const dk=t.closest("[data-disc]");if(dk){setDisc(dk.dataset.disc);saveDraft();renderThrows();return true}
  if(t.closest("[data-mydiscs]")){openDiscs();return true}
  if(t.closest("[data-undo]")){aceArm=0;undoThrow();return true}
  const pe=t.closest("[data-pen]");if(pe){addPenalty(+pe.dataset.pen);return true}
  if(t.closest("[data-holeout]")){
    // an ace sets off confetti, so the first throw asks for a second tap
    const first=!myThrows(sel,draft.players[thrower()].name).length;
    if(first&&!aceArm){aceArm=1;renderThrows();setTimeout(()=>{if(aceArm){aceArm=0;renderThrows()}},3500);return true}
    aceArm=0;holeOut();return true}
  const pt=t.closest("[data-putt]");if(pt){putt(pt.dataset.putt==="1",pt.dataset.c);return true}
  const tg=t.closest("[data-tag]");if(tg){const [k,v]=tg.dataset.tag.split(":"),L=myThrows(sel,draft.players[thrower()].name),x=L[L.length-1];
    if(x&&(k==="lie"||k==="shape")){if(x[k]===v)delete x[k];else x[k]=v;saveDraft();renderThrows()}return true}
  return false;
}
$("throwbox").addEventListener("click",throwTap);

// ---------- Throw analytics (shared by History and the CSV) ----------
function allThrows(){ // every saved throw as a flat, analysis-ready row
  const out=[];
  for(const r of chrono(rounds))for(const t of r.throws||[]){const pl=r.players.find(p=>p.name===t.p);
    out.push({...t,round:r.id,date:r.date,course:r.course,courseName:r.courseName||(COURSES[r.course]||{}).name||r.course,layout:layoutKey(r),level:r.level||"int",
      pos:(r.pos||{})[t.h+1]||"",par:parsOf(r)[t.h]||0,holeElev:(r.elev||{})[t.h+1]??null,score:pl?pl.scores[t.h]||0:0})}
  return out;
}
let discView="all";
function renderThrowStats(A){
  const ALL=allThrows(),T=ALL.filter(t=>t.p===A),box=$("tstats");renderSG(A,ALL);$("tsh").textContent=`${A||"Your"} throws and putts`;
  // uphill vs downhill uses each round's saved hole elevation, across every course
  const bands={up:[],level:[],down:[]};
  for(const r of rounds){const p=r.players.find(q=>q.name===A);if(!p||!r.elev)continue;
    p.scores.forEach((s,i)=>{const e=r.elev[i+1];if(!s||e==null)return;bands[e>5?"up":e<-5?"down":"level"].push(s-parsOf(r)[i])})}
  const avg=a=>a.length?sum(a)/a.length:null,pct=(m,a)=>a?Math.round(100*m/a)+"%":"–";
  const elevHtml=Object.values(bands).some(a=>a.length)?`<div class="tst e3">${[["up","▲ Uphill"],["level","▬ Level"],["down","▼ Downhill"]].map(([k,l])=>`<div class="stat"><b class="num ${cls(Math.round((avg(bands[k])||0)*10))}">${bands[k].length?fmt(avg(bands[k])):"–"}</b><span>${l} holes<br>avg vs par · ${bands[k].length}</span></div>`).join("")}</div>`:"";
  const FR=fieldRows().filter(t=>t.p===A),TP=T.concat(FR); // field practice counts for the discs, not for the round numbers
  if(!T.length){const fs=discStats(FR);
    box.innerHTML=elevHtml+`<div class="empty">Tap 🥏 Mark throw during a round. Drive distances, disc averages and putting stats show up here.</div>`+
      (fs.length?`<div style="font-size:13px;color:var(--mute);margin:8px 0 4px">Your discs, from field practice: <span class="num">bar = average, tick = longest</span></div>`+discTable(fs)+`<div class="fchart">${flightSVG(fs.filter(r=>r.flights),FR)}</div>`:"")+pracSummary(A);return}
  const drives=T.filter(t=>t.kind==="drive"&&t.ft>0&&(t.acc==null||t.acc<=50));
  const best=drives.reduce((m,t)=>!m||t.ft>m.ft?t:m,null);
  const putts=T.filter(t=>t.kind==="putt"),c1=putts.filter(t=>t.circle==="C1"),c2=putts.filter(t=>t.circle==="C2");
  let html=`<div class="tst">
    <div class="stat"><b class="num">${best?best.ft+"′":"–"}</b><span>longest drive${best?` · #${best.h+1} ${esc(best.courseName.replace(/^.*?: /,""))}`:""}</span></div>
    <div class="stat"><b class="num">${drives.length?Math.round(avg(drives.map(t=>t.ft)))+"′":"–"}</b><span>average drive (${drives.length})</span></div>
    <div class="stat"><b class="num">${pct(c1.filter(t=>t.made).length,c1.length)}</b><span>C1 putting (${c1.filter(t=>t.made).length}/${c1.length})</span></div>
    <div class="stat"><b class="num">${pct(c2.filter(t=>t.made).length,c2.length)}</b><span>C2 putting (${c2.filter(t=>t.made).length}/${c2.length})</span></div>
    <div class="stat"><b class="num">${Math.round(sum(T.map(t=>t.made?0:t.ft||0))/5280*100)/100}</b><span>miles thrown, all time</span></div></div>`;
  // getting to the green, worked out from the same throws
  const RG=regStats(T);
  if(RG.holes)html+=`<div style="font-size:13px;color:var(--mute);margin:10px 0 4px">Getting to the basket · ${RG.holes} hole${RG.holes>1?"s":""} with measured throws</div><div class="tst">
    <div class="stat"><b class="num">${pct(RG.c1r,RG.holes)}</b><span>C1 in regulation (${RG.c1r}/${RG.holes})</span></div>
    <div class="stat"><b class="num">${pct(RG.c2r,RG.holes)}</b><span>C2 in regulation (${RG.c2r}/${RG.holes})</span></div>
    <div class="stat"><b class="num">${RG.drives?RG.parked:"–"}</b><span>parked drives, inside 10′ (of ${RG.drives})</span></div>
    <div class="stat"><b class="num">${pct(RG.online,RG.lined)}</b><span>drives on line, within 30′ (${RG.online}/${RG.lined})</span></div>
    <div class="stat"><b class="num">${pct(RG.scr,RG.scrN)}</b><span>scramble: par or better after missing C1 in regulation (${RG.scr}/${RG.scrN})</span></div></div>
    <div class="small-note" style="margin:2px 0 8px">In regulation = inside the circle with two throws left to make par (your drive on a par 3). C1 is 33 feet, C2 is 66.</div>`;
  // every disc: lifetime, and the most recent round with throws
  const lastId=[...T].reverse()[0].round,lastT=T.filter(t=>t.round===lastId);
  const ds=discStats(TP),dl=discStats(lastT);
  if(ds.length)html+=`<div class="row" style="justify-content:space-between;margin:8px 0 4px"><span style="font-size:13px;color:var(--mute)">Your discs: <span class="num">bar = average, tick = longest</span></span><span class="seg" id="dview"><button data-dv="all" aria-pressed="${discView==="all"}">All time</button><button data-dv="last" aria-pressed="${discView==="last"}">Last round</button></span></div>`+
    discTable(discView==="last"?dl:ds)+`<div style="font-size:13px;color:var(--mute);margin:12px 0 2px">Flight chart: where each disc really lands (dots) vs what its flight numbers promise (dashed)</div><div class="fchart">${flightSVG((discView==="last"?dl:ds).filter(r=>r.flights),discView==="last"?lastT:TP)}</div>`;
  else html+=`<div class="empty">Pick a disc before you tap Mark throw to see stats for each disc.</div>`;
  // best drive on each hole of this course
  const here=drives.filter(t=>t.course===draft.course),bh={};for(const t of here)if(!bh[t.h]||t.ft>bh[t.h].ft)bh[t.h]=t;
  if(Object.keys(bh).length)html+=`<div style="font-size:13px;color:var(--mute);margin:10px 0 4px">Best drive on each hole here</div><div class="row" style="gap:6px;font-size:13px">${Object.values(bh).sort((a,b)=>a.h-b.h).map(t=>`<span class="stat" style="padding:4px 8px">#${t.h+1} <b style="display:inline;font-size:15px">${t.ft}′</b></span>`).join("")}</div>`;
  box.innerHTML=elevHtml+html+pracSummary(A);
}
function pracSummary(A){const P=practice().filter(x=>x.p===A),g=f=>{const L=P.filter(f);return L.length?`${Math.round(100*L.filter(x=>x.m).length/L.length)}% (${L.filter(x=>x.m).length}/${L.length})`:"–"};
  return `<div class="row" style="justify-content:space-between;margin:10px 0 4px;font-size:14px"><span>🎯 <b>Putting practice:</b> ${P.length?`C1 ${g(x=>x.d<=C1)} · C2 ${g(x=>x.d>C1)}`:"no practice putts yet"}</span><button data-practice style="min-height:36px;font-size:13px">Practice</button></div>`+fieldSummary(A)}
document.addEventListener("click",e=>{if(e.target.closest("[data-practice]")){pracWho=$("pa").value||pracWho;openPractice()}});
// Stats for each disc: count, average and longest throw, spread (standard deviation), where it leaves you, and drift
function discStats(T){
  const by={};for(const t of T){if(!t.disc)continue;(by[t.disc]=by[t.disc]||[]).push(t)}
  const sd=a=>{if(a.length<2)return null;const m=sum(a)/a.length;return Math.sqrt(sum(a.map(x=>(x-m)**2))/(a.length-1))};
  return Object.entries(by).map(([name,L])=>{
    const fl=L.filter(t=>t.kind!=="putt"&&t.ft>0&&(t.acc==null||t.acc<=50)),d=fl.map(t=>t.ft),pu=L.filter(t=>t.kind==="putt"),sides=fl.filter(t=>t.side!=null).map(t=>t.side),lefts=fl.filter(t=>t.left!=null).map(t=>t.left);
    return {name,disc:discBy(name),n:L.length,flights:d.length,avg:d.length?sum(d)/d.length:null,max:d.length?Math.round(Math.max(...d)):null,sd:sd(d),
      side:sides.length?sum(sides)/sides.length:null,leftAvg:lefts.length?sum(lefts)/lefts.length:null,putts:pu.length,made:pu.filter(t=>t.made).length}}).sort((a,b)=>(b.avg??-1)-(a.avg??-1));
}
const driftWord=v=>v==null?"":Math.abs(v)<6?"flies straight":v>0?`finishes ${Math.round(v)}′ right`:`finishes ${Math.round(-v)}′ left`;
function discTable(rows){
  if(!rows.length)return "";const mx=Math.max(1,...rows.map(r=>r.max||0));
  return rows.map(r=>`<div class="dstat"><div class="dn">${r.disc?`<span class="dmini">${discSVG(r.disc,{small:true})}</span>`:""}<b>${r.disc?`<a href="#" data-opencard="${r.disc.id}">${esc(r.name)}</a>`:esc(r.name)}</b>${r.disc&&r.disc.type?` <small>${esc(r.disc.type)}</small>`:""}${r.disc&&r.disc.speed!=null&&r.disc.speed!==""?` <small class="num">${[r.disc.speed,r.disc.glide,r.disc.turn,r.disc.fade].map(v=>v===""||v==null?"–":v).join(" | ")}</small>`:""}</div>`+
    (r.avg!=null?`<span class="track"><i style="width:${r.avg/mx*100}%"></i><i class="mx" style="left:calc(${r.max/mx*100}% - 3px)"></i></span>`:"<span></span>")+
    `<small>${r.flights?`${r.flights} throw${r.flights>1?"s":""} · avg <b>${Math.round(r.avg)}′</b> · max ${r.max}′${r.sd!=null?` · ±${Math.round(r.sd)}′`:""}${r.side!=null?` · ${driftWord(r.side)}`:""}${r.leftAvg!=null?` · leaves ${Math.round(r.leftAvg)}′`:""}`:""}${r.putts?`${r.flights?" · ":""}putts ${r.made}/${r.putts}`:""}</small></div>`).join("");
}
// ================= Analytics =================
// ---- Strokes gained ----
// Expected strokes to hole out from a distance, E(d), learned from your own throws (or the whole group's).
// Each bin is blended with a sensible starting guess, so a handful of throws can't swing it wildly.
// Strokes gained by a throw = E(before) − E(after) − 1. Positive = better than your usual.
const SG_BINS=[10,20,33,50,66,100,150,200,250,300,400,9999];
const sgPrior=d=>d<=10?1.03:d<=20?1.15:d<=33?1.35:d<=66?1.8:d<=150?2.15+(d-66)/600:2.3+(d-150)/450;
function sgModel(T){
  // strokes left from each throw = hole score − throws already taken
  const n=SG_BINS.map(()=>0),tot=SG_BINS.map(()=>0);
  for(const t of T){if(t.before==null||!t.score)continue;const left=t.score-(t.n-1);if(left<1||left>8)continue;const b=SG_BINS.findIndex(x=>t.before<=x);n[b]++;tot[b]+=left}
  const k=4;return d=>{if(d==null)return null;if(d<=0)return 0;const b=SG_BINS.findIndex(x=>d<=x);return(tot[b]+k*sgPrior(d))/(n[b]+k)};
}
const sgCat=t=>t.kind==="putt"?(t.circle==="C1"?"C1 putting":t.circle==="C2"?"C2 putting":"Long putts"):t.n===1?"Driving":"Approach";
function strokesGained(T,E){
  const out={};const byHole={};for(const t of T){const k=t.round+"|"+t.p+"|"+t.h;(byHole[k]=byHole[k]||[]).push(t)}
  for(const L of Object.values(byHole)){L.sort((a,b)=>a.n-b.n);
    L.forEach((t,i)=>{if(t.before==null)return;const after=t.made?0:t.left!=null?t.left:L[i+1]&&L[i+1].before!=null?L[i+1].before:null;if(after==null)return;
      const g=E(t.before)-E(after)-1,c=sgCat(t);(out[c]=out[c]||{sum:0,n:0,rounds:new Set()});out[c].sum+=g;out[c].n++;out[c].rounds.add(t.round)})}
  return out;
}
function renderSG(A,T){
  const box=$("sg"),mine=T.filter(t=>t.p===A),rids=[...new Set(mine.map(t=>t.round))];
  if(rids.length<2||mine.length<25){box.innerHTML=`<div class="small-note" style="margin-bottom:8px">📊 <b>Strokes gained</b> unlocks after 2 rounds with marked throws (${rids.length} so far, ${mine.length} throws). It shows where you win and lose strokes: driving, approach, C1 and C2 putting.</div>`;return}
  // baseline: the group if other players' throws exist, otherwise your own average
  const others=T.filter(t=>t.p!==A),group=others.length>=40,E=sgModel(group?T:mine),last=rids[rids.length-1];
  const cats=["Driving","Approach","C1 putting","C2 putting"];
  const sgLast=strokesGained(mine.filter(t=>t.round===last),E),sgAll=strokesGained(mine,E);
  const rows=cats.map(c=>{const a=sgAll[c],l=sgLast[c];return{c,all:a?a.sum/a.rounds.size:null,last:l?l.sum:null}});
  const mx=Math.max(1,...rows.flatMap(r=>[Math.abs(r.all||0),Math.abs(r.last||0)]));
  const bar=v=>v==null?`<span class="track"></span><span class="num" style="text-align:right">–</span>`:`<span class="track"><i style="left:${v>=0?50:50-Math.abs(v)/mx*50}%;width:${Math.abs(v)/mx*50}%;background:${v>=0?"var(--good)":"var(--bad)"}"></i></span><span class="num ${cls(-Math.round(v*10))}" style="text-align:right">${v>0?"+":""}${v.toFixed(1)}</span>`;
  const key=group?"all":"last",worst=rows.filter(r=>r[key]!=null).sort((a,b)=>a[key]-b[key])[0];
  box.innerHTML=`<div style="font-size:13px;color:var(--mute);margin:4px 0">📊 Strokes gained per round vs ${group?"your group":"your own average"} · <b>last round</b></div>`+
    rows.map(r=>`<div class="sgrow"><span>${r.c}</span>${bar(group?r.all:r.last)}</div>`).join("")+
    (group?"":`<div class="small-note">Green = better than your usual, red = worse. Your average is the zero line.</div>`)+
    (worst&&worst[key]<-.2?`<div class="fnote">Biggest leak ${group?"vs the group":"last round"}: <b>${worst.c}</b>, ${Math.abs(worst[key]).toFixed(1)} strokes${group?" a round":""}.</div>`:"");
}
// ---- Landing heat map: drive landing spots on this hole, with a 90% ellipse for each disc ----
let heatOn=false;
function ellipse90(P){ // P = [[x,y]] in feet. Returns center, radii and angle covering about 90% of throws (chi-square, 2 d.f.)
  const n=P.length,mx=sum(P.map(p=>p[0]))/n,my=sum(P.map(p=>p[1]))/n;
  const sxx=sum(P.map(p=>(p[0]-mx)**2))/(n-1),syy=sum(P.map(p=>(p[1]-my)**2))/(n-1),sxy=sum(P.map(p=>(p[0]-mx)*(p[1]-my)))/(n-1);
  const tr=sxx+syy,det=sxx*syy-sxy*sxy,l1=tr/2+Math.sqrt(Math.max(0,tr*tr/4-det)),l2=tr/2-Math.sqrt(Math.max(0,tr*tr/4-det));
  const ang=Math.atan2(l1-sxx,sxy||1e-9)*180/Math.PI,c=Math.sqrt(4.605);
  return{cx:mx,cy:my,rx:c*Math.sqrt(Math.max(l1,1)),ry:c*Math.sqrt(Math.max(l2,1)),ang};
}
function heatLayer(o,u){
  const pl=draft.players[thrower()],X=hp(sel),pos=X.pos&&X.pos.id;
  const T=allThrows().filter(t=>t.p===pl.name&&t.course===draft.course&&t.h===sel&&t.kind==="drive"&&t.to&&(t.acc==null||t.acc<=50)&&(!pos||!t.pos||t.pos===pos));
  if(!T.length)return{svg:"",note:`No saved drives here yet for ${pl.name}.`};
  const by={};for(const t of T)(by[t.disc||"Any disc"]=by[t.disc||"Any disc"]||[]).push(t);
  let g="";
  for(const [name,L] of Object.entries(by)){const d=discBy(name)||{name,id:name},col=discColor(d),P=L.map(t=>toXY(t.to,o));
    if(P.length>=3){const e=ellipse90(P);g+=`<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}" transform="rotate(${e.ang} ${e.cx} ${e.cy})" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="${2*u}" stroke-dasharray="${5*u} ${3*u}"/>`+
      `<text x="${e.cx}" y="${e.cy-e.ry-6*u}" text-anchor="middle" font-size="${11*u}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff" paint-order="stroke" stroke="#0B416B" stroke-width="${3*u}">${esc(name)} · 90%</text>`}
    for(const p of P)g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${12*u}" fill="${col}" opacity=".18"/><circle cx="${p[0]}" cy="${p[1]}" r="${4*u}" fill="${col}" stroke="#fff" stroke-width="${1.2*u}"/>`}
  const best=Math.max(...T.map(t=>t.ft));
  return{svg:g,pts:T.map(t=>t.to),note:`🔥 ${T.length} drive${T.length>1?"s":""} by ${esc(pl.name)} · best ${best}′${Object.values(by).some(L=>L.length>=3)?" · ovals hold about 90% of each disc's landings":" · ovals appear after 3 drives with a disc"}`};
}
// ---- Improvement forecast: straight-line trend with a confidence band ----
function tcrit(df){return df>=30?2.04:[0,12.7,4.3,3.18,2.78,2.57,2.45,2.36,2.31,2.26,2.23,2.2,2.18,2.16,2.14,2.13,2.12,2.11,2.1,2.09,2.09,2.08,2.07,2.07,2.06,2.06,2.06,2.05,2.05,2.05][df]}
function renderForecast(A,sa){
  const box=$("fcast"),pts=sa.slice(-25).map(x=>x.rel),n=pts.length;$("fch").textContent=`${A||"Your"} forecast`;
  if(n<5){box.innerHTML=`<div class="small-note">📈 The forecast needs 5 rounds on these holes (${n} so far). Then it fits a trend and estimates when you'll break par.</div>`;return}
  const xs=pts.map((_,i)=>i),mx=sum(xs)/n,my=sum(pts)/n,sxx=sum(xs.map(x=>(x-mx)**2)),b=sum(xs.map((x,i)=>(x-mx)*(pts[i]-my)))/sxx,a=my-b*mx;
  const res=pts.map((y,i)=>y-(a+b*i)),s=Math.sqrt(sum(res.map(r=>r*r))/(n-2)),seB=s/Math.sqrt(sxx),t=tcrit(n-2);
  const fit=x=>a+b*x,ci=x=>t*s*Math.sqrt(1/n+(x-mx)**2/sxx);
  const now=fit(n-1),ahead=Math.min(40,Math.max(10,n));
  let msg;
  if(now<0)msg=`Your trend line is already under par (<b>${fmt(now)}</b>). Next goal: <b>${fmt(Math.floor(now)-2)}</b>.`;
  else if(b>=-.02)msg=`No clear downward trend yet (${b>0?"+":""}${b.toFixed(2)} a round). Keep logging, and the forecast sharpens with every round.`;
  else{const N=Math.ceil((0-a)/b)-(n-1),lo=b-t*seB,hi=b+t*seB,Nfast=Math.ceil((0-a)/lo)-(n-1),Nslow=hi<0?Math.ceil((0-a)/hi)-(n-1):null;
    msg=`Improving <b>${Math.abs(b).toFixed(2)}</b> strokes a round. At this rate you'll break par in about <b>${N} round${N>1?"s":""}</b>${Nslow?` (likely ${Math.max(1,Nfast)}–${Nslow})`:` (could be ${Math.max(1,Nfast)} or many more; it's still noisy)`}.`}
  // chart
  const W=360,H=170,pad={l:30,r:10,t:10,b:20},X1=n-1+ahead,ys=[...pts,fit(X1)+ci(X1),fit(X1)-ci(X1),0];
  const lo=Math.min(...ys)-1,hi=Math.max(...ys)+1,X=x=>pad.l+x/X1*(W-pad.l-pad.r),Y=v=>pad.t+(hi-v)/(hi-lo)*(H-pad.t-pad.b);
  const band=[...Array(21).keys()].map(i=>i/20*X1),up=band.map(x=>`${X(x).toFixed(1)},${Y(fit(x)+ci(x)).toFixed(1)}`),dn=band.slice().reverse().map(x=>`${X(x).toFixed(1)},${Y(fit(x)-ci(x)).toFixed(1)}`);
  let g=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${W-pad.r}" y="${Y(0)-4}" text-anchor="end" font-size="10" fill="var(--good)">par</text>`+
    `<polygon points="${up.concat(dn).join(" ")}" fill="var(--blue)" opacity=".14"/>`+
    `<line x1="${X(0)}" y1="${Y(fit(0))}" x2="${X(n-1)}" y2="${Y(fit(n-1))}" stroke="var(--blue)" stroke-width="2.5"/><line x1="${X(n-1)}" y1="${Y(fit(n-1))}" x2="${X(X1)}" y2="${Y(fit(X1))}" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="6 4"/>`+
    pts.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="var(--acc)" opacity=".7"><title>Round ${i+1}: ${fmt(v)}</title></circle>`).join("")+
    `<line x1="${X(n-1)}" x2="${X(n-1)}" y1="${pad.t}" y2="${H-pad.b}" stroke="currentColor" opacity=".2"/><text x="${X(n-1)}" y="${H-6}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">now</text><text x="${X(X1)}" y="${H-6}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">+${ahead} rounds</text>`;
  for(const v of [Math.ceil(lo),0,Math.floor(hi)].filter((v,i,a)=>a.indexOf(v)===i))g+=`<text x="${pad.l-5}" y="${Y(v)+3}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">${fmt(v)}</text>`;
  box.innerHTML=`<div class="fnote">📈 ${msg}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Score trend and forecast" style="width:100%;height:auto">${g}</svg><div class="small-note">Dots = your rounds (score vs par). Line = trend. Shaded = 95% confidence band for the trend. Based on your last ${n} rounds on these holes.</div>`;
}

// Tidy CSV: one row per throw. In R: throws <- readr::read_csv("chain-gang-throws.csv")
$("tstats").addEventListener("click",e=>{const oc=e.target.closest("[data-opencard]");if(oc){e.preventDefault();loadDiscPhotos().then(()=>openCard(oc.dataset.opencard));return}
  const b=e.target.closest("[data-dv]");if(!b)return;discView=b.dataset.dv;renderHist()});
$("openbag").onclick=()=>showTab("caddy");
// ---------- Your data as tables: look at it in the app, or take it away as an Excel workbook or CSV files ----------
// Every table is "tidy": one row per thing, one column per fact, plain column names with no spaces.
const DATA_ABOUT={
  Rounds:"One row for each player in each saved round.",
  Scorecards:"The same rounds laid out wide: one row per player per round, one column per hole. Handy for a quick look.",
  Holes:"One row for each hole a player scored.",
  Throws:"One row for each throw you marked with GPS, with the disc it was thrown with. Field practice throws are here too: the course says Field practice and the hole column is the set number.",
  "Putting practice":"One row for each practice putt.",
  Discs:"One row for each disc in your library, with what the app has measured for it.",
  Courses:"One row for each hole of each course on this phone (and each basket position, where a hole has several)."};
const DATA_COLS={round_id:"The app's own id for a round. It links Rounds, Holes and Throws together.",date:"The day the round was played.",course:"Course name.",layout:"Which holes were played: all, or a list such as 10-18.",level:"Par level used: int (intermediate) or adv (advanced).",game:"Game played: stroke, skins, match or best (doubles best score).",
  player:"Player name as typed on the card.",total:"Strokes for the round.",par:"Par (for the holes played, or for this hole).",to_par:"Strokes minus par. Negative is under par.",holes_played:"How many holes were scored.",minutes:"Minutes from the first to the last score or throw.",walk_ft:"Feet walked with the play screen open, by GPS.",notes:"Notes typed for the round or hole.",
  hole:"Hole number.",basket:"Basket position played (A, B, C…), blank if the hole has one.",score:"Strokes on this hole.",hole_elev_ft:"Climb from tee to basket in feet. Negative is downhill.",hole_score:"The player's final score on this hole.",
  throw_no:"1 is the tee shot.",shot_type:"drive, approach or putt.",disc:"Disc picked for the throw.",start_lat:"Where the throw started (latitude).",start_lon:"Where the throw started (longitude).",end_lat:"Where the disc came to rest (latitude).",end_lon:"Where the disc came to rest (longitude).",
  distance_ft:"Length of the throw, or of the hole, in feet.",to_basket_before_ft:"Feet to the basket before the throw.",to_basket_after_ft:"Feet to the basket after the throw.",elev_change_ft:"Climb during the throw (or from tee to basket) in feet, negative is downhill.",gps_accuracy_ft:"How sure the phone was of its position, in feet. Smaller is better.",
  putt_circle:"C1 is inside 33 ft, C2 is 33 to 66 ft, C2+ is farther.",putt_made:"TRUE if the putt went in.",side_ft:"How far left (negative) or right (positive) of the line to the basket the disc finished.",disc_type:"driver, fairway, midrange or putter.",disc_brand:"Maker of the disc.",disc_weight_g:"Weight in grams.",disc_speed:"Flight number: speed.",disc_glide:"Flight number: glide.",disc_turn:"Flight number: turn.",disc_fade:"Flight number: fade.",timestamp:"When it was marked (UTC).",
  circle:"C1 is inside 33 ft, C2 is 33 to 66 ft.",made:"TRUE if the putt went in.",time:"When it was thrown (UTC).",
  name:"Disc name.",type:"driver, fairway, midrange or putter.",brand:"Maker of the disc.",weight_g:"Weight in grams.",speed:"Flight number: speed.",glide:"Flight number: glide.",turn:"Flight number: turn.",fade:"Flight number: fade.",in_bag:"TRUE if it is in the bag now.",throws:"Measured throws with this disc (putts not counted).",avg_ft:"Average throw in feet.",longest_ft:"Longest throw in feet.",spread_ft:"How much the distance varies (standard deviation) in feet.",avg_side_ft:"Average finish left (negative) or right (positive) of the line, in feet.",putts:"Putts recorded with this disc.",putts_made:"How many of those went in.",
  holes:"Number of holes on the course.",par_advanced:"Par on the advanced level, where it differs.",tee_lat:"Tee pad latitude.",tee_lon:"Tee pad longitude.",basket_lat:"Basket latitude.",basket_lon:"Basket longitude.",hole_notes:"Your notes for the hole.",landed_in:"Where the throw ended up: fairway, rough, ob or water (when you tagged it).",shot_shape:"hyzer, flat, anhyzer or roller (when you tagged it).",wind_mph:"Wind speed when the throw was marked, from Open-Meteo (live weather on).",wind:"How the wind met the throw: calm, head, tail, l2r (from the left) or r2l (from the right).",temp_f:"Temperature in °F when the throw was marked.",mark:"What is there: mando, sign, ob, water, tree, gap, drop, hazard or other.",mark_note:"The note saved with the mark.",from_tee_ft:"Feet from the tee to the mark.",to_basket_ft:"Feet from the mark to the basket.",side:"Left or right of the line from tee to basket (blank = on the line).",lat:"Latitude.",lon:"Longitude."};
function dataTables(){
  const D=sheetData(),v=x=>x==null||(typeof x==="number"&&!Number.isFinite(x))?"":x,H=Math.max(9,...rounds.map(r=>parsOf(r).length));
  const Score=[["round_id","date","course","player","total","to_par",...Array.from({length:H},(_,i)=>"h"+(i+1)),"notes"]];
  for(const r of chrono(rounds))for(const p of r.players)Score.push([r.id,r.date,r.courseName||(COURSES[r.course]||{}).name||r.course,p.name,sum(p.scores),relOf(r,p),...Array.from({length:H},(_,i)=>p.scores[i]||""),r.notes||""]);
  const st=Object.fromEntries(discStats(throwsPlus()).map(r=>[r.name,r])),rd=x=>x==null?"":Math.round(x*10)/10;
  const Discs=[["name","type","brand","weight_g","speed","glide","turn","fade","in_bag","throws","avg_ft","longest_ft","spread_ft","avg_side_ft","putts","putts_made"]];
  for(const d of discs()){const r=st[d.name]||{};Discs.push([d.name,d.type||"",d.brand||"",v(d.weight),v(d.speed),v(d.glide),v(d.turn),v(d.fade),d.bag?"TRUE":"FALSE",r.flights||0,rd(r.avg),v(r.max),rd(r.sd),rd(r.side),r.putts||0,r.made||0])}
  const Courses=[["course","holes","hole","basket","par","par_advanced","distance_ft","tee_lat","tee_lon","basket_lat","basket_lon","elev_change_ft","hole_notes"]];
  for(const c of Object.values(COURSES))c.par.forEach((par,i)=>{const h=i+1,g=c.gps[h]||{},L=posList(c,h),t=g.tee||[],note=(c.notes||{})[h]||"";
    if(L)for(const q of L){const bk=q.basket||[];Courses.push([c.name,c.par.length,h,q.id,q.par,v(q.par2),q.ft||"",v(t[0]),v(t[1]),v(bk[0]),v(bk[1]),v(q.elev),note])}
    else{const bk=g.basket||[];Courses.push([c.name,c.par.length,h,"",par,v((c.par2||[])[i]),c.ft[i]||"",v(t[0]),v(t[1]),v(bk[0]),v(bk[1]),"",note])}});
  const Marks=[["course","hole","mark","mark_note","from_tee_ft","to_basket_ft","side","lat","lon"]];
  for(const c of Object.values(COURSES))for(const [h,L] of Object.entries(c.marks||{})){const g=c.gps[h]||{},P=posList(c,+h),bk=g.basket||(P&&(P.find(q=>q.basket)||{}).basket)||null;
    for(const m of L){const o=markInfo(m,{tee:g.tee,basket:bk});Marks.push([c.name,+h,m.k,m.txt||"",v(o.fromTee),v(o.toBasket),o.side||"",m.pt[0],m.pt[1]])}}
  return[["Rounds",D.Rounds],["Scorecards",Score],["Holes",D.Holes],["Throws",D.Throws],["Putting practice",D["Putting practice"]],["Discs",Discs],["Courses",Courses],...(Marks.length>1?[["Course marks",Marks]]:[])].map(([name,rows])=>({name,rows}));
}
const colDoc=c=>/^h\d+$/.test(c)?`Strokes on hole ${c.slice(1)} (blank if not played).`:DATA_COLS[c]||"";
// ---- file makers. A .zip (and an .xlsx, which is a zip of small XML files) written by hand, so the app needs no extra library ----
const crc32=(()=>{const T=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}return u=>{let c=~0;for(let i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return(~c)>>>0}})();
async function zipFiles(files,type){
  const enc=new TextEncoder(),parts=[],central=[],d=new Date(),time=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,date=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();let off=0;
  for(const f of files){const raw=typeof f.data==="string"?enc.encode(f.data):f.data,name=enc.encode(f.name),crc=crc32(raw);
    const comp=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer());
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,8,true);h.setUint16(10,time,true);h.setUint16(12,date,true);h.setUint32(14,crc,true);h.setUint32(18,comp.length,true);h.setUint32(22,raw.length,true);h.setUint16(26,name.length,true);
    const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,8,true);c.setUint16(12,time,true);c.setUint16(14,date,true);c.setUint32(16,crc,true);c.setUint32(20,comp.length,true);c.setUint32(24,raw.length,true);c.setUint16(28,name.length,true);c.setUint32(42,off,true);
    parts.push(h.buffer,name,comp);central.push(c.buffer,name);off+=30+name.length+comp.length}
  const size=central.reduce((n,x)=>n+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
  return new Blob([...parts,...central,e.buffer],{type:type||"application/zip"});
}
const xesc=t=>String(t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const colName=i=>{let t="";for(i++;i>0;i=Math.floor((i-1)/26))t=String.fromCharCode(65+(i-1)%26)+t;return t};
async function makeXlsx(tables){
  const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',REL="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  // a last tab that explains every column: a data dictionary
  const dict=[["table","column","what_it_means"]];for(const t of tables){dict.push([t.name,"(table)",DATA_ABOUT[t.name]||""]);for(const c of t.rows[0])dict.push([t.name,c,colDoc(c)])}
  const all=[...tables,{name:"Columns",rows:dict}];
  const sheet=rows=>{const nc=Math.max(...rows.map(r=>r.length)),w=Array.from({length:nc},(_,c)=>Math.min(60,Math.max(8,...rows.slice(0,200).map(r=>String(r[c]??"").length))+2)),isDate=rows[0].map(h=>h==="date");
    const body=rows.map((r,ri)=>`<row r="${ri+1}">`+r.map((val,ci)=>{const ref=colName(ci)+(ri+1);
      if(val===""||val==null)return "";
      if(ri===0)return `<c r="${ref}" s="1" t="inlineStr"><is><t>${xesc(val)}</t></is></c>`;
      if(typeof val==="number"&&Number.isFinite(val))return `<c r="${ref}"><v>${val}</v></c>`;
      if(isDate[ci]&&/^\d{4}-\d\d-\d\d$/.test(val))return `<c r="${ref}" s="2"><v>${Math.round(Date.UTC(+val.slice(0,4),+val.slice(5,7)-1,+val.slice(8,10))/864e5)+25569}</v></c>`; // a real Excel date: days since the end of 1899
      return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xesc(val)}</t></is></c>`}).join("")+"</row>").join("");
    return X+`<worksheet ${NS}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${w.map((x,i)=>`<col min="${i+1}" max="${i+1}" width="${x}" customWidth="1"/>`).join("")}</cols><sheetData>${body}</sheetData><autoFilter ref="A1:${colName(nc-1)}${Math.max(1,rows.length)}"/></worksheet>`};
  const files=[{name:"[Content_Types].xml",data:X+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${all.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`},
    {name:"_rels/.rels",data:X+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
    {name:"xl/workbook.xml",data:X+`<workbook ${NS} xmlns:r="${REL}"><sheets>${all.map((t,i)=>`<sheet name="${xesc(t.name.slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`},
    {name:"xl/_rels/workbook.xml.rels",data:X+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${all.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${REL}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${all.length+1}" Type="${REL}/styles" Target="styles.xml"/></Relationships>`},
    // styles: 0 = plain, 1 = header (white bold on navy), 2 = date
    {name:"xl/styles.xml",data:X+`<styleSheet ${NS}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B416B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="14" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`},
    ...all.map((t,i)=>({name:`xl/worksheets/sheet${i+1}.xml`,data:sheet(t.rows)}))];
  return zipFiles(files,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}
// CSV text. It starts with a marker (a "BOM") so Excel on Windows reads accents and the ′ sign correctly.
const csvText=rows=>"\uFEFF"+rows.map(r=>r.map(x=>x==null?"":typeof x==="number"?String(x):/[",\n\r]/.test(x)?`"${String(x).replace(/"/g,'""')}"`:String(x)).join(",")).join("\r\n")+"\r\n";
const fileSlug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-");
// Hand a file to the person: the share menu on a phone (straight to Drive, email, Files), a normal download elsewhere
async function giveFile(blob,fname,title){
  const file=new File([blob],fname,{type:blob.type});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[file],title});return "handed to the share menu"}}catch(err){if(err&&err.name==="AbortError")return null}
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);return "downloaded";
}
let dataT=[],dataSort={c:-1,d:1};
function drawData(){
  const t=dataT[$("datatab").selectedIndex]||dataT[0];if(!t)return;const head=t.rows[0];let body=t.rows.slice(1);
  if(dataSort.c>=0){const c=dataSort.c,d=dataSort.d;body=body.slice().sort((x,y)=>{const a=x[c],b=y[c];if(a===""||a==null)return 1;if(b===""||b==null)return -1;return(typeof a==="number"&&typeof b==="number"?a-b:String(a).localeCompare(String(b),undefined,{numeric:true}))*d})}
  const MAX=200,show=body.slice(0,MAX);
  $("datawhat").textContent=`${DATA_ABOUT[t.name]||""} ${body.length?`${body.length} row${body.length===1?"":"s"}, ${head.length} columns.`:"No rows yet."}${body.length>MAX?` Showing the first ${MAX}; the files hold them all.`:""} Tap a column name to sort.`;
  $("dtable").innerHTML=`<table><thead><tr>${head.map((h,i)=>`<th data-dc="${i}" title="${esc(colDoc(h))}" aria-sort="${dataSort.c===i?(dataSort.d>0?"ascending":"descending"):"none"}">${esc(h)}${dataSort.c===i?(dataSort.d>0?" ▲":" ▼"):""}</th>`).join("")}</tr></thead><tbody>${show.map(r=>`<tr>${head.map((_,i)=>{const x=r[i];return `<td${typeof x==="number"?' class="n"':""}>${x==null?"":esc(typeof x==="number"?Math.round(x*1e6)/1e6:x)}</td>`}).join("")}</tr>`).join("")||`<tr><td colspan="${head.length}" style="color:var(--mute)">Nothing here yet. It fills in as you save rounds, mark throws and add discs.</td></tr>`}</tbody></table>`;
  $("datacols").innerHTML=head.map(h=>`<dt>${esc(h)}</dt><dd>${esc(colDoc(h))}</dd>`).join("");
}
function openData(){dataT=dataTables();dataSort={c:-1,d:1};const keep=$("datatab").selectedIndex;
  $("datatab").innerHTML=dataT.map(t=>`<option>${esc(t.name)} (${t.rows.length-1})</option>`).join("");$("datatab").selectedIndex=Math.max(0,keep);
  $("datamsg").textContent="";drawData();if(!$("datad").open)$("datad").showModal()}
$("datab").onclick=openData;
$("datatab").onchange=()=>{dataSort={c:-1,d:1};drawData();$("dtable").scrollTo(0,0)};
$("dtable").addEventListener("click",e=>{const th=e.target.closest("th[data-dc]");if(!th)return;const c=+th.dataset.dc;dataSort=dataSort.c===c?{c,d:-dataSort.d}:{c,d:1};drawData()});
const dataSay=t=>{$("datamsg").textContent=t};
$("dxlsx").onclick=async()=>{try{dataSay("Building the workbook…");const fname=`chain-gang-data-${today()}.xlsx`,blob=await makeXlsx(dataT),how=await giveFile(blob,fname,"Chain Gang data");
  dataSay(how?`✅ ${fname} ${how}: ${dataT.length} tables plus a Columns tab that explains each column (${Math.max(1,Math.round(blob.size/1024))} KB).`:"Cancelled.")}catch(err){dataSay("⚠ Couldn't build the Excel file: "+(err.message||err))}};
$("dzip").onclick=async()=>{try{const fname=`chain-gang-data-${today()}.zip`,dict=[["table","column","what_it_means"]];for(const t of dataT){dict.push([t.name,"(table)",DATA_ABOUT[t.name]||""]);for(const c of t.rows[0])dict.push([t.name,c,colDoc(c)])}
  const blob=await zipFiles([...dataT.map(t=>({name:fileSlug(t.name)+".csv",data:csvText(t.rows)})),{name:"columns.csv",data:csvText(dict)}]),how=await giveFile(blob,fname,"Chain Gang data");
  dataSay(how?`✅ ${fname} ${how}: ${dataT.length} CSV files plus columns.csv, which explains each column.`:"Cancelled.")}catch(err){dataSay("⚠ Couldn't build the zip: "+(err.message||err))}};
$("dcsv").onclick=async()=>{const t=dataT[$("datatab").selectedIndex];if(!t)return;const fname=`chain-gang-${fileSlug(t.name)}-${today()}.csv`,how=await giveFile(new Blob([csvText(t.rows)],{type:"text/csv"}),fname,"Chain Gang "+t.name);
  dataSay(how?`✅ ${fname} ${how}: ${t.rows.length-1} rows.`:"Cancelled.")};
$("dcopy").onclick=async()=>{const t=dataT[$("datatab").selectedIndex];if(!t)return;
  // tabs between cells: pastes straight into a spreadsheet grid
  try{await navigator.clipboard.writeText(t.rows.map(r=>r.map(x=>String(x??"").replace(/[\t\n\r]+/g," ")).join("\t")).join("\n"));dataSay(`✅ ${t.name} copied. Paste it into Excel or Google Sheets.`)}catch{dataSay("Copy was blocked by the browser. Use the CSV button instead.")}};


// ---------- Disc graphics ----------
// Each disc is drawn as SVG: the player's own photo cropped to a circle, or a colored disc with its flight numbers.
const DCOLORS=["#1F78B4","#72AE5A","#fa6e00","#dc3c3d","#8e5bd6","#e5489a","#13a3a3","#e8d44d","#3FA7DD","#f2f2f2","#2f353b"];
const discColor=d=>d.color||DCOLORS[[...String(d.id||d.name)].reduce((a,c)=>a+c.charCodeAt(0),0)%DCOLORS.length];
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return "#"+[n>>16,n>>8&255,n&255].map(f).map(v=>v.toString(16).padStart(2,"0")).join("")};
const isLight=hex=>{const n=parseInt(hex.slice(1),16);return((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)>160};
const flNums=d=>[d.speed,d.glide,d.turn,d.fade].some(v=>v!=null&&v!=="")?[d.speed,d.glide,d.turn,d.fade].map(v=>v==null||v===""?"–":v).join(" | "):"";
const discPhotos={}; // disc id -> object URL of its photo
let svgSeq=0;
function discSVG(d,opts={}){
  const id="dg"+(++svgSeq),c=discColor(d),ph=discPhotos[d.id],ink=isLight(c)?"#0B416B":"#ffffff",small=opts.small;
  if(ph)return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}c"><circle cx="50" cy="50" r="47"/></clipPath></defs><circle cx="50" cy="50" r="49" fill="${shade(c,-.35)}"/><image href="${ph}" x="3" y="3" width="94" height="94" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}c)"/><circle cx="50" cy="50" r="47" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><ellipse cx="36" cy="26" rx="22" ry="8" fill="#fff" opacity=".18" transform="rotate(-24 36 26)"/></svg>`;
  const nm=esc(d.name.length>11?d.name.slice(0,10)+"…":d.name),fl=flNums(d);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}g" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${shade(c,.35)}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.2)}"/></radialGradient></defs>
    <circle cx="50" cy="50" r="49" fill="${shade(c,-.3)}"/><circle cx="50" cy="50" r="44" fill="url(#${id}g)"/><circle cx="50" cy="50" r="31" fill="none" stroke="${ink}" stroke-opacity=".18" stroke-width="1.2"/>
    ${small?"":`<text x="50" y="${fl?48:54}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="800" font-size="12" fill="${ink}">${nm}</text>${fl?`<text x="50" y="62" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="700" font-size="8.5" fill="${ink}" opacity=".85">${esc(fl)}</text>`:""}`}
    <ellipse cx="36" cy="26" rx="22" ry="8" fill="#fff" opacity=".25" transform="rotate(-24 36 26)"/></svg>`;
}
async function loadDiscPhotos(){
  try{for(const k of await photoDB.keys()){if(!String(k).startsWith("disc|"))continue;const id=String(k).slice(5);if(discPhotos[id])continue;const b=await photoDB.get(k);if(b)discPhotos[id]=URL.createObjectURL(b)}}catch{}
}
// A disc photo: crop the middle square, shrink to 400 px (about 30 KB)
async function discPhoto(file,id){
  const bmp=await createImageBitmap(file,{imageOrientation:"from-image"}),m=Math.min(bmp.width,bmp.height)*.94,cv=document.createElement("canvas");
  cv.width=cv.height=400;cv.getContext("2d").drawImage(bmp,(bmp.width-m)/2,(bmp.height-m)/2,m,m,0,0,400,400);
  const blob=await new Promise(r=>cv.toBlob(r,"image/jpeg",.82));await photoDB.put("disc|"+id,blob);
  if(discPhotos[id])URL.revokeObjectURL(discPhotos[id]);discPhotos[id]=URL.createObjectURL(blob);
}
// ---- the bag: discs standing in slots, putters on the left through drivers on the right ----
const TORDER={putter:0,midrange:1,fairway:2,driver:3,"":4};
function drawBag(box=$("bagview"),note=$("bagnote")){
  const L=discs(),inBag=L.filter(d=>d.bag).sort((a,b)=>TORDER[a.type||""]-TORDER[b.type||""]||(+a.speed||0)-(+b.speed||0)||a.name.localeCompare(b.name)),off=L.filter(d=>!d.bag);
  const W=Math.min(380,box.clientWidth||340);
  if(!L.length){box.innerHTML=`<div class="empty">Your bag is empty. Add your discs, then snap a photo of each one.</div>`;note.textContent="";return}
  const D=Math.round(W*.25),per=Math.max(1,Math.min(inBag.length,Math.floor((W-D-16)/(D*.5))+1)),rows=[];
  for(let i=0;i<inBag.length;i+=per)rows.push(inBag.slice(i,i+per));
  const rowGap=D*.34,slotH=D*.62+rowGap*(rows.length-1),frontH=Math.round(D*1.05);
  let html=`<div class="slots" style="height:${slotH+D*.08+frontH}px">`;
  rows.forEach((row,ri)=>{const step=row.length>1?Math.min(D*.82,(W-D-16)/(row.length-1)):0,x0=(W-D-step*(row.length-1))/2,y=ri*rowGap;
    row.forEach((d,k)=>{const rot=((k-(row.length-1)/2)*3).toFixed(1);
      html+=`<button type="button" class="dk" data-dcard="${d.id}" style="left:${x0+k*step}px;top:${y}px;width:${D}px;height:${D}px;transform:rotate(${rot}deg);--r:${rot}deg;z-index:${ri*10+k}" aria-label="${esc(d.name)}${d.type?", "+d.type:""}">${discSVG(d)}</button>`})});
  // the bag's front panel covers the bottom half of the discs
  const types=[...new Set(inBag.map(d=>d.type||""))],typeLine=types.map(t=>`${inBag.filter(d=>(d.type||"")===t).length} ${t?t+(inBag.filter(d=>d.type===t).length>1?"s":""):"other"}`).join(" · ");
  html+=`<svg class="front" viewBox="0 0 ${W} ${frontH}" style="position:absolute;left:0;top:${slotH+D*.08}px;width:${W}px;height:${frontH}px;z-index:99">
    <defs><linearGradient id="bagg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F4F7C"/><stop offset="1" stop-color="#0B416B"/></linearGradient></defs>
    <path d="M6 10 Q6 2 16 2 H${W-16} Q${W-6} 2 ${W-6} 10 L${W-12} ${frontH-8} Q${W-13} ${frontH-1} ${W-22} ${frontH-1} H22 Q13 ${frontH-1} 12 ${frontH-8} Z" fill="url(#bagg)"/>
    <rect x="6" y="2" width="${W-12}" height="9" rx="4" fill="#72AE5A"/>
    <path d="M18 19 H${W-18}" stroke="#fff" stroke-opacity=".35" stroke-dasharray="5 4" stroke-width="1.5"/>
    <g transform="translate(${W/2},${frontH*(BAG_MARK==="patch"?.42:.56)})"><rect x="-62" y="-15" width="124" height="30" rx="8" fill="#082f4e" stroke="#72AE5A" stroke-width="1.5"/>
    <text text-anchor="middle" y="5.5" font-family="Montserrat,sans-serif" font-weight="800" font-size="15" letter-spacing=".5"><tspan fill="#fff">CHAIN</tspan><tspan fill="#72AE5A"> GANG</tspan></text></g>
    ${BAG_MARK==="patch"
      ?`<g transform="translate(${W/2-54},${frontH-29})"><rect width="108" height="22" rx="4" fill="#f7f9fb"/><rect x="2" y="2" width="104" height="18" rx="3" fill="none" stroke="#0B416B" stroke-opacity=".45" stroke-width=".8" stroke-dasharray="2.5 2"/><image href="brand/powered-by-danalytics.svg" x="5" y="2.5" width="98" height="17"/><title>Powered by DANalytics</title></g>`
      :`<text x="${W/2}" y="${frontH-10}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#fff" opacity=".7">${typeLine}</text>`}</svg></div>`;
  if(off.length)html+=`<div class="shelf"><span>Not in the bag:</span>${off.map(d=>`<button type="button" class="dk" data-dcard="${d.id}" aria-label="${esc(d.name)}">${discSVG(d,{small:true})}</button>`).join("")}</div>`;
  box.innerHTML=html;
  note.textContent=`${inBag.length} disc${inBag.length===1?"":"s"} in the bag${BAG_MARK==="patch"&&inBag.length?": "+typeLine:""}. Tap one for its stats.`;
}
// ---- flight chart: a top-down view from the tee. x = left/right of the line to the basket, y = distance ----
// Dashed = what the flight numbers promise for a right-handed backhand (turn pushes right early, fade pulls left late).
// Dots = where your throws really finished. Big dot = average, oval = the spread.
function flightSVG(rows,T,W=360,H=300){
  rows=rows.filter(r=>r.flights);if(!rows.length)return `<div class="empty">Mark throws with a disc picked to see its flight chart.</div>`;
  const pad={l:34,r:14,t:14,b:26};
  const byDisc=n=>T.filter(t=>t.disc===n&&t.kind!=="putt"&&t.ft>0&&t.side!=null&&(t.acc==null||t.acc<=50));
  const exp=r=>{const d=r.disc||{},turn=+d.turn||0,fade=+d.fade||0,dist=r.avg||200;return t=>[(-turn*9)*Math.sin(Math.PI*Math.min(1,t*1.05))*.9-fade*11*t**3,dist*t]};
  const all=rows.flatMap(r=>byDisc(r.name).map(t=>[t.side,t.ft]).concat([[exp(r)(1)[0],r.avg||0]]));
  const maxY=Math.max(100,...all.map(p=>p[1]))*1.1,maxX=Math.max(40,...all.map(p=>Math.abs(p[0])))*1.25;
  const X=v=>pad.l+(v+maxX)/(2*maxX)*(W-pad.l-pad.r),Y=v=>H-pad.b-v/maxY*(H-pad.t-pad.b);
  let g=`<rect x="${pad.l}" y="${pad.t}" width="${W-pad.l-pad.r}" height="${H-pad.t-pad.b}" rx="8" fill="#72AE5A" fill-opacity=".08"/>`;
  const step=maxY>600?200:maxY>250?100:50;
  for(let v=step;v<maxY;v+=step)g+=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".1"/><text x="${pad.l-5}" y="${Y(v)+4}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">${v}′</text>`;
  g+=`<line x1="${X(0)}" x2="${X(0)}" y1="${pad.t}" y2="${H-pad.b}" stroke="currentColor" opacity=".35" stroke-dasharray="3 4"/>`+
    `<text x="${pad.l+4}" y="${H-8}" font-size="10" fill="currentColor" opacity=".6">◀ left</text><text x="${W-pad.r-4}" y="${H-8}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">right ▶</text><text x="${X(0)}" y="${H-8}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">tee</text>`;
  for(const r of rows){const d=r.disc||{name:r.name,id:r.name},col=discColor(d),line=isLight(col)?shade(col,-.45):col,f=exp(r),pts=byDisc(r.name);
    const path=[...Array(21).keys()].map(i=>{const [x,y]=f(i/20);return(i?"L":"M")+X(x).toFixed(1)+","+Y(y).toFixed(1)}).join("");
    g+=`<path d="${path}" fill="none" stroke="${line}" stroke-width="2" stroke-dasharray="5 4" opacity=".75"/>`;
    for(const t of pts)g+=`<circle cx="${X(t.side)}" cy="${Y(t.ft)}" r="3.2" fill="${line}" opacity=".45"><title>${esc(r.name)}: ${t.ft}′, ${Math.abs(t.side)}′ ${t.side<0?"left":"right"}</title></circle>`;
    if(pts.length){const ax=sum(pts.map(t=>t.side))/pts.length,ay=sum(pts.map(t=>t.ft))/pts.length,sx=pts.length>1?Math.sqrt(sum(pts.map(t=>(t.side-ax)**2))/(pts.length-1)):0,sy=r.sd||0;
      const cx=X(ax),cy=Y(ay),[ex]=f(.5);
      g+=`<path d="M${X(0)},${Y(0)} Q${X(ex*1.2)},${Y(ay*.55)} ${cx},${cy}" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>`;
      if(sx||sy)g+=`<ellipse cx="${cx}" cy="${cy}" rx="${Math.max(3,sx/(2*maxX)*(W-pad.l-pad.r))}" ry="${Math.max(3,sy/maxY*(H-pad.t-pad.b))}" fill="${line}" fill-opacity=".12" stroke="${line}" stroke-opacity=".5"/>`;
      g+=`<circle cx="${cx}" cy="${cy}" r="6" fill="${line}" stroke="#fff" stroke-width="2"/><text x="${cx+(ax<0?-9:9)}" y="${cy+4}" text-anchor="${ax<0?"end":"start"}" font-size="11" font-weight="800" font-family="Montserrat,sans-serif" fill="${line}" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(r.name)}</text>`}}
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flight chart" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`;
}
// ---- stat card for one disc ----
let cardDisc=null;
function openCard(id){
  const d=discs().find(x=>x.id===id);if(!d)return;cardDisc=id;
  const T=throwsPlus().filter(t=>t.disc===d.name),r=discStats(T)[0]||{flights:0,putts:0};
  $("dcimg").innerHTML=discSVG(d);$("dcardh").textContent=d.name;
  $("dcmeta").textContent=[d.type?d.type[0].toUpperCase()+d.type.slice(1):"",d.brand,d.bag?"in the bag":"on the shelf"].filter(Boolean).join(" · ");
  // tap a number to change it: flight numbers and weight in grams
  $("dcfl").innerHTML=[["speed","Speed",.5],["glide","Glide",.5],["turn","Turn",.5],["fade","Fade",.5],["weight","Grams",1]].map(([k,l,st])=>`<label class="${k==="weight"?"wt":""}"><input type="number" inputmode="decimal" step="${st}" data-cf="${k}" value="${d[k]??""}" placeholder="–" aria-label="${l}">${l}</label>`).join("");
  const st=(v,l)=>`<div class="stat"><b class="num">${v}</b><span>${l}</span></div>`;
  $("dcstats").innerHTML=r.flights||r.putts?st(r.flights,"throws")+st(r.avg!=null?Math.round(r.avg)+"′":"–","average")+st(r.max!=null?r.max+"′":"–","longest")+st(r.sd!=null?"±"+Math.round(r.sd)+"′":"–","spread")+st(r.side!=null?(Math.abs(r.side)<6?"straight":Math.round(Math.abs(r.side))+"′ "+(r.side<0?"L":"R")):"–","finishes")+st(r.putts?Math.round(100*r.made/r.putts)+"%":r.leftAvg!=null?Math.round(r.leftAvg)+"′":"–",r.putts?`putts made (${r.made}/${r.putts})`:"leaves you")
    :`<div class="empty" style="grid-column:1/-1">No throws with this disc yet. Pick it under the map before you tap 🥏 Mark throw.</div>`;
  $("dcchart").innerHTML=r.flights?flightSVG([{...r,disc:d}],T):"";
  if(!$("dcard").open)$("dcard").showModal();
}
$("dcard").addEventListener("click",e=>{});
$("dcfl").addEventListener("change",e=>{const k=e.target.dataset.cf;if(!k)return;const L=discs(),d=L.find(x=>x.id===cardDisc);if(!d)return;
  const v=e.target.value;d[k]=v===""?null:Math.max(k==="weight"?100:-10,Math.min(k==="weight"?200:15,+v));saveDiscs(L);openCard(cardDisc);if($("discd").open)discTab($("dbagv").hidden?"edit":"bag");renderThrows();renderHist()});
$("dcphoto").onclick=()=>{photoFor=cardDisc;$("dphoto").click()};
$("dcedit").onclick=()=>{$("dcard").close();openDiscs("edit")};
// Share card: draw a 1080x1350 image (good for Instagram and texts) and hand it to the share sheet
async function cardImage(d){
  const T=throwsPlus().filter(t=>t.disc===d.name),r=discStats(T)[0]||{},W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  await document.fonts.load("800 40px Montserrat").catch(()=>{});
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#0F4F7C");bg.addColorStop(1,"#082f4e");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle="#72AE5A";g.fillRect(0,0,W,14);
  g.font="800 54px Montserrat, sans-serif";g.textBaseline="alphabetic";g.fillStyle="#fff";g.fillText("Chain",70,110);const cw=g.measureText("Chain ").width;g.fillStyle="#72AE5A";g.fillText("Gang",70+cw,110);
  g.font="500 30px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.7)";g.fillText("Disc stats",70,155);
  // the disc
  const img=new Image(),src=URL.createObjectURL(new Blob([discSVG(d).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" ')],{type:"image/svg+xml"}));
  const ph=discPhotos[d.id];
  await new Promise(ok=>{img.onload=ok;img.onerror=ok;img.src=src});
  g.save();g.shadowColor="rgba(0,0,0,.45)";g.shadowBlur=40;g.shadowOffsetY=16;
  if(ph){const pi=new Image();await new Promise(ok=>{pi.onload=ok;pi.onerror=ok;pi.src=ph});g.beginPath();g.arc(250,400,180,0,7);g.fillStyle=shade(discColor(d),-.35);g.fill();g.shadowColor="transparent";g.save();g.beginPath();g.arc(250,400,172,0,7);g.clip();g.drawImage(pi,78,228,344,344);g.restore()}
  else g.drawImage(img,70,220,360,360);
  g.restore();URL.revokeObjectURL(src);
  g.fillStyle="#fff";g.font="800 64px Montserrat, sans-serif";let nm=d.name;while(g.measureText(nm).width>560&&nm.length>3)nm=nm.slice(0,-1);g.fillText(nm,470,330);
  g.font="500 30px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.75)";g.fillText([d.type,d.brand].filter(Boolean).join(" · "),472,378);
  [["SPEED",d.speed],["GLIDE",d.glide],["TURN",d.turn],["FADE",d.fade],["WEIGHT g",d.weight]].forEach(([l,v],i)=>{const x=472+i*108,w=i===4?110:96;g.fillStyle=i===4?"rgba(114,174,90,.22)":"rgba(255,255,255,.1)";g.beginPath();g.roundRect(x,410,w,100,18);g.fill();
    g.fillStyle="#fff";g.font=`800 ${i===4?38:44}px Montserrat, sans-serif`;g.textAlign="center";g.fillText(v==null||v===""?"–":String(v),x+w/2,465);g.font="600 17px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.65)";g.fillText(l,x+w/2,495);g.textAlign="left"});
  const stats=[[r.flights||0,"throws"],[r.avg!=null?Math.round(r.avg)+"′":"–","average"],[r.max!=null?r.max+"′":"–","longest"],[r.sd!=null?"±"+Math.round(r.sd)+"′":"–","spread"],[r.side!=null?(Math.abs(r.side)<6?"straight":Math.round(Math.abs(r.side))+"′ "+(r.side<0?"left":"right")):"–","finishes"],[r.putts?Math.round(100*r.made/r.putts)+"%":r.leftAvg!=null?Math.round(r.leftAvg)+"′":"–",r.putts?"putts made":"leaves you"]];
  stats.forEach(([v,l],i)=>{const x=70+(i%3)*320,y=640+Math.floor(i/3)*170;g.fillStyle="rgba(255,255,255,.08)";g.beginPath();g.roundRect(x,y,300,150,22);g.fill();
    g.fillStyle=i===2?"#FFD76A":"#fff";g.font="800 58px Montserrat, sans-serif";g.fillText(String(v),x+26,y+80);g.font="500 26px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.7)";g.fillText(l,x+28,y+122)});
  // mini flight chart
  if(r.flights){const svgTxt=flightSVG([{...r,disc:d}],T,640,170).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="940" height="250" style="color:#ffffff" ');
    const ci=new Image(),cu=URL.createObjectURL(new Blob([svgTxt.replace(/currentColor/g,"#ffffff").replace(/stroke="#fff" stroke-width="3"/g,'stroke="#0B416B" stroke-width="3"')],{type:"image/svg+xml"}));
    await new Promise(ok=>{ci.onload=ok;ci.onerror=ok;ci.src=cu});g.drawImage(ci,70,990,940,250);URL.revokeObjectURL(cu)}
  g.font="600 26px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.75)";g.fillText("chaingang.danalytics.tech",70,1300);
  g.textAlign="right";g.fillStyle="#72AE5A";g.font="700 24px Montserrat, sans-serif";g.fillText("Powered by DANalytics",W-70,1300);g.textAlign="left";
  return new Promise(ok=>cv.toBlob(ok,"image/png"));
}
$("dcshare").onclick=async()=>{const d=discs().find(x=>x.id===cardDisc);if(!d)return;
  const blob=await cardImage(d),fname=d.name.replace(/[^\w-]+/g,"-").toLowerCase()+"-chain-gang.png",file=new File([blob],fname,{type:"image/png"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[file],title:`My ${d.name}`,text:"My disc stats from Chain Gang, the free disc golf scorecard"});return}}catch(err){if(err&&err.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};

// ---------- My discs dialog ----------
function drawDiscs(){
  const L=discs(),st=Object.fromEntries(discStats(throwsPlus()).map(r=>[r.name,r])),num=(k,d,lab,step)=>`<label>${lab}<input type="number" step="${step||1}" inputmode="decimal" data-dk="${k}" data-id="${d.id}" value="${d[k]??""}"></label>`;
  const mine=discOrder()==="mine";
  $("dlist").innerHTML=(L.length>1?`<div class="dord" role="group" aria-label="Disc order on the Play screen"><span>Order of the disc buttons when you play:</span><button type="button" data-dord="used" aria-pressed="${!mine}">Most used first</button><button type="button" data-dord="mine" aria-pressed="${mine}">My order</button>${mine?"<small>Move a disc with ▲ ▼. The top one shows first.</small>":"<small>Counted from your throws in saved rounds. Pick My order to set it yourself.</small>"}</div>`:"")+
    (L.length?L.map((d,k)=>{const r=st[d.name];return `<div class="drow">${mine&&L.length>1?`<div class="dmv"><button type="button" data-dmv="${d.id}:-1" aria-label="Move ${esc(d.name)} up"${k?"":" disabled"}>▲</button><button type="button" data-dmv="${d.id}:1" aria-label="Move ${esc(d.name)} down"${k<L.length-1?"":" disabled"}>▼</button></div>`:""}
    <input data-dk="name" data-id="${d.id}" value="${esc(d.name)}" maxlength="24" aria-label="Disc name">
    <select data-dk="type" data-id="${d.id}" aria-label="Disc type"><option value="">type…</option>${DTYPES.map(t=>`<option${d.type===t?" selected":""}>${t}</option>`).join("")}</select>
    <label class="chk" style="font-size:13px"><input type="checkbox" data-dk="bag" data-id="${d.id}"${d.bag?" checked":""}> bag</label>
    <div class="fl"><label class="br">Brand<input data-dk="brand" data-id="${d.id}" value="${esc(d.brand||"")}" maxlength="24"></label><label class="br">Plastic<input data-dk="plastic" data-id="${d.id}" value="${esc(d.plastic||"")}" maxlength="24" placeholder="Star, ESP…"></label>${num("weight",d,"Weight g")}${num("speed",d,"Speed",.5)}${num("glide",d,"Glide",.5)}${num("turn",d,"Turn",.5)}${num("fade",d,"Fade",.5)}</div>
    <div class="sw"><button type="button" data-dpic="${d.id}" style="width:auto;border-radius:13px;padding:0 8px;font-size:12px">📷 ${discPhotos[d.id]?"New photo":"Photo"}</button>${DCOLORS.map(c=>`<button type="button" data-dcol="${c}" data-id="${d.id}" style="background:${c}" aria-label="Color ${c}" aria-pressed="${discColor(d)===c}"></button>`).join("")}</div>
    <div class="st"><span class="dmini">${discSVG(d,{small:true})}</span>${r&&r.flights?`${r.flights} throws · avg ${Math.round(r.avg)}′ · max ${r.max}′${r.sd!=null?` · ±${Math.round(r.sd)}′`:""}${r.side!=null?` · ${driftWord(r.side)}`:""}`:"No throws yet."} <button type="button" class="del" data-ddel="${d.id}">Remove</button></div></div>`}).join(""):`<div class="empty">No discs yet. Add the ones in your bag below.</div>`);
}
let photoFor=null;
function discTab(t){$("dtabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dt===t));$("dbagv").hidden=t!=="bag";$("deditv").hidden=t!=="edit";if(t==="bag")drawBag();else drawDiscs()}
async function openDiscs(tab){await loadDiscPhotos();if(!$("discd").open)$("discd").showModal();discTab(tab||(discs().length?"bag":"edit"))}
$("dtabs").addEventListener("click",e=>{const b=e.target.closest("[data-dt]");if(b)discTab(b.dataset.dt)});
$("bagview").addEventListener("click",e=>{const b=e.target.closest("[data-dcard]");if(b)openCard(b.dataset.dcard)});
$("dphoto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f||!photoFor)return;
  try{await discPhoto(f,photoFor)}catch{$("msg").textContent="Couldn't read that photo.";return}
  if($("dcard").open)openCard(photoFor);if($("discd").open)discTab($("dbagv").hidden?"edit":"bag");renderThrows();caddySoon()};
$("dadd").onclick=()=>{const v=$("dnew").value.trim();if(!v)return;const L=discs();
  if(L.some(d=>d.name.toLowerCase()===v.toLowerCase())){$("dnew").select();return}
  L.push({id:"d"+Date.now().toString(36),name:v,type:/putt|aviar|judge|luna|envy|p2/i.test(v)?"putter":"",bag:true});saveDiscs(L.slice(0,60));$("dnew").value="";discTab($("dbagv").hidden?"edit":"bag");renderThrows();$("dnew").focus()};
$("dnew").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("dadd").click()}};
$("dlist").addEventListener("change",e=>{const t=e.target,k=t.dataset.dk;if(!k)return;const L=discs(),d=L.find(x=>x.id===t.dataset.id);if(!d)return;
  if(k==="bag")d.bag=t.checked;
  else if(k==="name"){const v=t.value.trim();if(!v||L.some(x=>x!==d&&x.name===v)){t.value=d.name;return}
    // renaming keeps the history: update the name on saved throws too
    for(const r of rounds)for(const th of r.throws||[])if(th.disc===d.name)th.disc=v;for(const th of draft.throws||[])if(th.disc===d.name)th.disc=v;
    {const FL=fieldAll();for(const S of FL)for(const th of S.throws||[])if(th.disc===d.name)th.disc=v;ls.set("cg-field",FL)}
    for(const p in draft.discs||{})if(draft.discs[p]===d.name)draft.discs[p]=v;d.name=v;ls.set("cr-rounds2",rounds);saveDraft()}
  else if(k==="type"||k==="brand")d[k]=t.value.trim();
  else d[k]=t.value===""?null:Math.max(-10,Math.min(k==="weight"?250:15,+t.value));
  saveDiscs(L);renderThrows();renderHist()});
$("dlist").addEventListener("click",e=>{
  const od=e.target.closest("[data-dord]");if(od){
    // switching to My order starts from the order you see now (most used first), so nothing jumps around
    if(od.dataset.dord==="mine"&&!ls.get("cg-discorder-set",false)){const me=draft.players[thrower()].name,O=bagOrder(me),L=discs(),inB=L.filter(d=>d.bag).sort((a,b)=>O.indexOf(a.name)-O.indexOf(b.name));saveDiscs([...inB,...L.filter(d=>!d.bag)]);ls.set("cg-discorder-set",true)}
    ls.set("cg-discorder",od.dataset.dord);drawDiscs();renderThrows();return}
  const mv=e.target.closest("[data-dmv]");if(mv){const [id,d]=mv.dataset.dmv.split(":"),L=discs(),i=L.findIndex(x=>x.id===id),k=i+ +d;
    if(i>=0&&k>=0&&k<L.length){[L[i],L[k]]=[L[k],L[i]];saveDiscs(L);drawDiscs();renderThrows();const b=$("dlist").querySelector(`[data-dmv="${id}:${d}"]`);if(b&&!b.disabled)b.focus()}return}
  const pc=e.target.closest("[data-dpic]");if(pc){photoFor=pc.dataset.dpic;$("dphoto").click();return}
  const cc=e.target.closest("[data-dcol]");if(cc){const L=discs(),d=L.find(x=>x.id===cc.dataset.id);if(d){d.color=cc.dataset.dcol;saveDiscs(L);drawDiscs();renderThrows()}return}
  const b=e.target.closest("[data-ddel]");if(!b)return;
  if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Tap again";setTimeout(()=>{if(b.isConnected){b.dataset.arm="";b.textContent="Remove"}},3000);return}
  photoDB.del("disc|"+b.dataset.ddel).catch(()=>{});saveDiscs(discs().filter(d=>d.id!==b.dataset.ddel));drawDiscs();renderThrows()}); // past throws keep the disc name

// ---------- Group sync by QR code ----------
// The card is packed small (numbers instead of words, map points as offsets), compressed, then shown as a
// short loop of QR codes. A friend's phone scans the loop, unpacks it and merges it into their card.
// Merging is safe to repeat: the newest score for each player and hole wins, and throws are matched by id.
const SYNC_CHUNK=420,KINDS={drive:"d",approach:"a",putt:"p"},KINDS_BACK={d:"drive",a:"approach",p:"putt"};
const b64u={enc:u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode(...u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},
  dec:s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))};
async function zip(str,back){const cs=back?new DecompressionStream("deflate-raw"):new CompressionStream("deflate-raw");
  const out=new Response(new Blob([str]).stream().pipeThrough(cs));return back?await out.text():new Uint8Array(await out.arrayBuffer())}
function packCard(){
  const c=COURSES[draft.course],names=draft.players.map(p=>p.name),T=(draft.throws||[]).filter(t=>names.includes(t.p));
  const pts=T.flatMap(t=>[t.from,t.to]).filter(Boolean),o=pts.length?[+pts[0][0].toFixed(4),+pts[0][1].toFixed(4)]:[0,0];
  const off=q=>q?[Math.round((q[0]-o[0])*1e6),Math.round((q[1]-o[1])*1e6)]:[null,null];
  const t0=Math.min(Date.now(),...Object.values(draft.st||{}),...T.map(t=>t.t));
  const ds=[...new Set(T.map(t=>t.disc).filter(Boolean))];
  return {v:1,g:draft.gid,c:draft.course,cn:c.name,ho:draft.holes||null,t0,o,ds,
    pl:draft.players.map(p=>[p.name,p.scores.map(v=>v||0),p.scores.map((_,i)=>{const t=(draft.st||{})[p.name+"|"+i];return t?Math.round((t-t0)/1000):-1})]),
    th:T.map(t=>[t.id,names.indexOf(t.p),t.h,t.n,KINDS[t.kind]||"a",...off(t.from),...off(t.to),t.ft??null,t.before??null,t.left??null,t.dz??null,t.acc??null,t.disc?ds.indexOf(t.disc):-1,t.circle||null,t.made==null?null:t.made?1:0,Math.round((t.t-t0)/100)]),
    x:(draft.gone||[]).slice(-200)};
}
function mergeCard(P){
  if(!P||P.v!==1||!Array.isArray(P.pl))throw new Error("That isn't a Chain Gang sync code.");
  let key=COURSES[P.c]&&COURSES[P.c].name===P.cn?P.c:Object.keys(COURSES).find(k=>COURSES[k].name===P.cn);
  if(!key)throw new Error(`Their course "${P.cn}" isn't on this phone. Ask them to share it (Course → Share), import it, then sync again.`);
  const empty=!draft.players.some(p=>p.scores.some(Boolean))&&!(draft.throws||[]).length;
  if(key!==draft.course){if(!empty)throw new Error(`They're scoring ${P.cn}, but this card is on ${COURSES[draft.course].name}.`);
    draft.course=key;draft.players.forEach(p=>p.scores=[]);draft.throws=[];sel=null;vb=null}
  const n=COURSES[key].par.length;
  if(P.ho||draft.holes){const a=new Set([...(draft.holes||[...Array(n).keys()]),...(P.ho||[...Array(n).keys()])]);draft.holes=a.size>=n?null:[...a].sort((x,y)=>x-y)}
  draft.st=draft.st||{};draft.gone=draft.gone||[];
  const gone=new Set([...draft.gone,...(P.x||[])]);draft.gone=[...gone].slice(-400);
  let added=[],scores=0,skipped=[];
  P.pl.forEach(([name,sc,ts],j)=>{
    const hasThrows=P.th.some(t=>t[1]===j);if(!sc.some(Boolean)&&!hasThrows)return; // an unused name on their card
    let me=draft.players.find(p=>p.name===name);
    if(!me){if(draft.players.length>=4){skipped.push(name);return}me={name,scores:[]};draft.players.push(me);added.push(name)}
    while(me.scores.length<n)me.scores.push(0);
    sc.forEach((v,i)=>{if(!v||i>=n)return;const tin=ts[i]>=0?P.t0+ts[i]*1000:0,tl=draft.st[name+"|"+i]||0;
      if(!me.scores[i]||tin>tl){if(me.scores[i]!==v)scores++;me.scores[i]=v;draft.st[name+"|"+i]=Math.max(tin,tl)}})});
  const have=new Set((draft.throws||[]).map(t=>t.id)),back=(dx,dy)=>dx==null?null:[+(P.o[0]+dx/1e6).toFixed(7),+(P.o[1]+dy/1e6).toFixed(7)];
  let nt=0;
  for(const a of P.th){const [id,pi,h,num,k,fx,fy,tx,ty,ft,before,left,dz,acc,di,circle,made,dt]=a,name=(P.pl[pi]||[])[0];
    if(have.has(id)||gone.has(id)||!draft.players.some(p=>p.name===name))continue;
    const t={id,p:name,h,n:num,kind:KINDS_BACK[k]||"approach",from:back(fx,fy),to:back(tx,ty),ft,t:P.t0+dt*100};
    if(before!=null)t.before=before;if(left!=null)t.left=left;if(dz!=null)t.dz=dz;if(acc!=null)t.acc=acc;if(di>=0)t.disc=P.ds[di];if(circle)t.circle=circle;if(made!=null)t.made=!!made;
    draft.throws.push(t);nt++}
  draft.throws=draft.throws.filter(t=>!gone.has(t.id));
  if(P.g&&(!draft.gid||P.g<draft.gid))draft.gid=P.g; // both phones end up with the same round id
  saveDraft();renderCard();renderHist();
  return {added,scores,throws:nt,skipped};
}
let qrFrames=[],qrTimer=0,qrStream=null,qrLoop=0;
function loadScript(src){return new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>no(new Error("Couldn't load "+src));document.head.appendChild(s)})}
function drawQR(text,cv=$("qrc")){
  const q=qrcode(0,"L");q.addData(text);q.make();const n=q.getModuleCount(),px=Math.max(2,Math.floor(300/(n+8)));
  cv.width=cv.height=(n+8)*px;const g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,cv.width,cv.height);g.fillStyle="#0B416B";
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect((c+4)*px,(r+4)*px,px,px);
}
// ---- Share the app itself: "throw" Chain Gang to a friend. The code holds the web address and nothing else. ----
const APP_NAME=APP_URL.replace(/^https?:\/\/|\/$/g,"");
// The DANalytics mountain mark, cut out of the "Powered by" lockup that the app already keeps for offline use
let markPic;
function markImage(){return markPic||(markPic=(async()=>{try{
  const t=await (await fetch("brand/powered-by-danalytics.svg")).text(),defs=t.match(/<defs>[\s\S]*?<\/defs>/),m=t.match(/<g transform="translate\(0,1\) scale\(0\.075\)">([\s\S]*?)<\/g><path/);
  if(!defs||!m)return null;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 20 560 400" width="560" height="400">${defs[0]}${m[1]}</svg>`,im=new Image(),u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
  await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=u});return im}catch{return null}})())}
// Letters around a circle. mid = the angle the words are centred on (-90° is the top, 90° the bottom).
function arcText(g,parts,cx,cy,r,mid,font,gap,bottom){
  g.save();g.font=font;g.textBaseline="middle";g.textAlign="center";
  const L=parts.flatMap(([t,col])=>[...t].map(ch=>[ch,col,g.measureText(ch).width+gap])),tot=L.reduce((s,x)=>s+x[2],0)/r,dir=bottom?-1:1;let a=mid-dir*tot/2;
  for(const [ch,col,w] of L){const h=w/r/2;a+=dir*h;g.save();g.translate(cx+r*Math.cos(a),cy+r*Math.sin(a));g.rotate(a+(bottom?-1:1)*Math.PI/2);g.fillStyle=col;g.fillText(ch,0,0);g.restore();a+=dir*h}
  g.restore();
}
// A white disc with a navy rim, stamped like a real one: CHAIN GANG on top, the code in the flight plate, Powered by DANalytics below
async function shareDisc(g,cx,cy,R,edge){
  await loadScript("lib/qrcode.js");try{await document.fonts.load("800 40px Montserrat")}catch{}
  const mark=await markImage();
  g.save();
  if(edge){g.fillStyle=edge;g.beginPath();g.arc(cx,cy,R,0,7);g.fill()} // a bright edge so the disc stands out on a dark page
  g.fillStyle="#0B416B";g.beginPath();g.arc(cx,cy,edge?R*.978:R,0,7);g.fill();
  const face=g.createRadialGradient(cx-R*.25,cy-R*.3,R*.1,cx,cy,R*.93);face.addColorStop(0,"#ffffff");face.addColorStop(.8,"#f6f8fa");face.addColorStop(1,"#e3e9ee");
  g.fillStyle=face;g.beginPath();g.arc(cx,cy,R*.93,0,7);g.fill();
  g.strokeStyle="rgba(11,65,107,.14)";g.lineWidth=Math.max(1,R*.006);g.beginPath();g.arc(cx,cy,R*.705,0,7);g.stroke();
  // the code: "M" survives a scuffed print better than "L". Whole pixels per square keep the edges sharp.
  const q=qrcode(0,"M");q.addData(APP_URL);q.make();const n=q.getModuleCount(),px=Math.max(1,Math.floor(R*.86/n)),s=px*n,x0=Math.round(cx-s/2),y0=Math.round(cy-s/2-R*.02);
  g.fillStyle="#0B416B";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect(x0+c*px,y0+r*px,px,px);
  arcText(g,[["CHAIN ","#0B416B"],["GANG","#4E7A50"]],cx,cy,R*.795,-Math.PI/2,`800 ${R*.115}px Montserrat, sans-serif`,R*.022,false);
  arcText(g,[["POWERED BY ","#5b6b78"],["DAN","#0B416B"],["ALYTICS","#4E7A50"]],cx,cy,R*.8,Math.PI/2,`800 ${R*.078}px Montserrat, sans-serif`,R*.016,true);
  if(mark){const w=R*.2,h=w*400/560;g.drawImage(mark,cx-w/2,y0+s+R*.035,w,h)}
  // a soft highlight, kept off the code
  g.globalAlpha=.5;g.fillStyle="#fff";g.beginPath();g.ellipse(cx-R*.5,cy-R*.72,R*.2,R*.05,-.6,0,7);g.fill();
  g.restore();
}
async function openShareApp(){
  const cv=$("appqr"),g=cv.getContext("2d");g.clearRect(0,0,cv.width,cv.height);await shareDisc(g,cv.width/2,cv.height/2,cv.width/2-4);
  $("appurl").textContent=APP_NAME;$("appmsg").textContent="";$("appd").showModal();
}
// A 1080 x 1350 picture to post in a group chat or pin to the board at a course
async function appImage(){
  const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  try{await document.fonts.load("800 60px Montserrat")}catch{}
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#0B416B");bg.addColorStop(.6,"#0F4F7C");bg.addColorStop(1,"#1F78B4");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle="#72AE5A";g.fillRect(0,0,W,14);
  g.textBaseline="alphabetic";g.textAlign="center";g.font="800 92px Montserrat, sans-serif";const cw=g.measureText("Chain ").width,gw=g.measureText("Gang").width,x0=(W-cw-gw)/2;
  g.textAlign="left";g.fillStyle="#fff";g.fillText("Chain",x0,130);g.fillStyle="#72AE5A";g.fillText("Gang",x0+cw,130);g.textAlign="center";
  g.font="500 36px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.88)";g.fillText("The free disc golf scorecard that measures your throws",W/2,192);
  // the disc in flight: a few trailing arcs behind it, then the disc itself with a shadow
  const cx=W/2+18,cy=690,R=400;
  g.save();g.lineCap="round";for(const [dy,len,al,lw] of [[-230,240,.4,10],[-85,330,.55,14],[70,300,.45,12],[220,210,.32,9]]){g.strokeStyle=`rgba(255,255,255,${al})`;g.lineWidth=lw;g.beginPath();
    const xe=cx-Math.sqrt(Math.max(0,R*R-dy*dy))-26;g.moveTo(xe-len,cy+dy+34);g.quadraticCurveTo(xe-len*.45,cy+dy-4,xe,cy+dy);g.stroke()}g.restore();
  g.save();g.shadowColor="rgba(0,0,0,.4)";g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle="#0B416B";g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.restore();
  await shareDisc(g,cx,cy,R,"#72AE5A");
  g.textAlign="center";g.fillStyle="#fff";g.font="800 60px Montserrat, sans-serif";g.fillText("Catch! Point your camera here",W/2,1196);
  g.font="600 30px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.88)";g.fillText("No app store  ·  No account  ·  Works with no signal",W/2,1248);
  g.font="700 32px Montserrat, sans-serif";g.fillStyle="#fff";g.fillText(APP_NAME,W/2,1310);
  return new Promise(ok=>cv.toBlob(ok,"image/png"));
}
$("appsend").onclick=async()=>{
  try{if(navigator.share){await navigator.share({title:"Chain Gang",text:"Catch! Chain Gang is a free disc golf scorecard. No app store, no account, and it works with no signal.",url:APP_URL});count("app-shared");return}}catch(err){if(err&&err.name==="AbortError")return}
  $("appcopy").click();
};
$("appcopy").onclick=async()=>{try{await navigator.clipboard.writeText(APP_URL);count("app-shared");$("appmsg").textContent="✓ Link copied. Paste it into a text or email."}catch{$("appmsg").textContent="Copy this by hand: "+APP_URL}};
$("apppic").onclick=async()=>{$("appmsg").textContent="Making the picture…";
  try{const how=await giveFile(await appImage(),"chain-gang-try-it.png","Try Chain Gang");$("appmsg").textContent=how?"✓ Picture "+how+".":"";if(how)count("app-shared")}catch(err){$("appmsg").textContent="";oops(err,"Could not make the picture")}};
$("sharefoot").onclick=e=>{e.preventDefault();openShareApp()};
// ---------- Install Chain Gang: once a round is saved, offer to put the app on the home screen ----------
// Chrome, Edge and Samsung Internet hand the page a "beforeinstallprompt" event when the app can be installed.
// We keep that event and open the browser's own install window when the player taps our button.
// iPhones and iPads have no such event, so there we show the three taps instead. Nothing is sent anywhere.
// Remembered on this phone in "cg-install": "no" = the player said not now, "done" = installed.
let installEvt=null,installAsk=false;
const UA=navigator.userAgent,isIOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),
  isMacSafari=!isIOS&&/Macintosh/.test(UA)&&/Safari\//.test(UA)&&!/Chrome|Chromium|Edg\//.test(UA);
const installedNow=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true; // opened from its own icon
const SHARE_ICON=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="a square with an arrow pointing up"><path d="M12 15V3M8 7l4-4 4 4M7 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2"/></svg>`;
function installWay(){ // how this browser can install the app; "" = it cannot, or it already is
  if(installedNow())return "";
  if(installEvt)return "button";
  if(ls.get("cg-install","")==="done")return "";
  return isIOS?"ios":isMacSafari?"mac":"";
}
// The version this page is running, read from the number index.html puts on app.js (the same number as VERSION in sw.js).
const APP_VER=((document.querySelector('script[src*="app.js"]')||{}).src||"").match(/[?&]v=(\d+)/)?.[1]||"";
function renderInstall(){
  $("verfoot").textContent=(APP_VER?"Version "+APP_VER:"")+(installedNow()?" · ✓ Installed on this device":"");
  const way=installWay(),show=!!way&&(installAsk||(rounds.length>0&&ls.get("cg-install","")!=="no")),phone=matchMedia("(pointer:coarse)").matches;
  $("instfoot").hidden=!way;
  const why=`<span>It opens full screen like an app and works with no signal out on the course. Free, with no app store and no account.</span>`;
  const html=!show?"":way==="button"?`<b>📲 ${phone?"Put Chain Gang on your home screen":"Install Chain Gang on this computer"}</b>${why}<div class="row"><button type="button" class="primary" data-inst="go">📲 Install Chain Gang</button><button type="button" data-inst="no">Not now</button></div>`
    :way==="ios"?`<b>📲 Put Chain Gang on your home screen</b>${why}<ol><li>Tap <b>Share</b> ${SHARE_ICON} (in Safari on newer iPhones, tap <b>•••</b> first).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol><small>No Share button? You may be inside another app's browser. Open ${esc(APP_URL.replace(/^https?:\/\/|\/$/g,""))} in Safari first.</small><div class="row"><button type="button" data-inst="no">Got it</button></div>`
    :`<b>📲 Put Chain Gang in your Dock</b>${why}<ol><li>In Safari's menu bar choose <b>File</b>.</li><li>Choose <b>Add to Dock</b>, then <b>Add</b>.</li></ol><div class="row"><button type="button" data-inst="no">Got it</button></div>`;
  for(const id of ["inst","instr"]){const el=$(id);el.hidden=!show;if(el._h!==html){el.innerHTML=html;el._h=html}}
}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;renderInstall()}); // preventDefault: we show our own button at a good moment
addEventListener("appinstalled",()=>{count("app-installed");installEvt=null;installAsk=false;ls.set("cg-install","done");renderInstall()});
document.addEventListener("click",async e=>{const b=e.target.closest("[data-inst]");if(!b)return;
  if(b.dataset.inst==="go"&&installEvt){const ev=installEvt;installEvt=null; // the event can open the install window only once
    try{await ev.prompt();const c=await ev.userChoice;ls.set("cg-install",c&&c.outcome==="accepted"?"done":"no")}catch{ls.set("cg-install","no")}}
  else ls.set("cg-install","no");
  installAsk=false;renderInstall()});
$("instfoot").querySelector("a").onclick=e=>{e.preventDefault();ls.set("cg-install","");installAsk=true;renderInstall();showTab("card");$("inst").scrollIntoView({block:"center"})};
$("cdshare").onclick=openShareApp;
async function showMyCode(){
  await loadScript("lib/qrcode.js");
  const data=b64u.enc(await zip(JSON.stringify(packCard()))),sid=Math.random().toString(36).slice(2,6);
  const parts=[];for(let i=0;i<data.length;i+=SYNC_CHUNK)parts.push(data.slice(i,i+SYNC_CHUNK));
  qrFrames=parts.map((d,i)=>`CG1:${sid}:${i+1}/${parts.length}:${d}`);
  let k=0;clearInterval(qrTimer);drawQR(qrFrames[0]);
  $("qrinfo").textContent=qrFrames.length>1?`${qrFrames.length} codes on a loop. Hold steady until their phone has them all.`:"Hold it up for a friend to scan.";
  if(qrFrames.length>1)qrTimer=setInterval(()=>{k=(k+1)%qrFrames.length;drawQR(qrFrames[k])},450);
}
function stopScan(){cancelAnimationFrame(qrLoop);if(qrStream)qrStream.getTracks().forEach(t=>t.stop());qrStream=null;$("scanbox").hidden=true;$("scanb").textContent="📷 Scan a friend's code"}
async function startScan(){
  if(qrStream){stopScan();return}
  if(!navigator.mediaDevices||!isSecureContext){$("scaninfo").textContent="The camera needs the installed app or an https:// address.";$("scanbox").hidden=false;return}
  try{qrStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false})}
  catch{$("scaninfo").textContent="Camera permission was blocked. Allow it in your browser settings.";$("scanbox").hidden=false;return}
  const v=$("qrv");v.srcObject=qrStream;await v.play().catch(()=>{});$("scanbox").hidden=false;$("scanb").textContent="Stop scanning";$("scaninfo").textContent="Point at a friend's code…";
  // Android Chrome has a built-in QR reader; everything else (iPhone too) uses jsQR
  const det="BarcodeDetector" in window?new BarcodeDetector({formats:["qr_code"]}):null;if(!det)await loadScript("lib/jsQR.js");
  const cv=document.createElement("canvas"),g=cv.getContext("2d",{willReadFrequently:true}),got={};let last=0;
  const tick=async now=>{if(!qrStream)return;qrLoop=requestAnimationFrame(tick);if(now-last<110||v.readyState<2)return;last=now;
    let txt=null;
    try{if(det){const r=await det.detect(v);txt=r[0]&&r[0].rawValue}
      else{const w=Math.min(640,v.videoWidth),h=Math.round(v.videoHeight*w/v.videoWidth);cv.width=w;cv.height=h;g.drawImage(v,0,0,w,h);const r=jsQR(g.getImageData(0,0,w,h).data,w,h,{inversionAttempts:"dontInvert"});txt=r&&r.data}}catch{}
    if(txt&&/^https?:\/\/[^#\s]+#(tee|join|chal|course)=/.test(txt)){stopScan();$("syncd").close();location.hash=new URL(txt).hash;return} // a sticker or link code
    if(txt&&/^CG2:/.test(txt)){$("scaninfo").textContent="That is a course swap code. Close this, pick Swap courses in the course list, then Scan theirs.";return}
    const m=txt&&/^CG1:(\w+):(\d+)\/(\d+):(.+)$/.exec(txt);if(!m)return;
    const [,sid,i,n,d]=m;(got[sid]=got[sid]||{n:+n,p:{}}).p[+i]=d;const G=got[sid],have=Object.keys(G.p).length;
    $("scaninfo").textContent=have<G.n?`Got ${have} of ${G.n} codes… keep holding`:"Got it! Merging…";
    if(have===G.n){stopScan();
      try{const P=JSON.parse(await zip(b64u.dec([...Array(G.n).keys()].map(k=>G.p[k+1]).join("")),true)),r=mergeCard(P);
        const bits=[r.added.length?`added ${r.added.join(", ")}`:"",r.scores?`${r.scores} score${r.scores>1?"s":""} updated`:"",r.throws?`${r.throws} throw${r.throws>1?"s":""} added`:""].filter(Boolean);
        $("scaninfo").textContent=`✅ Synced: ${bits.join(", ")||"already up to date"}.${r.skipped.length?` ${r.skipped.join(", ")} didn't fit (4 players max).`:""} Now let them scan yours.`;
        $("scanbox").hidden=false;showMyCode();
      }catch(err){$("scaninfo").textContent="⚠ "+(err.message||"Couldn't read that code. Try again.");$("scanbox").hidden=false}}
  };
  qrLoop=requestAnimationFrame(tick);
}
// ---- Invite a friend: a normal web link in a QR code. Their phone camera opens Chain Gang on your course,
// with your group's scores. Custom courses travel inside the link so their phone has the holes too.
async function inviteLink(){
  const P=packCard();P.th=[];P.x=[];
  if(!(draft.course in BUILTIN)){const c=COURSES[draft.course];P.course={name:c.name,par:c.par,ft:c.ft,gps:c.gps,pos:c.pos,lastPos:c.lastPos,teeElev:c.teeElev,...(c.par2?{par2:c.par2}:{}),...(Object.keys(shareMarks(c)).length?{marks:shareMarks(c)}:{})}}
  let data=b64u.enc(await zip(JSON.stringify(P)));
  if(data.length>1400&&P.course){P.course.gps={};for(const L of Object.values(P.course.pos||{}))for(const q of L)delete q.basket;data=b64u.enc(await zip(JSON.stringify(P)))}
  if(data.length>1400){P.pl=P.pl.map(([n])=>[n,[],[]]);data=b64u.enc(await zip(JSON.stringify(P)))}
  const base=/^https:/.test(location.protocol)&&!/localhost|127\.0\.0\.1/.test(location.hostname)?location.origin+location.pathname:APP_URL;
  return base+"#join="+data;
}
let qrMode="sync";
async function showInvite(){await loadScript("lib/qrcode.js");clearInterval(qrTimer);const url=await inviteLink();drawQR(url);
  $("qrinfo").textContent="Friends without Chain Gang: scan this with your phone camera. It opens the app on this course with your group's scores.";}
$("qrmode").addEventListener("click",async e=>{const b=e.target.closest("[data-qm]");if(!b)return;qrMode=b.dataset.qm;
  $("qrmode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));$("invrow").hidden=qrMode!=="invite";
  try{qrMode==="invite"?await showInvite():await showMyCode()}catch(err){$("qrinfo").textContent="⚠ "+err.message}});
$("invshare").onclick=async()=>{const url=await inviteLink();
  try{if(navigator.share){await navigator.share({title:"Join my round on Chain Gang",text:"Free disc golf scorecard. Tap to join my round:",url});return}}catch(err){if(err&&err.name==="AbortError")return}
  try{await navigator.clipboard.writeText(url);$("qrinfo").textContent="Link copied. Paste it in a text to your friend."}catch{$("qrinfo").textContent=url}};
// Opening an invite link: join that round
async function joinFromLink(){
  const m=/#join=([\w-]+)/.exec(location.hash);if(!m)return;
  history.replaceState(null,"",location.pathname+location.search);
  try{const P=JSON.parse(await zip(b64u.dec(m[1]),true));
    if(P.course&&!Object.values(COURSES).some(c=>c.name===P.cn)){const key="c"+Date.now().toString(36);
      COURSES[key]={...cleanCourse(P.course),name:String(P.cn).slice(0,60)};saveCourses();fillCourses()}
    // a fresh card for the joiner: drop empty placeholder players, keep anyone who already has scores
    const busy=draft.players.some(p=>p.scores.some(Boolean));
    if(!busy)draft={...blank(draft.course,[]),players:[]};
    const r=mergeCard(P);
    if(!draft.players.some(p=>!P.pl.some(q=>q[0]===p.name))&&draft.players.length<4){draft.players.push({name:"Me",scores:[]});saveDraft()}
    renderCard();renderHist();
    $("msg").innerHTML=`👋 Welcome to Chain Gang! You joined the round on <b>${esc(COURSES[draft.course].name)}</b>${r.added.length?` with ${esc(r.added.join(", "))}`:""}. Type your name in the "Me" box, and tap 👥 Group sync to swap scores as you play. Add the app to your home screen to use it offline.`;
    const me=[...document.querySelectorAll("#board input[data-name]")].find(x=>x.value==="Me");if(me){me.focus();me.select()}
    $("msg").scrollIntoView({behavior:"smooth",block:"center"});
  }catch(err){$("msg").textContent="⚠ That invite link didn't work: "+(err.message||"it may be cut off.")}
}
$("syncb").onclick=async()=>{qrMode="sync";$("qrmode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.qm==="sync"));$("invrow").hidden=true;$("syncd").showModal();$("scanbox").hidden=true;try{await showMyCode()}catch(e){$("qrinfo").textContent="⚠ "+e.message}};
$("scanb").onclick=startScan;
$("syncd").addEventListener("close",()=>{stopScan();clearInterval(qrTimer)});

// ---------- Play mode: one hole at a time, giant buttons, live distance ----------
// Layout, top to bottom: HOLE and PAR · distance · a row per player (score − / +) · Mark throw · tee and basket spots · Next hole.
let wakeLock=null,finOpen=false;
// Play options, remembered on this phone
const popt=()=>({map:true,auto:true,voice:false,left:false,lg:false,...ls.get("cg-playopt",{})});
const setPopt=(k,v)=>ls.set("cg-playopt",{...popt(),[k]:v});
// ---- Plays-like distance ----
// Uphill throws play longer and downhill throws play shorter. The usual rule of thumb in disc golf is that
// each foot of climb costs about 3 feet of distance, so a 250 ft hole that climbs 10 ft plays like about 280.
const PLAYS_K=3;
function elevAhead(h,from){ // feet of climb (+) or drop (−) from a spot on the hole to the basket, read off the hole's elevation profile
  const e=holeElev(h+1),X=hp(h);if(!e||e.pts.length<2)return null;
  const P=e.pts,end=P[P.length-1];
  if(!from||!X.tee||!X.basket)return end-P[0];
  const L=feet(X.tee,X.basket)||1,k=Math.max(0,Math.min(1,1-feet(from,X.basket)/L))*(P.length-1),i=Math.floor(k),a=P[i],b=P[Math.min(P.length-1,i+1)];
  return end-(a+(b-a)*(k-i));
}
const playsLike=(d,dz)=>dz==null||d==null?null:Math.max(0,Math.round(d+PLAYS_K*dz));
// ---- Tee order ("honors"): the best score on the last finished hole throws first; ties look one hole further back ----
function teeOrder(){
  const O=playOrder(),k=O.indexOf(sel),prev=O.slice(0,Math.max(0,k)).reverse().filter(i=>holeDone(i));
  if(!prev.length||draft.players.length<2)return null;
  return draft.players.map((_,j)=>j).sort((a,b)=>{for(const i of prev){const d=draft.players[a].scores[i]-draft.players[b].scores[i];if(d)return d}return a-b});
}
// ---- What a player has done on this hole before (their own saved rounds on this course) ----
function holeHistory(name,i,AT){
  const pos=hp(i).pos&&hp(i).pos.id,S=[];
  for(const r of rounds){if(r.course!==draft.course)continue;const p=r.players.find(q=>q.name===name);if(!p||!p.scores[i])continue;
    if(pos&&r.pos&&r.pos[i+1]&&r.pos[i+1]!==pos)continue;S.push(p.scores[i])}
  const D=AT.filter(t=>t.p===name&&t.course===draft.course&&t.h===i&&t.kind==="drive"&&t.ft>0&&(t.acc==null||t.acc<=50)&&(!pos||!t.pos||t.pos===pos));
  const by={};for(const t of D)if(t.disc)by[t.disc]=(by[t.disc]||0)+1;
  const disc=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];
  return{n:S.length,avg:S.length?sum(S)/S.length:null,best:S.length?Math.min(...S):null,drives:D.length,drive:D.length?Math.round(sum(D.map(t=>t.ft))/D.length):null,disc:disc?disc[0]:null};
}
// ---- Disc suggestion: the disc in your bag whose usual throw is closest to the distance left (needs 3 measured throws with a disc) ----
function suggestDisc(name,target,AT){
  if(target==null||target<=C2)return null; // inside the circles it is a putt
  const B=new Set(bag()),S=discStats(AT.filter(t=>t.p===name)).filter(r=>r.flights>=3&&r.avg&&(!B.size||B.has(r.name)));
  if(!S.length)return null;
  return S.reduce((m,r)=>Math.abs(r.avg-target)<Math.abs(m.avg-target)?r:m);
}
// ---- Auto next hole: when the last score on a hole goes in, count down and move on. Any tap stops it. ----
let autoT=0,autoN=0;
function stopAuto(){if(autoT){clearInterval(autoT);autoT=0;autoN=0;if($("play").open)renderNext()}} // only the Next label changes: redrawing more here would swallow the tap that stopped it
function startAuto(){
  const O=playOrder();if(!popt().auto||!$("play").open||O.indexOf(sel)===O.length-1||autoT)return;
  autoN=5;autoT=setInterval(()=>{autoN--;if(autoN<=0){clearInterval(autoT);autoT=0;autoN=0;if($("play").open&&!$("ace").open&&!finOpen)playNext(1)}else renderNext()},1000);renderNext();
}
// ---- Spoken summary when you arrive at a hole (off unless you turn it on) ----
// ---- Caddy talk: what the Caddy says as you walk up to a hole, and which way to the next tee ----
let spoke=null,walkUp=null,walkFrom=null,walkStill=null,sayU=null,talking=0,talkT=0;
// Android Chrome quietly drops a speak() that comes right after cancel(), and can drop an utterance nobody holds on to.
// So: cancel only when something is still talking (then wait a moment), keep the utterance, and pause voice commands
// while the Caddy talks (on Android the microphone takes the speaker away).
function sayIt(t){const S=window.speechSynthesis;if(!S||!t)return;
  const go=()=>{try{const u=new SpeechSynthesisUtterance(t);u.rate=1;u.lang=navigator.language||"en-US";
    const V=S.getVoices?S.getVoices()||[]:[],l2=u.lang.slice(0,2),v=V.find(x=>x.lang===u.lang&&x.localService)||V.find(x=>x.lang===u.lang)||V.find(x=>(x.lang||"").slice(0,2)===l2);if(v)u.voice=v;
    sayU=u;const done=()=>{if(sayU===u){sayU=null;talkOff()}};u.onend=done;u.onerror=done;
    talking=Date.now();clearTimeout(talkT);talkT=setTimeout(done,2500+t.length*90); // in case the phone never says it finished
    listenSync();if(S.paused&&S.resume)S.resume();S.speak(u)}catch{}};
  if(S.speaking||S.pending){try{S.cancel()}catch{}setTimeout(go,250)}else go()}
function talkOff(){talking=0;clearTimeout(talkT);setTimeout(listenSync,300)}
const spoken=t=>t.replace(/′/g," feet").replace(/(\d)\s*ft\b/g,"$1 feet");
// The sentences for hole i: par and length, the climb, every mark on the hole (nearest the tee first), your note, your history, a disc
function caddyLines(i){
  const c=COURSES[draft.course],X=hp(i),dz=elevAhead(i,null),like=X.ft?playsLike(X.ft,dz):null,out=[];
  out.push(`Hole ${i+1}, a par ${X.par}`+(X.ft?`, ${X.ft} feet${like!=null&&Math.abs(like-X.ft)>=5?`, playing like ${like}`:""}`:"")+".");
  if(dz!=null&&Math.abs(dz)>=6)out.push(`It is ${Math.round(Math.abs(dz))} feet ${dz>0?"uphill":"downhill"} to the basket.`);
  for(const {w} of sortedMarks(c,i,X))out.push(`${w.l}${w.txt?": "+w.txt.replace(/[.!?]+$/,""):""}${w.where?", "+w.where:""}.`);
  const note=((c.notes||{})[i+1]||"").trim();if(note)out.push(/[.!?]$/.test(note)?note:note+".");
  const pl=draft.players[thrower()],AT=throwsPlus(),HH=holeHistory(pl.name,i,AT);
  if(HH.n)out.push(`${draft.players.length>1?pl.name+", your":"Your"} best here is ${HH.best}, average ${HH.avg.toFixed(1)}.`);
  {const W=con("weather")&&wxFresh();if(W&&W.wind>=4)out.push(`Wind ${W.wind} miles an hour${X.tee&&X.basket?", "+WIND_WORD[windRel(W,bearing(X.tee,X.basket))]:""}.`)}
  const SG=suggestDisc(pl.name,like??(X.ft||null),AT);if(SG)out.push(`Try the ${SG.name}.${aimTip(SG,true)}`);
  const T=teeOrder();if(T&&draft.players.length>1)out.push(`${draft.players[T[0]].name} tees first.`);
  return out.map(spoken)}
// Called whenever the Play screen shows a hole. With live GPS and a known tee, it waits until you are walking up (within 200 ft of the tee).
function speakHole(force,arrived){
  if(!("speechSynthesis" in window))return;
  if(!force){if(!popt().voice||spoke===sel)return;
    const T=hp(sel).tee;if(!arrived&&me&&T&&feet(me,T)>250){if(walkUp!==sel){walkUp=sel;walkFrom=me;walkStill=null}return}
    spoke=sel;walkUp=null}
  sayIt(caddyLines(sel).join(" "))}
// Every GPS reading while a hole waits to be described. It talks within 200 ft of the tee. A tee spot can be off
// (marked from the wrong place), so it also talks once you have walked 150 ft or more and then stood still for 20 seconds.
function walkUpCheck(){
  if(walkUp!==sel||!me||spoke===sel||!popt().voice)return;const T=hp(sel).tee;
  if(T&&feet(me,T)<=200){speakHole();return}
  const now=Date.now();if(!walkStill||feet(me,walkStill.pt)>40){walkStill={pt:me,t:now};return}
  if(walkFrom&&feet(me,walkFrom)>=150&&now-walkStill.t>=20000)speakHole(false,true)}
// The line under the hole that says the Caddy is waiting for you to walk up, so you can see it is on
function talkLine(){const b=$("ptalk");if(!b)return;const T=hp(sel).tee,w=popt().voice&&walkUp===sel&&spoke!==sel&&me&&T;
  b.hidden=!w;if(w)b.innerHTML=`🔊 Caddy talk is on. It describes hole ${sel+1} when you reach the tee <small>${feet(me,T)}′ to go</small>`}
// Turning Caddy talk on is a tap, so the phone lets it speak straight away: say so, which also proves the sound works
function talkOn(){spoke=null;walkUp=null;const T=hp(sel).tee;
  if(me&&T&&feet(me,T)>250){walkUp=sel;walkFrom=me;walkStill=null;sayIt(`Caddy talk is on. I will describe hole ${sel+1} when you get to the tee.`)}
  else{spoke=sel;sayIt(["Caddy talk is on.",...caddyLines(sel)].join(" "))}}
// Which way, and how far, from a to b
const COMPASS=["north","northeast","east","southeast","south","southwest","west","northwest"],ARROWS=["↑","↗","→","↘","↓","↙","←","↖"];
function headTo(a,b){const v=toXY(b,a),deg=(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360,k=Math.round(deg/45)%8;return{ft:feet(a,b),word:COMPASS[k],arrow:ARROWS[k]}}
// The next tee in today's order, seen from where you are (or from this hole's basket when GPS is not live)
function nextTee(){
  const O=playOrder(),k=O.indexOf(sel);if(k<0||k>=O.length-1)return null;const n=O[k+1],T=hp(n).tee;if(!T)return null;
  const live=me&&lastFix&&Date.now()-lastFix.t<30000,from=live?me:hp(sel).basket;if(!from)return null;
  const h=headTo(from,T);return h.ft<20||h.ft>6000?null:{...h,n}}
// Everyone has a score on this hole: point the way to the next tee, out loud when Caddy talk is on
function holeFinished(){
  if(!$("play").open)return;const N=nextTee();if(!N)return;
  playSay(`${N.arrow} Head ${N.word} about ${N.ft}′ to the hole ${N.n+1} tee.`);
  if(popt().voice&&"speechSynthesis" in window)sayIt(`Head ${N.word} about ${N.ft} feet to the hole ${N.n+1} tee.`)}
const holeDone=i=>draft.players.every(p=>p.scores[i]>0);
const missing=()=>{const out=[];for(const i of playOrder())draft.players.forEach((p,j)=>{if(!p.scores[i])out.push([j,i])});return out};
function playDist(){ // the only part that changes on every GPS reading, so the buttons are never rebuilt under your thumb
  if(!$("play").open)return;
  const X=hp(sel),pl=draft.players[thrower()],lie=lieOf(sel,pl.name),B=X.basket;let d=null,spot=null;
  if(me&&B&&feet(me,B)<3000){d=feet(me,B);spot=me;$("pdistl").textContent="you to the basket"}
  else if(lie&&B){d=feet(lie,B);spot=lie;$("pdistl").textContent=myThrows(sel,pl.name).length?`${pl.name}'s disc to basket`:"tee to basket"}
  else{d=X.ft||null;$("pdistl").textContent=B?"finding your location…":X.ft?"posted distance":"mark the basket to see distance"}
  $("pdist").textContent=d!=null?d+"′":"–";
  // climb or drop from here to the basket, and what the throw plays like
  const dz=d!=null?elevAhead(sel,spot):null,like=playsLike(d,dz);
  $("pelev").innerHTML=dz==null?"":Math.abs(dz)<3?"▬ about level":dz>0?`<span class="up">▲ ${Math.round(dz)}′ uphill</span>`:`<span class="down">▼ ${Math.round(-dz)}′ downhill</span>`;
  $("pplays").textContent=like!=null&&Math.abs(like-d)>=5?`plays like ${like}′`:"";
  // GPS light: how good the phone's last fix was. Green: within 20 ft. Amber: within 50. Red: rougher, or no fix in the last 15 seconds.
  const G=$("pgps"),fresh=lastFix&&Date.now()-lastFix.t<15000;G.hidden=watchId===null;
  G.className="gpsdot "+(!fresh?"r":lastFix.acc<=20?"g":lastFix.acc<=50?"a":"r");G.textContent=fresh?`GPS ±${lastFix.acc}′`:"GPS…";
  walkUpCheck();talkLine();
}
function renderNext(){ // the Next button, including the countdown
  const O=playOrder(),k=O.indexOf(sel),PARS=curPars(),last=k===O.length-1,ready=holeDone(sel),nx=$("pnext");
  nx.className="pnext"+(last?" fin":ready?" ready":"");
  nx.innerHTML=last?`🏁 Finish round<small>${missing().length?missing().length+" scores still to fill in":"everything is scored"}</small>`
    :autoN?`Next hole in ${autoN}…<small>tap anywhere to stay on hole ${sel+1}</small>`:`Next hole ▶<small>Hole ${O[k+1]+1} · par ${PARS[O[k+1]]}${(N=>N?` · ${N.arrow} ${N.ft}′ ${N.word}`:"")(ready?nextTee():null)}</small>`;
  $("pprev").disabled=k<=0;
  // standing on the course's last hole: one tap adds the next one (the 18-hole card that turned out to be 22)
  {const b=$("paddhole"),N=COURSES[draft.course].par.length;b.hidden=!(sel===N-1&&N<36);if(!b.hidden)b.textContent=`➕ More holes out here? Add hole ${N+1}`}
}
function renderPlay(){
  if(!$("play").open)return;
  const c=COURSES[draft.course],X=hp(sel),PARS=curPars(),O=playOrder(),ON=new Set(O),k=O.indexOf(sel),n=draft.players.length;
  $("phole").textContent=sel+1;$("pof").textContent=k===sel&&O.length===c.par.length?`of ${O.length}`:`${ordN(k+1)} of ${O.length} today`;
  $("ppar").textContent=X.par;$("pparb").setAttribute("aria-label",`Par ${X.par}. Tap to change the par for hole ${sel+1}`);
  $("pmeta").innerHTML=(X.ft?`${X.ft}′${X.pos?"":" posted"}`:"")+(X.ft?"<br>":"")+(X.pos?`<button type="button" class="pinb" data-posed aria-label="Basket position ${esc(X.pos.id)}. Tap to pick today's basket, or fix or add one">🧺 ${esc(X.pos.id)} ▾</button>`
    :`<button type="button" class="pinb add" data-posed aria-label="Add basket positions (B, C…) from the tee sign for hole ${sel+1}">🧺 + B</button>`);
  const GL=ghostLine(sel);$("pghost").innerHTML=GL;$("pghost").hidden=!GL;
  // the Caddy card: marks on this hole (nearest the tee first) and your note. Tap 🔊 to hear the whole hole.
  {const note=(c.notes||{})[sel+1],ML=sortedMarks(c,sel,X),WL=wxLine(X.tee&&X.basket?bearing(X.tee,X.basket):null);$("pnote").hidden=!note&&!ML.length&&!WL;
   $("pnote").innerHTML=(WL?`<div class="pwx">${WL}</div>`:"")+ML.map(({w})=>`<div>${w.ic} <b>${esc(w.l)}</b>${w.txt?" · "+esc(w.txt):""}${w.where?` <small>${esc(w.where)}</small>`:""}</div>`).join("")+(note?`<div>📝 ${esc(note)}</div>`:"")+
     ("speechSynthesis" in window?`<button type="button" class="phear" data-hear aria-label="Hear the Caddy describe hole ${sel+1}">🔊 Hear it</button>`:"")}
  const O2=popt();$("play").classList.toggle("left",!!O2.left);$("play").classList.toggle("lg",!!O2.lg);
  // the hole map (the same drawing as on the card, moved here while the play screen is open)
  const showMap=O2.map&&!!(X.tee||X.basket);$("pstage").classList.toggle("map",showMap);if(!showMap)$("pstage").classList.remove("big");
  if(showMap){wholeCourse=false;renderMap()}
  playDist();
  // --- players: running total, and this hole's score with − and + ---
  const j=thrower(),pl=draft.players[j],AT=throwsPlus().concat(draft.throws.map(t=>({...t,course:draft.course}))),TO=holeDone(sel)?null:teeOrder();
  // what this player has done here before
  const HH=holeHistory(pl.name,sel,AT);
  $("pintro").hidden=!HH.n&&!HH.drives;
  if(HH.n||HH.drives)$("pintro").innerHTML=`📊 <b>${esc(pl.name)} on this hole:</b> `+[HH.n?`average ${HH.avg.toFixed(1)}`:"",HH.n?`best ${HH.best}`:"",HH.n?`${HH.n} round${HH.n>1?"s":""}`:"",HH.drives?`drives average ${HH.drive}′${HH.disc?" with "+esc(HH.disc):""}`:""].filter(Boolean).join(" · ");
  $("pplayers").className="pplayers"+(n>2?" many":"");const TK=tracked();
  $("pplayers").innerHTML=draft.players.map((p,q)=>{
    const done=p.scores.map((s,i)=>[s,PARS[i]]).filter((x,i)=>x[0]&&ON.has(i)),rel=sum(done.map(x=>x[0]))-sum(done.map(x=>x[1])),s=p.scores[sel],d=s-X.par,nt=myThrows(sel,p.name).length;
    const cl=!s?"z":s===1||d<=-2?"e":d===-1?"b":d===1?"o":d>=2?"d":"";
    return `<div class="pp${q===j&&n>1?" thr":""}" style="--pc:${PCOL[q]}"><button type="button" class="pwho" data-thr="${q}" ${n>1?`aria-pressed="${q===j}"`:""}><b>${esc(p.name)}</b><small><span class="num ${cls(rel)}">${done.length?fmt(rel):"E"}</span>${done.length?` thru ${done.length}`:" · not started"}${q===j&&n>1?` · <i>${TK>=0?"🔒 tracked":"throwing"}</i>`:""}${TO?`<span class="tee">tees ${ordN(TO.indexOf(q)+1)}</span>`:""}</small></button>
      <span class="step"><button type="button" data-pb="-1" data-p="${q}" aria-label="${esc(p.name)} minus one">−</button>${s?`<span class="s num ${cl}">${s}</span>`:`<span class="s live">${nt?nt+" thrown":"–"}</span>`}<button type="button" class="plus" data-pb="1" data-p="${q}" aria-label="${esc(p.name)} plus one">+</button></span></div>`}).join("")+
    (draft.ghost?(()=>{const G=ghostVs(pl);return `<div class="pp" style="--pc:#8a96a3"><span class="pwho"><b>👻 ${esc(draft.ghost.n)}</b><small><span class="num ${cls(G.grel)}">${G.n?fmt(G.grel):"E"}</span> ghost</small></span><span class="step"><span class="s num">${ghostOn(sel)?draft.ghost.sc[sel]:"–"}</span></span></div>`})():"");
  // --- throw box ---
  const L=myThrows(sel,pl.name),lie=lieOf(sel,pl.name),dd=lie&&X.basket?feet(lie,X.basket):null,holed=L.some(t=>t.made),cc=circleOf(dd),pen=penOf(pl.name,sel),B=bagOrder(pl.name),noTee=!X.tee&&!L.length&&!(draft.skipTee||{})[sel];
  let h=trackRow()+`<div class="phead"><span><b style="color:${PCOL[j]}">${esc(pl.name)}</b><span>${holed?"finished":noTee?"on the tee":"throw "+(L.length+1)}</span></span>`;
  h+=`<div class="bag"><span>Disc:</span><button type="button" data-disc="" aria-pressed="${!curDisc()}">Any</button>${B.map(x=>`<button type="button" data-disc="${esc(x)}" aria-pressed="${curDisc()===x}"><span class="dmini">${discSVG(discBy(x)||{name:x,id:x},{small:true})}</span>${esc(x)}</button>`).join("")}<button type="button" data-mydiscs>${B.length?"🎒 My discs":"+ Add your discs"}</button></div></div>`;
  const SG=holed||noTee?null:suggestDisc(pl.name,playsLike(dd,elevAhead(sel,lie))??dd,AT);
  if(SG&&SG.name!==curDisc())h+=`<button type="button" class="sug" data-disc="${esc(SG.name)}">💡 Try the <b>${esc(SG.name)}</b>: you average ${Math.round(SG.avg)}′ with it${aimTip(SG)}</button>`;
  if(holed)h+=`<div class="go"><span class="holed">✅ In the basket: <b class="num">${pl.scores[sel]}</b> (${relWord(pl.scores[sel]-X.par)})</span><button type="button" class="undo" data-undo style="flex:0 0 auto">Undo</button></div>`;
  else{
    h+=`<div class="go">`+(noTee?`<button type="button" class="mark tee" id="pmark" data-tee>⛳ Mark the tee here<small>Stand on the tee pad and tap. Then throw.</small></button>`
      :`<button type="button" class="mark" id="pmark">🥏 Mark throw${L.length?` ${L.length+1}`:""}<small>Tap when you are standing at your disc</small></button>`)+
      (noTee?"":finishButtons(L,cc,dd,X))+(L.length?`<button type="button" class="undo" data-undo>↩ Undo</button>`:"")+
      (noTee?"":`<button type="button" class="undo" data-pen="1">+1 penalty${pen?` (${pen})`:""}</button>`)+(pen?`<button type="button" class="undo" data-pen="-1">−1 penalty</button>`:"")+`</div>`;
    if(noTee)h+=`<button type="button" class="skip" data-skiptee>Already down the fairway? Skip the tee for this hole</button>`;
  }
  h+=throwList(L)+tagRows(L);
  if(!L.length&&!noTee&&!holed)h+=`<div class="hint">The score fills itself in when the disc goes in. Not tracking throws? Just tap <b>+</b> next to a name.</div>`;
  $("pthrow").innerHTML=h;
  if($("pmark"))$("pmark").onclick=ev=>markThrow(ev,{noTee:!!(draft.skipTee||{})[sel]});
  // --- tee and basket spots ---
  $("pspots").innerHTML=`<button type="button" data-spot="tee" class="${X.tee?"set":""}">${X.tee?`<span>⛳ Tee <b>✓</b></span><small>Marked. Tap twice to move</small>`:`<span>⛳ Mark tee here</span><small>Stand on the tee pad</small>`}</button>`+
    `<button type="button" data-spot="basket" class="${X.basket?"set":""}">${X.basket?`<span>🧺 Basket${X.pos?" "+esc(X.pos.id):""} <b>✓</b></span><small>Marked. Tap twice to move</small>`:`<span>🧺 Mark basket here</span><small>Stand at the basket${X.pos?" (position "+esc(X.pos.id)+")":""}</small>`}</button>`+
    `<button type="button" class="mkb" id="pmarks"><span>📌 Mark a sign or feature</span><small>${(n=>n?plural(n,"spot")+" saved on this hole":"Mando, sign, OB, water… saved with its distance")(holeMarks(c,sel).length)}</small></button>`;
  // --- hole dots and Next ---
  $("pstrip").innerHTML=O.map(i=>{const got=draft.players.filter(p=>p.scores[i]>0).length,rd=pl.scores[i]?pl.scores[i]-PARS[i]:null; // a full hole takes the colour of the thrower's score
    return `<button type="button" data-go="${i}" class="${i===sel?"cur":got===n?(rd<0?"u":rd===1?"o":rd>=2?"d":"full"):got?"part":""}" aria-label="Hole ${i+1}${got===n?", scored":got?", part scored":""}"${i===sel?' aria-current="true"':""}>${i+1}</button>`}).join("");
  const cur=$("pstrip").querySelector(".cur");if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:"nearest",inline:"center"});
  renderNext();
  if(finOpen)renderFinish();
  speakHole();
}
function playNext(d=1){
  const O=playOrder(),k=O.indexOf(sel);aceArm=0;if(autoT){clearInterval(autoT);autoT=0;autoN=0}
  if(d===1&&k===O.length-1){finOpen=true;$("pfin").hidden=false;renderFinish();return} // after the last hole: the round summary
  if(k+d<0)return;
  const left=sel,who=draft.players.filter(p=>!p.scores[left]).map(p=>p.name);
  sel=O[Math.max(0,k)+d];wholeCourse=false;
  // arriving on a fresh hole: whoever has the tee (best score on the last hole) is up first
  if(!draft.throws.some(t=>t.h===sel)&&!draft.players.some(p=>p.scores[sel])){const T=teeOrder();if(T)draft.thrower=T[0]}
  renderCard();$("play").querySelector(".pbody").scrollTop=0;
  if(d===1&&who.length)playSay(`No score yet for ${who.join(" and ")} on hole ${left+1}. Tap ${left+1} below to go back.`,true);else playSay("");
}
function playSay(t,warn){const m=$("pmsg");m.textContent=t;m.classList.toggle("warn",!!warn)}
function renderFinish(){
  const PARS=curPars(),O=playOrder(),M=missing();
  $("pfin").innerHTML=`<div class="sheet" role="dialog" aria-label="Round summary"><h2>${M.length?"Almost done":"🏁 Round complete"}</h2>`+
    draft.players.map((p,j)=>{const done=O.filter(i=>p.scores[i]>0),tot=sum(done.map(i=>p.scores[i])),rel=tot-sum(done.map(i=>PARS[i]));
      return `<div class="ft" style="--pc:${PCOL[j]}"><b>${esc(p.name)}</b><span class="num ${cls(rel)}">${done.length?fmt(rel):"–"}</span><small>${tot} strokes · ${done.length} of ${O.length} holes</small></div>`}).join("")+
    (M.length?(()=>{const by=new Map();for(const [j,i] of M)by.set(i,[...(by.get(i)||[]),draft.players[j].name]);
      return `<div><b>Still need a score.</b> Tap a hole to go fill it in:</div><div class="miss">${[...by].map(([i,who])=>`<button type="button" data-go="${i}"><b>Hole ${i+1}</b> · ${who.length===draft.players.length&&who.length>1?"everyone":esc(who.join(", "))}</button>`).join("")}</div>`})():"")+
    (con("feel")?`<div class="feel" role="group" aria-label="How did you feel today?"><span>How did you feel today?</span><div>${FEEL.map((l,k)=>`<button type="button" data-feel="${k+1}" aria-pressed="${draft.feel===k+1}" aria-label="${l.slice(l.indexOf(" ")+1)}"><b>${l.split(" ")[0]}</b><small>${l.slice(l.indexOf(" ")+1)}</small></button>`).join("")}</div></div>`:"")+
    `<div class="act"><button type="button" class="save" id="pfsave" ${M.length?"disabled":""}>💾 Save round and see the recap</button><button type="button" id="pfback">Keep playing</button>${COURSES[draft.course].par.length<36?`<button type="button" class="more" id="pfadd">➕ This course has more holes: add hole ${COURSES[draft.course].par.length+1}</button>`:""}</div></div>`;
}
function closeFinish(){finOpen=false;$("pfin").hidden=true}
async function openPlay(){
  if($("play").open)return;
  closeFinish();$("pmores").hidden=true;spoke=null;
  $("pmapbox").prepend($("map"));vb=null; // borrow the card's map while the play screen is open
  $("play").showModal();ls.set("cg-play",draft.gid||"1");renderCard();
  if(watchId===null&&navigator.geolocation&&isSecureContext)$("mgps").click(); // live distance on
  try{if("wakeLock" in navigator)wakeLock=await navigator.wakeLock.request("screen")}catch{} // keep the screen on while you play
  playSay(isSecureContext?"":"GPS needs the installed app or an https:// address. You can still keep score with − and +.",!isSecureContext);
  listenSync();
}
$("playb").onclick=openPlay;
$("pexit").onclick=()=>$("play").close();
$("play").addEventListener("close",()=>{setTimeout(listenSync,0);ls.set("cg-play","");stopAuto();$("minfo").before($("map"));vb=null;try{speechSynthesis.cancel()}catch{}if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}renderCard()});
// Esc or the phone's back button: close the summary first, then the play screen
$("play").addEventListener("cancel",e=>{if(!$("pmores").hidden){e.preventDefault();$("pmores").hidden=true}else if(finOpen){e.preventDefault();closeFinish()}});
$("pprev").onclick=()=>playNext(-1);$("pnext").onclick=()=>playNext(1);
$("pmapx").onclick=()=>{$("pstage").classList.toggle("big");vb=null;renderMap()};
// any touch on the play screen stops the countdown to the next hole
$("play").addEventListener("pointerdown",()=>{if(autoT)stopAuto()},true);
function renderMore(){
  const o=popt(),row=(k,t,sub)=>`<button type="button" data-opt="${k}" aria-pressed="${!!o[k]}"><span>${t}<small>${sub}</small></span><i>${o[k]?"On":"Off"}</i></button>`;
  $("pmores").innerHTML=`<div class="sheet" role="dialog" aria-label="More"><h2>More</h2><div class="popt">
    <button type="button" id="pmsync"><span>👥 Group sync<small>Swap scores with friends' phones, or invite someone</small></span><i>Open</i></button>
    <button type="button" id="pmguide"><span>🗺 Course guide<small>This hole's page in the yardage book, and the whole course from above</small></span><i>Open</i></button>
    <button type="button" id="pmcust"><span>🎛 Customize your Caddy<small>Voice commands, live weather, landing and shot tags, and which stats to show</small></span><i>Open</i></button>
    ${row("map","🗺 Hole map","Show the map with your position and throws")}
    ${row("auto","⏭ Auto next hole","Move on 5 seconds after everyone has a score")}
    ${row("voice","🔊 Caddy talk","Describes the hole as you walk up (par, distance, signs, your notes) and says which way to the next tee")}
    <button type="button" data-snd aria-pressed="${ls.get("cg-sound",true)!==false}"><span>⛓ Chain sounds<small>A rattle for par or better, the full crash for an ace</small></span><i>${ls.get("cg-sound",true)!==false?"On":"Off"}</i></button>
    ${row("left","🫲 Left-handed","Score buttons and Next on the left")}
    ${row("lg","🔎 Larger text","Easier to read in bright sun")}
  </div><div class="act"><button type="button" id="pmclose">Done</button></div></div>`;
}
$("pmore").onclick=()=>{$("pmores").hidden=false;renderMore()};
$("play").addEventListener("input",e=>{if(e.target.id==="mktxt")mkTxt=e.target.value;else if(e.target.id==="mkme")mkMe=e.target.checked});
// One listener for every tap on the play screen (event delegation): the buttons are redrawn often, the listener stays.
$("play").addEventListener("click",e=>{
  const t=e.target;
  const sb=t.closest("[data-pb]");if(sb){bump(+sb.dataset.p,sel,+sb.dataset.pb);return}
  const go=t.closest("[data-go]");if(go){sel=+go.dataset.go;wholeCourse=false;aceArm=0;closeFinish();playSay("");renderCard();return}
  const pn=t.closest("[data-pin]");if(pn){const x=hp(sel),L=x.list,k=L.findIndex(q=>q.id===x.pos.id);setPos(sel+1,L[(k+1)%L.length].id);renderCard();return}
  const sp=t.closest("[data-spot]");if(sp){markSpot(sp.dataset.spot,sp);return}
  if(t.closest("[data-skiptee]")){draft.skipTee={...(draft.skipTee||{}),[sel]:1};saveDraft();renderPlay();return}
  const op=t.closest("[data-opt]");if(op){const k=op.dataset.opt;setPopt(k,!popt()[k]);if(k==="voice"&&popt().voice)talkOn();renderMore();renderPlay();return}
  if(t.closest("[data-snd]")){const on=ls.get("cg-sound",true)===false;ls.set("cg-sound",on);renderMore();if(on)chains(9,.4,.3);return}
  if(t.closest("#pmsync")){$("pmores").hidden=true;$("syncb").click();return}
  if(t.closest("#pmguide")){$("pmores").hidden=true;openGuide(sel,true);return}
  if(t.closest("#pmarks")){openMarks();return}
  const mk=t.closest("[data-mk]");if(mk){mkKind=mk.dataset.mk;renderMarks();return}
  if(t.closest("[data-mksave]")){saveMark();return}
  const md=t.closest("[data-mkdel]");if(md){deleteMark(md.dataset.mkdel);return}
  if(t.closest("[data-hear]")){speakHole(true);return}
  if(t.closest("[data-posed]")){openPosEd();return}
  if(t.closest("#pmclose")||t===$("pmores")){$("pmores").hidden=true;return}
  if(t.closest("#pfback")){closeFinish();return}
  const fe=t.closest("[data-feel]");if(fe){const v=+fe.dataset.feel;draft.feel=draft.feel===v?0:v;saveDraft();renderFinish();return}
  if(t.closest("#pear")){$("pmores").hidden=false;$("pmores").innerHTML=`<div class="sheet" role="dialog" aria-label="Voice commands"><h2>🎙 What can I say?</h2><p class="note">${SR?`Say <b>"Caddy"</b> first, then what you want, in your own words. The Caddy answers out loud so you know it heard you.`:"This browser has no speech recognition. Voice commands work in Chrome on Android, and in Safari on recent iPhones."}</p><ul class="vhelp">${VOICE_HELP.map(([a,b])=>`<li><b>${a}</b><small>${b}</small></li>`).join("")}</ul><div class="act"><button type="button" id="pmclose">Done</button></div></div>`;return}
  if(t.closest("#pmcust")){$("pmores").hidden=true;openCust();return}
  if(t.closest("#pfadd")){openAddHoles();return}
  if(t.closest("#pfsave")){$("save").click();return}
  if(t===$("pfin")){closeFinish();return}
  if(t.closest("#pthrow")||t.closest("#pplayers"))throwTap(e);
});
// Anything the app says on the card (#msg) is repeated on the play screen, where the card is hidden
new MutationObserver(()=>{if($("play").open)playSay($("msg").textContent,/^⚠|Couldn't|blocked|needs|Score every/.test($("msg").textContent))}).observe($("msg"),{childList:true,characterData:true,subtree:true});
document.addEventListener("visibilitychange",async()=>{if(document.visibilityState==="visible"&&$("play").open&&"wakeLock" in navigator&&!wakeLock)try{wakeLock=await navigator.wakeLock.request("screen")}catch{}});

// ---------- Side games: worked out from the scores already on the card ----------
// P = [{name, scores}], pars = par of each hole, order = the holes in play order, game = "skins" | "match" | "best"
function gameState(P,pars,order,game){
  const n=P.length;if(!game||game==="stroke"||n<2)return null;
  const done=order.filter(i=>P.every(p=>p.scores[i]>0)),left=order.length-done.length;
  if(game==="skins"){ // lowest score alone wins the skin; a tie carries it to the next hole
    const won=P.map(()=>0);let pot=1;
    for(const i of done){const v=P.map(p=>p.scores[i]),m=Math.min(...v);if(v.filter(x=>x===m).length===1){won[v.indexOf(m)]+=pot;pot=1}else pot++}
    return{title:"Skins",line:P.map((p,j)=>`${esc(p.name)} <b>${won[j]}</b>`).join(" · "),sub:pot>1?(left?`${pot-1} carried over: the next hole is worth ${pot}`:`${pot-1} skin${pot>2?"s":""} left unclaimed (the last hole${pot>2?"s were":" was"} tied)`):left?"Lowest score alone wins the hole":"",won}}
  let sides;
  if(game==="best"){if(n<4)return{title:"Doubles",line:"Doubles needs 4 players.",sub:"Players 1 and 2 are one team, players 3 and 4 the other."};sides=[[0,1],[2,3]]}
  else sides=P.map((_,j)=>[j]);
  const nm=s=>s.map(j=>esc(P[j].name)).join(" &amp; "),sc=(s,i)=>Math.min(...s.map(j=>P[j].scores[i]));
  const wins=sides.map(()=>0);for(const i of done){const v=sides.map(s=>sc(s,i)),m=Math.min(...v);if(v.filter(x=>x===m).length===1)wins[v.indexOf(m)]++}
  const title=game==="best"?"Doubles: best score":"Match play";
  let line,sub="";
  if(sides.length===2){const d=wins[0]-wins[1],up=Math.abs(d),L=sides[d>0?0:1];
    line=!done.length?"All square":!up?(left?`All square thru ${done.length}`:"Match halved: all square"):!left?`<b>${nm(L)}</b> wins, ${up} up`:up>left?`<b>${nm(L)}</b> wins ${up} &amp; ${left}`:`<b>${nm(L)}</b> ${up} up thru ${done.length}`;
    sub=`Holes won: ${nm(sides[0])} ${wins[0]} · ${nm(sides[1])} ${wins[1]}`;
    if(game==="best"&&done.length){const tot=sides.map(s=>sum(done.map(i=>sc(s,i)))),par=sum(done.map(i=>pars[i]));sub+=` · team scores ${tot.map((t,k)=>`${nm(sides[k])} ${fmt(t-par)}`).join(", ")}`}
  }else{line=sides.map((s,k)=>`${nm(s)} <b>${wins[k]}</b>`).join(" · ");sub="Holes won outright (ties count for no one)"}
  return{title,line,sub,wins};
}
const gameHTML=G=>G?`<b>🎲 ${G.title}:</b> ${G.line}${G.sub?`<small>${G.sub}</small>`:""}`:"";
function renderGame(){
  const G=gameState(draft.players,curPars(),playOrder(),draft.game),h=gameHTML(G);
  for(const id of ["gameline","pgame"]){$(id).hidden=!G;$(id).innerHTML=h}
  $("game").value=draft.game||"stroke";
}
$("game").onchange=e=>{draft.game=e.target.value==="stroke"?undefined:e.target.value;saveDraft();renderCard();
  if(draft.game==="best"&&draft.players.length<4)$("msg").textContent="Doubles needs 4 players: players 1 and 2 are one team, players 3 and 4 the other."};

// ---------- Round facts: how long it took and how far you walked ----------
const busyRound=()=>draft.players.some(p=>p.scores.some(Boolean))||draft.throws.length>0;
let walkAt=null,walkSaved=0;
function trackWalk(p){ // adds up the ground covered between GPS readings while live distance is on
  if(!busyRound()||p.coords.accuracy*3.28084>65){return}
  const pt=[p.coords.latitude,p.coords.longitude];if(!walkAt){walkAt=pt;return}
  const d=feet(walkAt,pt);if(d<20)return; // standing still: GPS jitter is not walking
  if(d<1500)draft.walk=(draft.walk||0)+d;walkAt=pt;
  if(Date.now()-walkSaved>30000){walkSaved=Date.now();ls.set("cr-draft2",draft)}
}
function roundFacts(r){
  const out=[],mins=r.t0&&r.t1?(r.t1-r.t0)/60000:0,holes=parsOf(r).filter(v=>v>0).length;
  if(mins>=5&&mins<720){out.push(["⏱",mins>=60?`${Math.floor(mins/60)} h ${Math.round(mins%60)} min`:`${Math.round(mins)} min`,"first score to last"]);
    if(holes>1)out.push(["🚶",`${(mins/holes).toFixed(1)} min`,"a hole, on average"])}
  if(r.walk>300)out.push(["👟",r.walk>=2640?(r.walk/5280).toFixed(2)+" mi":Math.round(r.walk).toLocaleString()+"′","walked with the play screen on"]);
  return out;
}

// ---------- Getting to the green: stats that need no extra taps ----------
// T = this player's saved throws (rows from allThrows). A hole counts when at least one of its throws was measured against a basket spot.
function regStats(T){
  const by={};for(const t of T)(by[t.round+"|"+t.h]=by[t.round+"|"+t.h]||[]).push(t);
  const R={holes:0,c1r:0,c2r:0,parked:0,drives:0,online:0,lined:0,scrN:0,scr:0};
  for(const L of Object.values(by)){L.sort((a,b)=>a.n-b.n);const par=L[0].par,sc=L[0].score;
    const fl=L.filter(t=>t.kind!=="putt"&&t.left!=null);if(!fl.length||!par)continue;R.holes++;
    const in1=fl.find(t=>t.left<=C1),in2=fl.find(t=>t.left<=C2),hit1=!!in1&&in1.n<=par-2,hit2=!!in2&&in2.n<=par-2;
    if(hit1)R.c1r++;if(hit2)R.c2r++;
    const dr=L.find(t=>t.kind==="drive"&&t.n===1);
    if(dr&&dr.left!=null){R.drives++;if(dr.left<=11)R.parked++}
    if(dr&&dr.side!=null){R.lined++;if(Math.abs(dr.side)<=30)R.online++}
    if(!hit1&&sc>0){R.scrN++;if(sc<=par)R.scr++}
  }
  return R;
}

// ---------- Putting practice ----------
// One record per practice putt: {p: player, d: feet, m: 1 made / 0 missed, t: time}. Kept on this phone in "cg-practice".
const PRACD=[10,15,20,25,30,33,40,50,60,66];
const practice=()=>ls.get("cg-practice",[]);
let pracWho="",pracDist=20,pracSession=[];
function renderPractice(){
  const names=[...new Set([...draft.players.map(p=>p.name),...practice().map(x=>x.p)])];if(!names.includes(pracWho))pracWho=names[0];
  $("pracwho").innerHTML=names.length>1?names.map((n,k)=>`<button type="button" data-pw="${esc(n)}" aria-pressed="${n===pracWho}" style="--pc:${PCOL[k%4]}">${esc(n)}</button>`).join(""):"";
  $("pracdist").innerHTML=PRACD.map(d=>`<button type="button" data-pd="${d}" aria-pressed="${d===pracDist}">${d}′<small>${d<=C1?"C1":"C2"}</small></button>`).join("");
  const S=pracSession.filter(x=>x.p===pracWho&&x.d===pracDist),m=S.filter(x=>x.m).length;let streak=0;for(let k=S.length-1;k>=0&&S[k].m;k--)streak++;
  $("pracnow").innerHTML=S.length?`This session from ${pracDist}′: <b>${m} of ${S.length}</b> (${Math.round(100*m/S.length)}%)${streak>1?` · ${streak} in a row 🔥`:""}`:`<span style="color:var(--mute)">Step back ${pracDist} feet from the basket and start putting.</span>`;
  const A=practice().filter(x=>x.p===pracWho),pct=(a,b)=>b?Math.round(100*a/b)+"%":"–",grp=f=>{const L=A.filter(f);return[L.filter(x=>x.m).length,L.length]};
  const c1=grp(x=>x.d<=C1),c2=grp(x=>x.d>C1);
  $("pracstats").innerHTML=A.length?`<h3 style="margin:12px 0 4px">${esc(pracWho)}: all practice putts</h3><div class="stats" style="grid-template-columns:1fr 1fr;margin:6px 0 8px"><div class="stat"><b class="num">${pct(...c1)}</b><span>C1, inside 33′ (${c1[0]}/${c1[1]})</span></div><div class="stat"><b class="num">${pct(...c2)}</b><span>C2, 33′ to 66′ (${c2[0]}/${c2[1]})</span></div></div>`+
    PRACD.map(d=>{const [a,b]=grp(x=>x.d===d);return b?`<div class="pracrow"><span class="num">${d}′</span><span class="track"><i style="width:${100*a/b}%"></i></span><span class="num" style="text-align:right">${pct(a,b)} <small style="font-weight:400;color:var(--mute)">${a}/${b}</small></span></div>`:""}).join("")
    :`<p class="note">Your make rate at each distance shows up here after your first putts.</p>`;
}
function pracAdd(m){const x={p:pracWho,d:pracDist,m,t:Date.now()};ls.set("cg-practice",[...practice(),x]);pracSession.push(x);renderPractice();if(navigator.vibrate)navigator.vibrate(m?30:[20,40,20])}
function openPractice(){pracSession=[];if(!pracWho)pracWho=draft.players[thrower()].name;renderPractice();$("pracd").showModal()}
$("pracb").onclick=openPractice;
$("pracmade").onclick=()=>pracAdd(1);$("pracmiss").onclick=()=>pracAdd(0);
$("pracundo").onclick=()=>{const last=pracSession.pop();if(!last)return;ls.set("cg-practice",practice().filter(x=>!(x.t===last.t&&x.p===last.p)));renderPractice()};
$("pracd").addEventListener("click",e=>{const w=e.target.closest("[data-pw]"),d=e.target.closest("[data-pd]");if(w){pracWho=w.dataset.pw;renderPractice()}else if(d){pracDist=+d.dataset.pd;renderPractice()}});
$("pracd").addEventListener("close",()=>{renderHist();safetyCopy()});
// ---------- Field practice ----------
// Stand at one spot (the tee), throw every disc, then walk out and tap each disc where it landed.
// One record per tee, kept on this phone in "cg-field":
// {id, t: time, p: player, tee:[lat,lon,alt?], acc: GPS accuracy of the tee in feet, aim:[lat,lon] or null,
//  throws:[{id, disc, to:[lat,lon,alt?], ft, acc, t, set, style:"bh"|"fh"}]}
const fieldAll=()=>ls.get("cg-field",[]);
const fieldCount=()=>sum(fieldAll().map(S=>(S.throws||[]).length));
const FD_STYLE={bh:"Backhand",fh:"Forehand"};
const fdStyle=()=>ls.get("cg-fieldstyle","bh")==="fh"?"fh":"bh";
const fdShape=()=>{const v=ls.get("cg-fieldshape","");return SHAPES[v]?v:""};
let fdId=null,fdWho="",fdSet=1,fdWatch=null,fdTick=0,fdBusy="",fdMsg="",fdShelf=false,fdGeoErr="",fdNew="",fdPB="",fdDrawn=null;
const fieldCur=()=>fieldAll().find(S=>S.id===fdId)||null;
// A backup file's field sessions, tidied: only complete records, with the fields this app writes
const fieldClean=F=>(Array.isArray(F)?F:[]).filter(S=>S&&S.id&&S.p&&Array.isArray(S.tee)&&S.tee.length>=2&&Array.isArray(S.throws)).map(S=>({id:String(S.id),t:+S.t||0,p:String(S.p).slice(0,40),tee:S.tee.slice(0,3).map(Number),acc:+S.acc||0,aim:Array.isArray(S.aim)?S.aim.slice(0,2).map(Number):null,...(+S.done?{done:+S.done}:{}),
  throws:S.throws.filter(t=>t&&t.id&&Array.isArray(t.to)&&t.to.length>=2&&Number.isFinite(+t.ft)).map(t=>({id:String(t.id),disc:String(t.disc||"").slice(0,24),to:t.to.slice(0,3).map(Number),ft:+t.ft,acc:+t.acc||0,t:+t.t||0,set:+t.set||1,style:t.style==="fh"?"fh":"bh",...(SHAPES[t.shape]?{shape:t.shape}:{}),
    ...(t.wind&&Number.isFinite(+t.wind.s)?{wind:{s:+t.wind.s,d:+t.wind.d||0,r:String(t.wind.r||"calm").slice(0,5),...(Number.isFinite(+t.wind.f)?{f:+t.wind.f}:{})}}:{})}))}));
function fieldSave(S){const L=fieldAll(),k=L.findIndex(x=>x.id===S.id);if(k<0)L.push(S);else L[k]=S;ls.set("cg-field",L)}
const fieldLast=S=>Math.max(S.t,...(S.throws||[]).map(t=>t.t||0)); // when this session was last touched
// The line that left and right are measured from: tee to the spot you aimed at,
// or (when no aim is marked) tee to the middle of all the throws.
function fieldLine(S){
  const P=(S.throws||[]).map(t=>toXY(t.to,S.tee));let a=null;
  if(S.aim)a=toXY(S.aim,S.tee);else if(P.length>1)a=[sum(P.map(p=>p[0]))/P.length,sum(P.map(p=>p[1]))/P.length];else if(P.length)a=P[0];
  if(!a)return null;const L=Math.hypot(a[0],a[1]);return L>1?{a,L,aimed:!!S.aim,sided:!!S.aim||P.length>1}:null}
const fieldAlong=(ln,b)=>(ln.a[0]*b[0]+ln.a[1]*b[1])/ln.L;  // feet down the line
const fieldSideOf=(ln,b)=>(ln.a[0]*b[1]-ln.a[1]*b[0])/ln.L; // + = right of the line, the same sign as throws on a course
// Field throws in the same shape as round throws, so the disc stats, the Caddy and the data tables can count them
function fieldRows(){const out=[];
  for(const S of fieldAll()){const ln=fieldLine(S),d=new Date(S.t),date=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    for(const t of S.throws||[])out.push({id:t.id,p:S.p,h:(t.set||1)-1,n:1,t:t.t,kind:"field",practice:true,style:t.style||"bh",...(t.shape?{shape:t.shape}:{}),...(t.wind?{wind:t.wind}:{}),...(t.disc?{disc:t.disc}:{}),from:S.tee,to:t.to,ft:t.ft,acc:t.acc,
      ...(ln&&ln.sided?{side:Math.round(fieldSideOf(ln,toXY(t.to,S.tee)))}:{}),...(S.tee[2]!=null&&t.to[2]!=null?{dz:Math.round((t.to[2]-S.tee[2])*10)/10}:{}),
      round:S.id,date,course:"~field",courseName:"Field practice",layout:"",level:"",pos:"",par:null,holeElev:null,score:null})}
  return out}
const throwsPlus=()=>allThrows().concat(fieldRows());
// GPS for field practice: one live stream while the screen is open (it also drives the "feet from the tee" readout).
function fieldWatch(on){
  if(!on){if(fdWatch!==null){navigator.geolocation.clearWatch(fdWatch);fdWatch=null}return}
  if(fdWatch!==null||watchId!==null||!navigator.geolocation||!isSecureContext)return;
  fdGeoErr="";
  fdWatch=navigator.geolocation.watchPosition(p=>{gotFix(p);fieldLive()},e=>{
    if(e.code!==1)return;fdGeoErr="Location permission was blocked. Allow it in your browser settings.";fieldWatch(false);
    const w=fixWaiters;fixWaiters=[];w.forEach(f=>f(null))},{enableHighAccuracy:true,maximumAge:0,timeout:30000})}
function fieldFix(){
  if(fdWatch===null&&watchId===null)fieldWatch(true);
  if(fdWatch===null&&watchId===null)return getFix(); // no live stream possible here: getFix explains why
  if(lastFix&&Date.now()-lastFix.t<2500)return Promise.resolve(lastFix);
  return new Promise((ok,no)=>{let done=false;
    const fin=f=>{if(done)return;done=true;f?ok(f):no(new Error(fdGeoErr||"Couldn't get a GPS fix. Try again in the open."))};
    fixWaiters.push(fin);
    // a phone that stays quiet while you stand still: ask it directly after 3 seconds
    setTimeout(()=>{if(!done)navigator.geolocation.getCurrentPosition(p=>fin(fixOf(p)),()=>{},{enableHighAccuracy:true,maximumAge:0,timeout:15000})},3000);
    setTimeout(()=>fin(lastFix&&Date.now()-lastFix.t<20000?lastFix:null),19000)})}
// Each disc thrown in this session: how many, average, longest, and where it finishes
function fieldBoard(S){const ln=fieldLine(S),by={};
  for(const t of S.throws){const k=t.disc||"";(by[k]=by[k]||[]).push(t)}
  return Object.entries(by).map(([name,L])=>{const d=L.map(t=>t.ft),sides=ln&&ln.sided?L.map(t=>fieldSideOf(ln,toXY(t.to,S.tee))):[];
    return{name,disc:name?discBy(name):null,n:L.length,avg:sum(d)/d.length,max:Math.max(...d),best:L.reduce((m,t)=>t.ft>m.ft?t:m),side:sides.length?sum(sides)/sides.length:null,L}}).sort((a,b)=>b.max-a.max)}
const fieldCol=r=>discColor(r.disc||{name:r.name||"disc",id:r.name||"disc"});
// The range chart: tee at the bottom, the aim line straight up, a ring every 50 feet, one dot for each throw.
// The longest throw of each disc gets a numbered dot that matches the list under the chart.
function fieldSVG(S,me){
  const ln=fieldLine(S);if(!ln)return "";
  const W=360,B=fieldBoard(S),pt=ll=>{const b=toXY(ll,S.tee);return[fieldSideOf(ln,b),fieldAlong(ln,b)]};
  const P=S.throws.map(t=>({t,xy:pt(t.to)})),far=Math.max(100,...P.map(p=>p.xy[1]),ln.aimed?ln.L+C2:0);
  const step=far>450?100:50,top=Math.ceil(far*1.08/step)*step,wide=Math.max(top*.32,ln.aimed?C2*1.3:0,...P.map(p=>Math.abs(p.xy[0])*1.25));
  const pad={t:16,b:30};let k=(W-16)/(2*wide),H=pad.t+pad.b+top*k;if(H>470){H=470;k=(H-pad.t-pad.b)/top}
  const X=v=>W/2+v*k,Y=v=>H-pad.b-v*k,f1=v=>v.toFixed(1);
  let g=`<defs><clipPath id="fdclip"><rect x="4" y="4" width="${W-8}" height="${H-pad.b}" rx="10"/></clipPath></defs><rect x="4" y="4" width="${W-8}" height="${H-pad.b}" rx="10" fill="#72AE5A" fill-opacity=".14"/><g clip-path="url(#fdclip)">`;
  for(let d=step;d<=top;d+=step)g+=`<circle cx="${X(0)}" cy="${Y(0)}" r="${f1(d*k)}" fill="none" stroke="currentColor" opacity="${d%100?".12":".22"}"/>`;
  // the target you marked, with the putting circles around it: C1 = 33 ft, C2 = 66 ft
  const TG=ln.aimed?`<g class="fdtgt"><circle cx="${X(0)}" cy="${f1(Y(ln.L))}" r="${f1(C2*k)}" fill="#fa6e00" fill-opacity=".07" stroke="#fa6e00" stroke-opacity=".65" stroke-dasharray="4 4"/><circle cx="${X(0)}" cy="${f1(Y(ln.L))}" r="${f1(C1*k)}" fill="#fa6e00" fill-opacity=".13" stroke="#fa6e00" stroke-opacity=".9"/>`+
    `<path d="M${X(0)} ${f1(Y(ln.L))}v-16l11 4-11 4" fill="#fa6e00" stroke="#0B416B" stroke-width="1.2" stroke-linejoin="round"/>`+
    `<text x="${f1(X(0)+C1*k*.72+2)}" y="${f1(Y(ln.L)+C1*k*.72+9)}" font-size="9" font-weight="700" fill="currentColor" opacity=".8">C1</text><text x="${f1(X(0)+C2*k*.72+2)}" y="${f1(Y(ln.L)+C2*k*.72+9)}" font-size="9" font-weight="700" fill="currentColor" opacity=".8">C2</text></g>`:"";
  g+=`<line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="4" stroke="currentColor" opacity=".4" stroke-dasharray="3 5"/>${TG}</g>`;
  for(let d=step;d<=top;d+=step)if(!(d%100)||step===50&&top<=300)g+=`<text x="${f1(X(-d*.342))}" y="${f1(Y(d*.94)+3)}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".7" paint-order="stroke" stroke="var(--card)" stroke-width="3">${d}′</text>`;
  g+=`<text x="${X(0)}" y="${H-10}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">▲ tee</text><text x="10" y="${H-10}" font-size="10" fill="currentColor" opacity=".6">◀ left</text><text x="${W-10}" y="${H-10}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">right ▶</text>`+
    `<text x="${X(0)+5}" y="16" font-size="10" fill="currentColor" opacity=".65">${ln.aimed?"target":"middle of your throws"}</text>`;
  const rank=new Map(B.map((r,i)=>[r.best.id,i+1])),colOf=Object.fromEntries(B.map(r=>[r.name,fieldCol(r)]));
  if(con("ovals")&&ln.sided)for(const r of B){const o=ovalOf(r.L.map(t=>pt(t.to)));if(o)g+=`<ellipse class="fdoval" cx="${f1(X(o.cx))}" cy="${f1(Y(o.cy))}" rx="${f1(o.rx*k)}" ry="${f1(o.ry*k)}" transform="rotate(${f1(-o.deg)} ${f1(X(o.cx))} ${f1(Y(o.cy))})" fill="${colOf[r.name]}" fill-opacity=".14" stroke="${colOf[r.name]}" stroke-width="1.5"><title>${esc(r.name||"Other disc")}: about two throws in three land inside this oval</title></ellipse>`}
  for(const p of P)if(!rank.has(p.t.id)){const c=colOf[p.t.disc||""];g+=`<circle cx="${f1(X(p.xy[0]))}" cy="${f1(Y(p.xy[1]))}" r="4.5" class="fdpt" data-fdt="${p.t.id}" fill="${c}" stroke="#0B416B" stroke-opacity=".5" opacity=".7"><title>${esc(p.t.disc||"Other disc")}: ${p.t.ft}′</title></circle>`}
  for(const p of P.filter(p=>rank.has(p.t.id)).sort((a,b)=>rank.get(b.t.id)-rank.get(a.t.id))){const c=colOf[p.t.disc||""],n=rank.get(p.t.id);
    g+=`<g class="fdpt ${p.t.id===fdNew?"fdland":""}" data-fdt="${p.t.id}"><circle cx="${f1(X(p.xy[0]))}" cy="${f1(Y(p.xy[1]))}" r="10" fill="${c}" stroke="${n===1?"#F2A93B":"#fff"}" stroke-width="${n===1?3:2}"><title>${esc(p.t.disc||"Other disc")}: ${p.t.ft}′</title></circle>`+
      `<text x="${f1(X(p.xy[0]))}" y="${f1(Y(p.xy[1])+3.8)}" text-anchor="middle" font-size="11" font-weight="800" font-family="Montserrat,sans-serif" fill="${isLight(c)?"#0B416B":"#fff"}">${n}</text></g>`}
  if(me){const y=pt(me);if(y[1]>-40&&y[1]<top*1.05&&Math.abs(y[0])<wide*1.4)g+=`<circle cx="${f1(X(y[0]))}" cy="${f1(Y(y[1]))}" r="11" fill="#3FA7DD" opacity=".3"/><circle cx="${f1(X(y[0]))}" cy="${f1(Y(y[1]))}" r="5.5" fill="#1F78B4" stroke="#fff" stroke-width="2"><title>You are here</title></circle>`}
  return `<svg viewBox="0 0 ${W} ${f1(H)}" role="img" aria-label="Range chart: where each disc landed, seen from above with the tee at the bottom" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`}
const fieldWhen=t=>new Date(t).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
function fieldPastHTML(){
  const L=fieldAll().filter(S=>S.p===fdWho&&S.id!==fdId&&S.throws.length).sort((a,b)=>b.t-a.t);if(!L.length)return "";
  return `<div class="fdpasth"><h3>Earlier sessions</h3><span class="row"><button type="button" data-fd="dash">🎯 Dashboard</button><button type="button" data-fd="trend">📈 Compare</button></span></div><ul class="rounds fdpast">`+L.slice(0,12).map(S=>{const b=S.throws.reduce((m,t)=>t.ft>m.ft?t:m),w=fieldWhen(S.t);
    return `<li><span><b>${w}</b><small>${plural(S.throws.length,"throw")} · longest ${b.ft}′${b.disc?" with "+esc(b.disc):""}</small></span><span class="row"><button type="button" data-fdopen="${S.id}">Wrap-up</button><button type="button" data-fddel="${S.id}" aria-label="Delete the session from ${w}">🗑</button></span></li>`}).join("")+`</ul>`}
const fieldMe=()=>lastFix&&Date.now()-lastFix.t<15000?lastFix.pt:null;
function fieldLive(){ // the readout that counts feet as you walk out, and the "you" dot on the chart
  if(!$("fieldd").open)return;const S=fieldCur(),el=$("fdlive");if(!S||!el)return;const me=fieldMe();
  el.innerHTML=me?`📏 You are <b class="num">${feet(S.tee,me)}′</b> from the tee`:fdWatch!==null||watchId!==null?`<span style="color:var(--mute)">Finding your location…</span>`:`<span style="color:var(--mute)">Tap a disc where it lies to measure it.</span>`;
  if(me&&S.throws.length&&$("fdchart")&&(!fdDrawn||feet(fdDrawn,me)>8)){fdDrawn=me;$("fdchart").innerHTML=fieldSVG(S,me)}}
// ---- Field practice: first-time help, the session wrap-up, and comparing sessions ----
// fdView picks what the dialog shows: "" = throwing, "help" = how it works, "wrap" = one session's wrap-up, "trend" = every session compared
let fdView="",fdBack="",fdTrend={m:"avg",disc:"*"};
const FD_ONLINE=30; // a throw that finishes within 30 ft of the line counts as "on line" (about half a fairway's width)
// Everything worth knowing about one session, worked out from its saved throws. disc "*" = every disc.
function fieldStats(S,disc="*"){
  const ln=fieldLine(S),T=(S.throws||[]).filter(t=>disc==="*"||t.disc===disc);if(!T.length)return null;
  const d=T.map(t=>t.ft),n=d.length,avg=sum(d)/n,sd=n>1?Math.sqrt(sum(d.map(x=>(x-avg)**2))/(n-1)):null;
  const sides=ln&&ln.sided&&n>1?T.map(t=>fieldSideOf(ln,toXY(t.to,S.tee))):null;
  const tg=S.aim?T.map(t=>feet(S.aim,t.to)):null,pc=f=>Math.round(tg.filter(f).length/n*100); // feet from the target, for the putting circles
  const by=(L,f)=>[...new Set(L.map(f))].map(k=>{const q=L.filter(t=>f(t)===k).map(t=>t.ft);return{k,n:q.length,avg:sum(q)/q.length,max:Math.max(...q)}});
  return{n,avg,max:Math.max(...d),best:T.reduce((m,t)=>t.ft>m.ft?t:m),sd,aimed:!!(ln&&ln.aimed),
    off:sides?sum(sides.map(Math.abs))/n:null,online:sides?Math.round(sides.filter(v=>Math.abs(v)<=FD_ONLINE).length/n*100):null,drift:sides?sum(sides)/n:null,
    c1:tg?pc(v=>v<=C1):null,c2:tg?pc(v=>v<=C2):null,toTgt:tg?sum(tg)/n:null,near:tg?T[tg.indexOf(Math.min(...tg))]:null,nearFt:tg?Math.min(...tg):null,
    sets:by(T,t=>t.set||1).sort((a,b)=>a.k-b.k),styles:by(T,t=>t.style||"bh")}}
// What can be compared from session to session. hi: 1 when a bigger number is better.
const FD_MET={avg:{l:"Average",u:"′",hi:1,f:s=>s.avg},max:{l:"Longest",u:"′",hi:1,f:s=>s.max},online:{l:"On line",u:"%",hi:1,f:s=>s.online},sd:{l:"Consistency",u:"′",hi:0,f:s=>s.sd,pre:"±"},off:{l:"Off line",u:"′",hi:0,f:s=>s.off},c2:{l:"Inside C2",u:"%",hi:1,f:s=>s.c2},tgt:{l:"To target",u:"′",hi:0,f:s=>s.toTgt}};
const fdSessions=who=>fieldAll().filter(S=>S.p===who&&S.throws.length).sort((a,b)=>a.t-b.t);
const fieldPrev=S=>{const L=fdSessions(S.p).filter(x=>x.t<S.t);return L[L.length-1]||null};
function fdDelta(k,s,p){ // "▲ 12′ vs last time", green when it is better
  if(!p)return "";const M=FD_MET[k],a=M.f(s),b=M.f(p);if(a==null||b==null)return "";const dv=Math.round(a-b);
  if(!dv)return `<i class="fdd">same as last time</i>`;const good=(dv>0)===!!M.hi;
  return `<i class="fdd ${good?"good":"bad"}">${dv>0?"▲":"▼"} ${Math.abs(dv)}${M.u} ${good?"better":"worse"} than last time</i>`}
// The list of discs under the range chart: rank, name, bar for the average, tick for the longest
function fieldBoardHTML(S){const B=fieldBoard(S),ln=fieldLine(S),mx=Math.max(1,B[0].max);
  return `<div id="fdboard">${B.map((r,i)=>{const c=fieldCol(r);return `<div class="dstat"><div class="dn"><i class="fdrank" style="background:${c};color:${isLight(c)?"#0B416B":"#fff"}">${i+1}</i><b>${r.disc?`<a href="#" data-opencard="${r.disc.id}">${esc(r.name)}</a>`:esc(r.name||"Other disc")}</b>${r.disc&&r.disc.type?` <small>${esc(r.disc.type)}</small>`:""}</div>
    <span class="track"><i style="width:${r.avg/mx*100}%"></i><i class="mx" style="left:calc(${r.max/mx*100}% - 3px)"></i></span>
    <small>${r.n>1?`${r.n} throws · avg <b>${Math.round(r.avg)}′</b> · longest ${r.max}′`:`<b>${r.max}′</b>`}${r.side!=null&&ln&&ln.sided?` · ${driftWord(r.side)}`:""}</small></div>`}).join("")}</div>`}
// The picture on the help card: a tee, a target flag, and three discs flying out to where they land
function fieldHelpSVG(){
  const move=!matchMedia("(prefers-reduced-motion: reduce)").matches,F=[["M150 146Q104 104 112 60","#F2A93B",0],["M150 146Q150 90 178 46","#3FA7DD",.5],["M150 146Q214 120 204 88","#E4572E",1]];
  let g=`<rect x="2" y="2" width="296" height="166" rx="14" fill="#72AE5A" fill-opacity=".16"/><line x1="150" y1="146" x2="150" y2="30" stroke="currentColor" stroke-dasharray="3 5" opacity=".45"/>`;
  for(const [d,c,b] of F){const xy=d.match(/(\d+) (\d+)$/);
    g+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="2 4" opacity=".8"/><circle cx="${xy[1]}" cy="${xy[2]}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/>`;
    if(move)g+=`<circle r="5" fill="${c}" stroke="#0B416B" stroke-width="1"><animateMotion dur="2.4s" begin="-${2.4-b}s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear" path="${d}"/></circle>`}
  g+=`<path d="M150 34V10l16 6-16 6" fill="#fa6e00" stroke="#0B416B" stroke-width="1.5" stroke-linejoin="round"/><text x="170" y="34" font-size="11" font-weight="700" fill="currentColor">target</text>`+
    `<rect x="136" y="142" width="28" height="12" rx="3" fill="#d5d9dd" stroke="#0B416B" stroke-width="1.5"/><text x="172" y="153" font-size="11" font-weight="700" fill="currentColor">tee</text>`;
  const num=(x,y,n)=>`<g transform="translate(${x},${y})"><circle r="9" fill="#0B416B"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${n}</text></g>`;
  g+=num(118,148,1)+num(132,22,2)+num(96,100,3)+num(222,82,4);
  return `<svg viewBox="0 0 300 170" class="fdhelpsvg" aria-hidden="true" font-family="Montserrat,system-ui,sans-serif">${g}</svg>`}
function fieldHelpHTML(){
  return `<section class="fdhelp" aria-label="How field practice works"><h3>How field practice works</h3>${fieldHelpSVG()}
    <ol class="fdsteps">
      <li><b>📍 Mark the tee.</b> Stand where you will throw from and tap <i>Mark the tee here</i>.</li>
      <li><b>🎯 Pick a target (optional).</b> A tree, a basket, a flag. Walk to it and tap <i>This is my target</i>, then walk back. Now the app can tell you how far left or right each throw finished, and draws C1 (${C1}′) and C2 (${C2}′) circles around the target so you see which throws would leave you a putt. Forgot? You can mark it while you walk out to pick up your discs.</li>
      <li><b>🥏 Throw your discs.</b> Choose Backhand or Forehand at the top first.</li>
      <li><b>🚶 Walk out and tap <i>It's here</i> at each disc.</b> The app measures how far it flew. Throw another set from the same tee as often as you like.</li>
      <li><b>🏁 Tap <i>Finish session</i></b> to see your wrap-up: distance, accuracy, consistency, and how it compares with last time.</li>
    </ol>
    <button type="button" class="primary fdbig" data-fd="helpok">Got it, let's throw</button>
    <p class="small-note">Open this again any time with the <b>?</b> at the top.</p></section>`}
// The wrap-up for one session
function fieldWrapHTML(S){
  const s=fieldStats(S);if(!s)return `<p class="note">No throws in this session yet.</p><div class="row fdacts"><button type="button" data-fd="resume">↻ Keep throwing</button></div>`;
  const P=fieldPrev(S),p=P&&fieldStats(P),ever=fdSessions(S.p).filter(x=>x.t<S.t).flatMap(x=>x.throws.map(t=>t.ft)),rec=ever.length>0&&s.max>Math.max(...ever),r=Math.round;
  const tile=(v,l,d,cls)=>`<div class="stat${cls?" "+cls:""}"><b class="num">${v}</b><span>${l}</span>${d||""}</div>`;
  const T=[tile(s.max+"′",`longest${s.best.disc?", "+esc(s.best.disc):""}`,rec?`<i class="fdd good">🏆 your longest in the field</i>`:fdDelta("max",s,p),"win"),tile(r(s.avg)+"′","average",fdDelta("avg",s,p)),tile(s.n,s.n===1?"throw":"throws",s.sets.length>1?`<i class="fdd">in ${s.sets.length} sets</i>`:"")];
  if(s.sd!=null)T.push(tile("±"+r(s.sd)+"′","consistency",fdDelta("sd",s,p)||`<i class="fdd">smaller is steadier</i>`));
  if(s.online!=null)T.push(tile(s.online+"%","on line",fdDelta("online",s,p)||`<i class="fdd">within ${FD_ONLINE}′ of the ${s.aimed?"target":"middle"} line</i>`));
  if(s.off!=null)T.push(tile(r(s.off)+"′","off line",fdDelta("off",s,p)));
  // with a target marked: how many finished inside the putting circles around it
  if(s.c1!=null){T.push(tile(s.c1+"%","inside C1",`<i class="fdd">within ${C1}′ of the target</i>`),tile(s.c2+"%","inside C2",fdDelta("c2",s,p)||`<i class="fdd">within ${C2}′</i>`),
    tile(s.nearFt+"′","closest to the target",`<i class="fdd">${esc(s.near.disc||"Other disc")}</i>`))}
  // a few plain sentences about what the numbers say
  const say=[];
  if(s.sets.length>1){const a=s.sets[0],b=s.sets[s.sets.length-1],dv=r(b.avg-a.avg);say.push(`Set ${a.k} averaged ${r(a.avg)}′ and set ${b.k} averaged ${r(b.avg)}′${Math.abs(dv)<10?": steady all session.":dv>0?": you warmed up as you went.":": your arm got tired toward the end."}`)}
  if(s.styles.length>1){const B=s.styles.find(x=>x.k==="bh"),Fh=s.styles.find(x=>x.k==="fh");say.push(`Backhand averaged ${r(B.avg)}′ (${B.n}), forehand ${r(Fh.avg)}′ (${Fh.n}).`)}
  if(s.aimed&&s.drift!=null)say.push(Math.abs(s.drift)<6?"On average your throws finished right on your target line.":`On average your throws ${driftWord(s.drift).replace("finishes","finished")} of your target line.`);
  const B=fieldBoard(S).filter(x=>x.n>1&&x.name).sort((a,b)=>b.avg-a.avg)[0];if(B)say.push(`Best disc today: the <b>${esc(B.name)}</b>, ${r(B.avg)}′ on average over ${B.n} throws.`);
  const old=fdSessions(S.p).filter(x=>x.t<S.t).flatMap(x=>x.throws);
  for(const x of fieldBoard(S).filter(x=>x.name)){const q=old.filter(t=>t.disc===x.name).map(t=>t.ft);if(q.length<2)continue;const dv=r(x.avg-sum(q)/q.length);if(Math.abs(dv)>=10)say.push(`${esc(x.name)}: ${r(x.avg)}′ today, ${Math.abs(dv)}′ ${dv>0?"more":"less"} than your earlier field average.`)}
  if(!p)say.push("This is your first wrap-up. Next session, every number here shows how much it changed.");
  return `<section class="fdwrap"><div class="fdwraph"><span class="fdstamp" aria-hidden="true">🏁</span><span><b>Session wrap-up</b><small>${esc(S.p)} · ${fieldWhen(S.t)}${p?` · compared with ${fieldWhen(P.t)}`:""}</small></span></div>
    <div class="stats fdtiles">${T.join("")}</div>
    ${say.length?`<ul class="fdsay">${say.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
    <div class="fdchart" id="fdchart">${fieldSVG(S,null)}</div><div id="fddet" class="fddet"></div><p class="small-note">Tap a dot for that throw's details.</p>${fieldBoardHTML(S)}
    <p class="small-note">Every throw is saved on this phone and in your backups. These throws also count in each disc's stats and the Caddy.</p>
    <div class="row fdacts"><button type="button" class="primary" data-fd="dash">🎯 Training dashboard</button><button type="button" data-fd="trend">📈 Compare sessions</button><button type="button" data-fd="resume">↻ Keep throwing</button><button type="button" data-fd="new">📍 New session</button></div></section>`}
// One metric over every session, as a line with a dot per session (tap or hover a dot for the numbers)
function fieldTrendSVG(R,k){
  const M=FD_MET[k],P=R.map(x=>({S:x.S,v:M.f(x.s)})).filter(x=>x.v!=null);if(!P.length)return "";
  const W=360,H=190,pl=44,pr=16,pt=16,pb=30,vs=P.map(x=>x.v);let lo=Math.min(...vs),hi=Math.max(...vs);
  if(hi-lo<10){const m=(hi+lo)/2;lo=m-5;hi=m+5}
  // round the scale to tidy numbers (5, 10, 25, 50...) so the axis reads 250′ 300′ 350′
  {const raw=(hi-lo)*1.3/2,st=[1,2,5,10,25,50,100,250].find(x=>x>=raw)||500;lo=Math.max(0,Math.floor((lo-(hi-lo)*.15)/st)*st);hi=lo+2*st;while(hi<Math.max(...vs))hi+=st;if(k==="online"||k==="c2")hi=Math.min(100,hi)}
  const X=i=>P.length===1?(pl+W-pr)/2:pl+i*(W-pl-pr)/(P.length-1),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb),f=v=>v.toFixed(1),lab=v=>(M.pre||"")+Math.round(v)+M.u;
  const bestV=M.hi?Math.max(...vs):Math.min(...vs);let g="";
  for(let j=0;j<=2;j++){const v=lo+(hi-lo)*j/2;g+=`<line x1="${pl}" x2="${W-pr}" y1="${f(Y(v))}" y2="${f(Y(v))}" stroke="currentColor" opacity=".12"/><text x="${pl-6}" y="${f(Y(v)+3.5)}" text-anchor="end" font-size="10" fill="currentColor" opacity=".7">${lab(v)}</text>`}
  if(P.length>1)g+=`<polyline points="${P.map((x,i)=>f(X(i))+","+f(Y(x.v))).join(" ")}" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  P.forEach((x,i)=>{const best=x.v===bestV&&P.length>1;g+=`<g class="fdtp" data-fdopen="${x.S.id}" tabindex="0" role="button" aria-label="${fieldWhen(x.S.t)}: ${M.l} ${lab(x.v)}. Open this session"><circle cx="${f(X(i))}" cy="${f(Y(x.v))}" r="14" fill="transparent"/><circle cx="${f(X(i))}" cy="${f(Y(x.v))}" r="5" fill="${best?"#F2A93B":"var(--acc)"}" stroke="var(--card)" stroke-width="2"/><title>${fieldWhen(x.S.t)}: ${lab(x.v)}</title></g>`});
  const last=P[P.length-1];g+=`<text x="${f(Math.min(X(P.length-1),W-pr-2))}" y="${f(Y(last.v)-10)}" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">${lab(last.v)}</text>`;
  const dl=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric"});
  g+=`<text x="${pl}" y="${H-8}" font-size="10" fill="currentColor" opacity=".7">${dl(P[0].S.t)}</text>`+(P.length>1?`<text x="${W-pr}" y="${H-8}" text-anchor="end" font-size="10" fill="currentColor" opacity=".7">${dl(last.S.t)}</text>`:"");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${M.l} in each field session, oldest on the left" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`}
function fieldTrendHTML(){
  const L=fdSessions(fdWho);if(!L.length)return `<p class="note">No field sessions yet for ${esc(fdWho)}. Throw one and its wrap-up shows up here.</p><div class="row fdacts"><button type="button" data-fd="back">◀ Back</button></div>`;
  const names=[...new Set(L.flatMap(S=>S.throws.map(t=>t.disc||"")))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b));
  if(fdTrend.disc!=="*"&&!names.includes(fdTrend.disc))fdTrend.disc="*";
  const R=L.map(S=>({S,s:fieldStats(S,fdTrend.disc)})).filter(x=>x.s),M=FD_MET[fdTrend.m],V=R.map(x=>M.f(x.s)).filter(v=>v!=null),r=Math.round;
  let head="";
  if(V.length>=3){const h=Math.floor(V.length/2),a=sum(V.slice(0,h))/h,b=sum(V.slice(-h))/h,dv=r(b-a),good=(dv>0)===!!M.hi;
    head=Math.abs(dv)<(M.u==="%"?3:5)?`Your ${M.l.toLowerCase()} is holding steady across ${V.length} sessions.`:`Your ${M.l.toLowerCase()} is ${good?"improving":"slipping"}: ${M.pre||""}${r(b)}${M.u} lately against ${M.pre||""}${r(a)}${M.u} in your first sessions.`}
  else if(V.length)head=`${V.length===1?"One session":"Two sessions"} so far. Throw a few more and the trend shows up here.`;
  else head=`No ${M.l.toLowerCase()} yet: ${fdTrend.m==="c2"||fdTrend.m==="tgt"?"it needs a session with a target marked":`it needs at least two throws in a session${fdTrend.m==="online"||fdTrend.m==="off"?" (and a target, or two throws to find the middle)":""}`}.`;
  return `<section class="fdtrend"><h3>📈 Compare your sessions</h3>
    <div class="seg fdmet" role="group" aria-label="What to compare">${Object.entries(FD_MET).map(([k,m])=>`<button type="button" data-fdm="${k}" aria-pressed="${k===fdTrend.m}">${m.l}</button>`).join("")}</div>
    <label class="fddisc">Disc <select id="fdtdisc"><option value="*">All discs</option>${names.map(n=>`<option value="${esc(n)}"${n===fdTrend.disc?" selected":""}>${n?esc(n):"Other disc"}</option>`).join("")}</select></label>
    <p class="fdhl">${head}</p><div class="fdchart fdtc">${fieldTrendSVG(R,fdTrend.m)}</div>${fieldForecast(R,fdTrend.m)}
    <div class="tablewrap"><table class="fdtab"><thead><tr><th>Session</th><th>Throws</th><th>Avg</th><th>Longest</th><th>On line</th><th>In C2</th><th>±</th></tr></thead><tbody>
    ${R.slice().reverse().map(({S,s})=>`<tr data-fdopen="${S.id}" tabindex="0"><td>${fieldWhen(S.t)}</td><td>${s.n}</td><td>${r(s.avg)}′</td><td>${s.max}′</td><td>${s.online!=null?s.online+"%":"–"}</td><td>${s.c2!=null?s.c2+"%":"–"}</td><td>${s.sd!=null?r(s.sd)+"′":"–"}</td></tr>`).join("")}</tbody></table></div>
    <p class="small-note">Tap a session to open its wrap-up. On line = finished within ${FD_ONLINE}′ of the target line (or of the middle of your throws when no target was marked). In C2 = finished within ${C2}′ of the target you marked. ± = how much the distance varies; smaller is steadier.</p>
    <div class="row fdacts"><button type="button" data-fd="back">◀ Back</button></div></section>`}
function renderField(){
  const ns=names();if(!fdWho||!ns.includes(fdWho))fdWho=caddyMe();
  const S=fieldCur(),L=discs(),busy=k=>fdBusy===k,dis=fdBusy?" disabled":"";
  $("fdwho").innerHTML=ns.length>1?ns.map((n,k)=>`<button type="button" data-fw="${esc(n)}" aria-pressed="${n===fdWho}" style="--pc:${PCOL[k%4]}">${esc(n)}</button>`).join(""):"";
  const msg=`<div class="fdmsg" id="fdmsg" role="status">${esc(fdMsg)}</div>`;
  if(fdView==="help"){$("fdbody").innerHTML=fieldHelpHTML();return}
  if(fdView==="trend"){$("fdbody").innerHTML=fieldTrendHTML();return}
  if(fdView==="dash"){$("fdbody").innerHTML=fieldDashHTML();return}
  if(fdView==="wrap"&&S){$("fdbody").innerHTML=msg+fieldWrapHTML(S);return}
  if(!S){
    $("fdbody").innerHTML=`<ol class="fdsteps"><li><b>Stand where you will throw from</b> and tap the button below. That spot is your tee.</li><li><b>Got a target?</b> Walk to it and tap 🎯 This is my target (you can do this later too).</li><li><b>Throw every disc</b> in your bag.</li><li><b>Walk out.</b> At each disc, tap its name. The app measures how far it flew.</li></ol>
      <button type="button" class="primary fdbig" data-fd="tee"${dis}>${busy("tee")?"Getting GPS fix…":"📍 Mark the tee here"}</button>${msg}
      <p class="note">Pick a wide open field with a clear view of the sky. Your location is only used to measure, and it stays on this phone. <a href="#" data-fd="help">How it works</a></p>`+fieldPastHTML();
    return}
  const cur=S.throws.filter(t=>(t.set||1)===fdSet),st=fdStyle(),AT=throwsPlus().filter(t=>t.p===S.p),life=Object.fromEntries(discStats(AT).map(r=>[r.name,r]));
  const row=d=>{const t=cur.find(x=>x.disc===d.name),u=life[d.name],k="mark:"+d.name;
    return `<div class="fdrow${t?" done":""}${t&&t.id===fdPB?" pb":""}${t&&t.id===fdNew?" new":""}"><span class="dmini">${discSVG(d,{small:true})}</span><span class="fdn"><b>${esc(d.name)}</b><small>${[d.type,u&&u.flights?`avg ${Math.round(u.avg)}′ · best ${u.max}′`:"not measured yet"].filter(Boolean).join(" · ")}</small></span>`+
      (t?`<span class="fdft num">${t.ft}′${t.id===fdPB?`<small>🏆 your longest</small>`:""}</span><button type="button" class="fdun" data-fdundo="${t.id}" aria-label="Take back the mark for ${esc(d.name)}"${dis}>↩</button>`
        :`<button type="button" class="fdhere" data-fdmark="${esc(d.name)}"${dis}>${busy(k)?"Getting GPS…":"📍 It's here"}</button>`)+`</div>`};
  const inBag=L.filter(d=>d.bag),main=inBag.length?inBag:L,shelf=inBag.length?L.filter(d=>!d.bag):[],other=cur.filter(t=>!t.disc),lastO=other[other.length-1];
  const list=main.map(row).join("")+(fdShelf?shelf.map(row).join(""):"")+
    `<div class="fdrow other${lastO&&lastO.id===fdNew?" new":""}"><span class="dmini fdq">?</span><span class="fdn"><b>Other disc</b><small>${other.length?`${other.length} marked · last ${lastO.ft}′`:"one that is not in your list"}</small></span>${lastO?`<button type="button" class="fdun" data-fdundo="${lastO.id}" aria-label="Take back the last other disc"${dis}>↩</button>`:""}<button type="button" class="fdhere" data-fdmark=""${dis}>${busy("mark:")?"Getting GPS…":"📍 It's here"}</button></div>`;
  let res="";
  if(S.throws.length){const B=fieldBoard(S),top=B[0],all=S.throws.map(t=>t.ft),fs=fieldStats(S);
    const tile=(v,l,win)=>`<div class="stat${win?" win":""}"><b class="num">${v}</b><span>${l}</span></div>`;
    res=`<h3>How far they flew</h3><div class="stats fdtiles">${tile(top.max+"′",`longest${top.name?", "+esc(top.name):""}`,true)}${tile(Math.round(sum(all)/all.length)+"′","average")}${tile(all.length,all.length===1?"throw":"throws")}${fs.c1!=null?tile(fs.c2+"%","inside C2 of the target"):""}</div>
      <div class="fdchart" id="fdchart">${fieldSVG(S,fieldMe())}</div><div id="fddet" class="fddet"></div>
      ${fieldBoardHTML(S)}
      <p class="small-note">Bar = average, tick = longest. These throws now count in each disc's stats and in the Caddy's "What should I throw?".</p>`}
  $("fdbody").innerHTML=`<div class="fdhead"><div class="fdlive" id="fdlive" role="status"></div><span class="seg" role="group" aria-label="How you are throwing">${Object.entries(FD_STYLE).map(([k,l])=>`<button type="button" data-fs="${k}" aria-pressed="${k===st}">${l}</button>`).join("")}</span>${con("shape")?`<span class="seg fdshape" role="group" aria-label="Shot shape">${Object.entries(SHAPES).map(([k,[ic,l]])=>`<button type="button" data-fsh="${k}" aria-pressed="${k===fdShape()}">${l}</button>`).join("")}</span>`:""}</div>
    <p class="note fdtip">Tee marked${S.acc?` (GPS within about ${S.acc}′)`:""}. Throw your discs, walk out, and tap each one where it lies.${S.throws.length?"":` <a href="#" data-fd="tee">${busy("tee")?"Getting GPS fix…":"Mark the tee again"}</a>`}</p>${msg}
    <div class="fdaim${S.aim?" set":""}">${S.aim?`🎯 <b>Target set</b>, ${feet(S.tee,S.aim)}′ from the tee. Left and right, C1 and C2 are measured from it. <a href="#" data-fd="noaim">Remove it</a>`
      :`<span>🎯 <b>Target</b> (optional): stand at what you are aiming at, then tap.${S.throws.length>1?" Without one, left and right are measured from the middle of your throws.":""}</span><button type="button" data-fd="aim"${dis}>${busy("aim")?"Getting GPS…":"🎯 This is my target"}</button>`}</div>
    <h3>${fdSet>1?`Set ${fdSet}: `:""}Tap each disc where it landed</h3>
    ${L.length?"":`<p class="note" style="margin:0 0 6px">Your disc list is empty. <a href="#" data-fd="discs">Add your discs</a> so every one gets its own distance, or just use Other disc.</p>`}
    <div class="fdlist">${list}</div>
    <div class="row fdacts">${shelf.length?`<button type="button" data-fd="shelf">${fdShelf?"Hide":"Show"} ${plural(shelf.length,"disc")} on the shelf</button>`:""}${cur.length?`<button type="button" data-fd="set">↻ Back at the tee: throw another set</button>`:""}</div>
    ${res}
    <div class="row fdacts">${S.throws.length?`<button type="button" class="primary" data-fd="finish">🏁 Finish session</button>`:""}<button type="button" data-fd="new">📍 Start at a new tee</button></div>`+fieldPastHTML();
  fdDrawn=fieldMe();fieldLive();
}
async function fieldDo(what,arg){
  if(fdBusy)return;fdBusy=what+(arg!=null?":"+arg:"");fdMsg="";renderField();
  try{const f=await fieldFix();let S=fieldCur();const rough=f.acc>40?` GPS is rough here (about ±${f.acc}′).`:"";
    if(what==="tee"){
      if(S&&!S.throws.length){S.tee=f.pt;S.acc=f.acc;S.t=Date.now()}
      else{ls.set("cg-field",fieldAll().filter(x=>x.throws.length));S={id:"f"+Date.now().toString(36),t:Date.now(),p:fdWho,tee:f.pt,acc:f.acc,aim:null,throws:[]};fdId=S.id;fdSet=1}
      fieldSave(S);fdMsg=rough?`Tee marked, but${rough.replace(" GPS"," GPS")} Wait a few seconds under open sky and mark it again.`:"Tee marked. Now throw your discs.";
    }else if(S&&what==="aim"){const d=feet(S.tee,f.pt);
      if(d<60)fdMsg=`That is only ${d}′ from the tee. Walk out to what you aimed at first.`;
      else{S.aim=f.pt.slice(0,2);fieldSave(S);fdMsg=`Target set, ${d}′ from the tee. Left and right, C1 and C2 are now measured from it.`}
    }else if(S&&what==="mark"){const ft=feet(S.tee,f.pt);
      if(ft<20)fdMsg=`You are still at the tee (${ft}′ away). Walk out to the disc, then tap it.`;
      else{const prior=arg?throwsPlus().filter(t=>t.p===S.p&&t.disc===arg&&t.kind!=="putt"&&t.ft>0&&(t.acc==null||t.acc<=50)):[],pb=prior.length>0&&ft>Math.max(...prior.map(t=>t.ft));
        const t={id:"ft"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),disc:arg||"",to:f.pt,ft,acc:f.acc,t:Date.now(),set:fdSet,style:fdStyle(),...(con("shape")&&fdShape()?{shape:fdShape()}:{}),...windOf(S.tee,f.pt)};
        S.throws.push(t);fieldSave(S);fdNew=t.id;fdPB=pb?t.id:fdPB;
        const tg=S.aim?feet(S.aim,f.pt):null,tw=tg==null?"":` ${tg}′ from the target${tg<=C1?", inside C1 🎯":tg<=C2?", inside C2":""}.`;
        fdMsg=`${arg||"Other disc"}: ${ft}′${pb?", your longest with this disc 🏆":""}.${tw}${rough}`;
        if(pb){if(!chains(9,.4,.3)&&navigator.vibrate)navigator.vibrate([40,50,70])}else if(navigator.vibrate)navigator.vibrate(30)}}
  }catch(e){fdMsg=e.message||"Couldn't get a GPS fix. Try again in the open."}
  fdBusy="";renderField();
}
function fieldDelete(id){const L=fieldAll(),S=L.find(x=>x.id===id);if(!S)return;ls.set("cg-field",L.filter(x=>x!==S));if(fdId===id)fdId=null;
  ls.set("cg-gone-field",[...ls.get("cg-gone-field",[]),id].slice(-200));renderField(); // remembered, so a sync never brings it back
  showUndo(`Deleted the field session from ${fieldWhen(S.t)} (${plural(S.throws.length,"throw")}).`,()=>{ls.set("cg-field",[...fieldAll(),S].sort((a,b)=>a.t-b.t));ls.set("cg-gone-field",ls.get("cg-gone-field",[]).filter(x=>x!==id));renderField()},$("fieldd"))}
function openField(who){
  const ns=names();fdWho=ns.includes(who)?who:caddyMe();fieldPick();fdMsg="";fdNew=fdPB="";fdBusy="";
  fdView=ls.get("cg-fieldhelp",0)?"":"help"; // the first time: how it works
  renderField();
  if(!$("fieldd").open)$("fieldd").showModal();
  clearInterval(fdTick);fdTick=setInterval(fieldLive,1000);
  if(fieldCur())fieldWatch(true); // a session is already running: you allowed location for it earlier
}
function fieldPick(){ // carry on with a session from the last six hours, if this player has one
  const L=fieldAll().filter(S=>S.p===fdWho).sort((a,b)=>fieldLast(a)-fieldLast(b)),last=L[L.length-1];
  fdId=last&&!last.done&&Date.now()-fieldLast(last)<6*3600e3?last.id:null;fdSet=fdId?Math.max(1,...last.throws.map(t=>t.set||1)):1}
function fieldSummary(A){const T=fieldRows().filter(t=>t.p===A),b=T.reduce((m,t)=>!m||t.ft>m.ft?t:m,null);
  return `<div class="row" style="justify-content:space-between;margin:6px 0 4px;font-size:14px"><span>🥏 <b>Field practice:</b> ${T.length?`${plural(T.length,"throw")} · longest ${b.ft}′${b.disc?" with "+esc(b.disc):""}`:"throw your whole bag in a field and measure every disc"}</span><button data-field style="min-height:36px;font-size:13px">Field</button></div>`}
document.addEventListener("click",e=>{if(e.target.closest("[data-field]"))openField($("pa").value)});
$("fieldb").onclick=()=>openField(draft.players[thrower()].name);
$("cdfield").onclick=()=>openField(caddyMe());
$("fieldd").addEventListener("click",e=>{
  const t=e.target,a=t.closest("[data-fd]"),m=t.closest("[data-fdmark]"),u=t.closest("[data-fdundo]"),w=t.closest("[data-fw]"),s=t.closest("[data-fs]"),o=t.closest("[data-fdopen]"),d=t.closest("[data-fddel]");
  if(a){e.preventDefault();const k=a.dataset.fd,S=fieldCur();
    if(k==="tee"||k==="aim")fieldDo(k);
    else if(k==="noaim"&&S){S.aim=null;fieldSave(S);fdMsg="Aim removed. Left and right are measured from the middle of your throws again.";renderField()}
    else if(k==="set"){fdSet++;fdNew=fdPB="";fdMsg=`Set ${fdSet}. Throw them all again from the same tee, then walk out and tap each disc.`;renderField();$("fieldd").scrollTop=0}
    else if(k==="shelf"){fdShelf=!fdShelf;renderField()}
    else if(k==="new"){ls.set("cg-field",fieldAll().filter(x=>x.throws.length));fdId=null;fdSet=1;fdMsg="";fdView="";renderField();$("fieldd").scrollTop=0}
    else if(k==="help"){fdView="help";renderField();$("fieldd").scrollTop=0}
    else if(k==="helpok"){ls.set("cg-fieldhelp",1);fdView="";renderField();$("fieldd").scrollTop=0}
    else if(k==="finish"&&S){S.done=Date.now();fieldSave(S);count("field-session-finished");fdView="wrap";fdMsg="";renderField();$("fieldd").scrollTop=0;if(navigator.vibrate)navigator.vibrate([30,40,30])}
    else if(k==="resume"&&S){delete S.done;fieldSave(S);fdSet=Math.max(1,...S.throws.map(q=>q.set||1));fdView="";fdMsg="";renderField();$("fieldd").scrollTop=0;if(fdWatch===null)fieldWatch(true)}
    else if(k==="trend"){if(fdView!=="dash")fdBack=fdView;fdView="trend";renderField();$("fieldd").scrollTop=0}
    else if(k==="dash"){if(fdView!=="trend")fdBack=fdView;fdView="dash";renderField();$("fieldd").scrollTop=0}
    else if(k==="nodet"){const b=a.closest(".fddet");if(b)b.innerHTML="";$("fieldd").querySelectorAll("svg .sel").forEach(e=>e.classList.remove("sel"))}
    else if(k==="back"){fdView=fdBack==="wrap"&&fieldCur()?"wrap":"";renderField();$("fieldd").scrollTop=0}
    else if(k==="discs")openDiscs("edit");
    return}
  if(m){fieldDo("mark",m.dataset.fdmark);return}
  if(u){const S=fieldCur();if(!S||fdBusy)return;const x=S.throws.find(q=>q.id===u.dataset.fdundo);if(!x)return;S.throws=S.throws.filter(q=>q!==x);fieldSave(S);fdMsg=`Took back ${x.disc||"the other disc"} (${x.ft}′).`;renderField();return}
  if(w){fdWho=w.dataset.fw;fieldPick();fdMsg="";if(fdView!=="trend"&&fdView!=="help"&&fdView!=="dash")fdView="";renderField();return}
  const fm=t.closest("[data-fdm]");if(fm){fdTrend.m=fm.dataset.fdm;renderField();return}
  if(s){ls.set("cg-fieldstyle",s.dataset.fs);renderField();return}
  const sh=t.closest("[data-fsh]");if(sh){ls.set("cg-fieldshape",fdShape()===sh.dataset.fsh?"":sh.dataset.fsh);renderField();return}
  const dot=t.closest("[data-fdt]");if(dot){const id=dot.dataset.fdt,S=fieldAll().find(x=>x.throws.some(q=>q.id===id)),box=dot.closest("section,#fdbody").querySelector(".fddet");
    if(S&&box){box.innerHTML=fieldThrowHTML(S,S.throws.find(q=>q.id===id),fdView==="dash");t.closest("svg").querySelectorAll(".sel").forEach(e=>e.classList.remove("sel"));dot.classList.add("sel");box.scrollIntoView({block:"nearest"})}return}
  const fl=t.closest("[data-fdlast]");if(fl){fdDash.last=+fl.dataset.fdlast;renderField();return}
  if(o){const S=fieldAll().find(x=>x.id===o.dataset.fdopen);if(!S)return;fdId=S.id;fdSet=Math.max(1,...S.throws.map(q=>q.set||1));fdMsg="";fdNew=fdPB="";fdView="wrap";renderField();$("fieldd").scrollTop=0;return}
  if(d)fieldDelete(d.dataset.fddel);
});
$("fieldd").addEventListener("change",e=>{if(e.target.id==="fdtdisc"){fdTrend.disc=e.target.value;renderField()}else if(e.target.id==="fdddisc"){fdDash.disc=e.target.value;renderField()}});
$("fieldd").addEventListener("keydown",e=>{const o=e.target.closest&&e.target.closest("[data-fdopen]");if(o&&(e.key==="Enter"||e.key===" ")){e.preventDefault();o.click()}});
$("fieldd").addEventListener("close",()=>{clearInterval(fdTick);fdTick=0;fieldWatch(false);renderHist();caddySoon();safetyCopy()});
$("discd").addEventListener("close",()=>{if($("fieldd").open)renderField()});
// ---------- Par from the Play screen: tap the big par number, pick the right one ----------
// The par is saved on the course (for today's basket position and par level), so the card, the totals and every later round use it.
// Rounds that are already saved keep the par they were played with.
function setPar(i,v){
  const c=COURSES[draft.course],h=i+1,p=activePos(h),adv=level()==="adv",was=hp(i).par;if(v===was||!(v>=2&&v<=7))return;
  const put=x=>{if(p){if(adv&&p.par2!=null)p.par2=x;else p.par=x}else if(adv&&c.par2&&c.par2[i]!=null)c.par2[i]=x;else c.par[i]=x;
    saveCourses();saveDraft();renderCard();renderPlay()};
  put(v);showUndo(`Hole ${h} is now par ${v} (it was ${was}).`,()=>put(was),$("play").open?$("play"):null);
}
function openParPick(){
  const X=hp(sel),c=COURSES[draft.course];
  $("ppardh").textContent=`Par for hole ${sel+1}`;
  $("ppardsub").textContent=`${c.name.replace(/ \(\d+\)$/,"")}${X.pos?`, basket ${X.pos.id}`:""}${hasLevels(c)?`, ${level()==="adv"?"advanced":"intermediate"} par`:""}. Saved for every round from now on.`;
  $("ppardrow").innerHTML=[2,3,4,5,6].map(v=>`<button type="button" data-pp="${v}" aria-pressed="${v===X.par}">${v}</button>`).join("");
  $("ppard").showModal();
}
$("pparb").onclick=openParPick;
// Basket spots for one hole, from the Play screen: pick today's, fix a distance or par from the tee sign, add one, remove the last.
// A hole with no spots becomes A (its par, distance and basket as they are) plus B. Saved on the course, like the course editor does.
function posRows(i){const c=COURSES[draft.course],h=i+1;if(posList(c,h))return c.pos[h];
  const g=c.gps[h]||{};return[{id:"A",par:c.par[i],ft:c.ft[i]||0,...(c.par2&&c.par2[i]!=null?{par2:c.par2[i]}:{}),...(g.basket?{basket:g.basket}:{})}]}
function posPut(i,L){const c=COURSES[draft.course],h=i+1;
  if(L.length>1){c.pos[h]=L;c.par[i]=L[0].par;c.ft[i]=L[0].ft||0}
  else{const A=L[0];delete c.pos[h];delete c.lastPos[h];if(draft.pos)delete draft.pos[h];c.par[i]=A.par;c.ft[i]=A.ft||0;if(A.basket)c.gps[h]={...(c.gps[h]||{}),basket:A.basket}}
  saveCourses();saveDraft();renderCard();renderPlay();renderPosEd()}
function openPosEd(){renderPosEd();$("pposd").showModal()}
function renderPosEd(){if(!$("pposd"))return;const c=COURSES[draft.course],L=posRows(sel),cur=hp(sel).pos,adv=level()==="adv",one=L.length<2;
  $("pposdh").textContent=`Basket spots for hole ${sel+1}`;
  $("pposdsub").textContent=one?"This hole has one basket spot. If the tee sign shows more (A, B, C…), add them here with their distance and par.":"Tap the letter the tee sign points to today. Fix a distance or par to match the sign.";
  $("pposbody").innerHTML=L.map((q,k)=>{const par=adv&&q.par2!=null?q.par2:q.par,on=one||(cur&&cur.id===q.id);
    return `<div class="pprow${on?" on":""}"><button type="button" class="ppl" data-ppick="${esc(q.id)}" aria-pressed="${on}" aria-label="Use basket ${esc(q.id)} today">${esc(q.id)}</button>
      <label>Feet<input type="number" inputmode="numeric" min="0" max="2000" data-pft="${k}" value="${q.ft||""}" placeholder="?"></label>
      <label>Par<select data-ppar="${k}">${[2,3,4,5,6].map(v=>`<option${v===par?" selected":""}>${v}</option>`).join("")}</select></label>
      <small>${q.basket?"📍 spot saved":"no map spot yet"}</small>${k&&k===L.length-1?`<button type="button" class="ppx" data-pdel aria-label="Remove basket ${esc(q.id)}">✕</button>`:""}</div>`}).join("")+
    (L.length<8?`<button type="button" class="ppadd" data-padd2>＋ Add basket ${LETTERS[L.length]}</button>`:"")+
    `<p class="note">To put a basket on the map: pick it, walk to it, and tap <b>🧺 Mark basket here</b>. Saved on the course for every round.</p>`}
$("pposd").addEventListener("click",e=>{const t=e.target,L=JSON.parse(JSON.stringify(posRows(sel)));
  const pk=t.closest("[data-ppick]");if(pk){if(L.length>1){setPos(sel+1,pk.dataset.ppick);renderCard();renderPlay();renderPosEd()}return}
  if(t.closest("[data-padd2]")){const last=L[L.length-1];L.push({id:LETTERS[L.length],par:last.par,...(last.par2!=null?{par2:last.par2}:{}),ft:0});
    const was=L.length===2;posPut(sel,L);if(was)setPos(sel+1,"A");
    const f=$("pposbody").querySelector(`[data-pft="${L.length-1}"]`);if(f)f.focus();return}
  if(t.closest("[data-pdel]")){const gone=L.pop();if(hp(sel).pos&&hp(sel).pos.id===gone.id)setPos(sel+1,L[0].id);posPut(sel,L);return}
  if(t.closest("#pposdone"))$("pposd").close()});
$("pposd").addEventListener("change",e=>{const t=e.target,L=JSON.parse(JSON.stringify(posRows(sel))),adv=level()==="adv";
  if(t.dataset.pft!=null){const q=L[+t.dataset.pft];if(q){q.ft=Math.max(0,Math.min(2000,Math.round(+t.value||0)));posPut(sel,L)}}
  if(t.dataset.ppar!=null){const q=L[+t.dataset.ppar];if(q){if(adv&&q.par2!=null)q.par2=+t.value;else q.par=+t.value;posPut(sel,L)}}});
$("ppardrow").addEventListener("click",e=>{const b=e.target.closest("[data-pp]");if(!b)return;$("ppard").close();setPar(sel,+b.dataset.pp)});

// ---------- Round recap ----------
const RCOL=["#5cb8ec","#8fd27a","#c3a2ea","#ffd76a"];
const scoreCol=d=>d<=-2?"#3FA7DD":d===-1?"#72AE5A":d===0?"rgba(255,255,255,.22)":d===1?"#fa6e00":"#dc3c3d";
const scoreWord=d=>d<=-3?"albatross":d===-2?"eagle":d===-1?"birdie":d===0?"par":d===1?"bogey":d===2?"double":"+"+d;
function recapData(r){
  const pars=parsOf(r),idx=pars.map((p,i)=>i).filter(i=>pars[i]>0),k=r.start!=null?Math.max(0,idx.indexOf(r.start)):0,order=idx.slice(k).concat(idx.slice(0,k));
  const T=allThrows().filter(t=>t.round===r.id),P=r.players.map((p,j)=>({...p,j,tot:sum(order.map(i=>p.scores[i]||0)),rel:sum(order.map(i=>(p.scores[i]||0)-pars[i]))}));
  return{pars,order,T,P};
}
function raceSVG(r,D,W=360,H=190,fs=1){ // running score vs par, hole by hole. fs scales text for the share image
  const {order,pars,P}=D,pad={l:30*fs,r:12*fs,t:24*fs,b:22*fs};const runs=P.map(p=>{let c=0;return [0,...order.map(i=>c+=(p.scores[i]||0)-pars[i])]});
  const all=runs.flat(),lo=Math.min(-1,...all),hi=Math.max(1,...all),X=i=>pad.l+i/order.length*(W-pad.l-pad.r),Y=v=>pad.t+(hi-v)/(hi-lo)*(H-pad.t-pad.b);
  let g=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="#ffffff" stroke-opacity=".45" stroke-dasharray="4 3"/><text x="${pad.l-5}" y="${Y(0)+4}" text-anchor="end" font-size="${10*fs}" fill="#fff" opacity=".7">E</text>`;
  for(const v of [lo,hi])if(v!==0&&Math.abs(Y(v)-Y(0))>11*fs)g+=`<text x="${pad.l-5}" y="${Y(v)+4*fs}" text-anchor="end" font-size="${10*fs}" fill="#fff" opacity=".7">${fmt(v)}</text>`;
  order.forEach((h,i)=>{if(order.length<=18||i%2===0)g+=`<text x="${X(i+1)}" y="${H-6*fs}" text-anchor="middle" font-size="${9*fs}" fill="#fff" opacity=".6">${h+1}</text>`});
  // label y positions, pushed apart so names don't overlap when players finish close
  const ly=runs.map((rn,j)=>({j,y:Y(rn[rn.length-1])-8*fs})).sort((a,b)=>a.y-b.y);for(let k=1;k<ly.length;k++)if(ly[k].y-ly[k-1].y<13*fs)ly[k].y=ly[k-1].y+13*fs;
  const LY={};ly.forEach(o=>LY[o.j]=o.y);
  runs.forEach((rn,j)=>{const col=RCOL[j%4];g+=`<path d="${rn.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Y(v).toFixed(1)).join("")}" fill="none" stroke="${col}" stroke-width="${3*fs}" stroke-linejoin="round"/>`+
    `<circle cx="${X(rn.length-1)}" cy="${Y(rn[rn.length-1])}" r="${5*fs}" fill="${col}"/><text x="${X(rn.length-1)-8*fs}" y="${LY[j]}" text-anchor="end" font-size="${11*fs}" font-weight="800" fill="${col}" font-family="Montserrat,sans-serif">${esc(P[j].name)} ${fmt(rn[rn.length-1])}</text>`});
  return `<svg viewBox="0 0 ${W} ${H}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif" role="img" aria-label="Score race">${g}</svg>`;
}
// Where everything in a round sits on the ground: tees, baskets and every marked throw, in feet around a centre point.
// hole = null covers the whole round; a hole index zooms to that one hole.
function recapGeo(r,D,hole=null){
  const c=COURSES[r.course]||{gps:{},pos:{}};
  const spot=i=>{const gp=(c.gps||{})[i+1]||{},B=(r.pos||{})[i+1]&&((c.pos||{})[i+1]||[]).find(q=>q.id===r.pos[i+1]);return{i,tee:gp.tee||null,basket:B&&B.basket||gp.basket||null}};
  const H=D.order.map(spot).filter(s=>s.tee||s.basket),T=D.T.filter(t=>t.from&&t.to);
  const hs=hole==null?H:H.filter(s=>s.i===hole),ts=hole==null?T:T.filter(t=>t.h===hole);
  const pts=[...ts.flatMap(t=>[t.from,t.to]),...hs.flatMap(s=>[s.tee,s.basket].filter(Boolean))];
  if(pts.length<2)return null;
  const o=[sum(pts.map(p=>p[0]))/pts.length,sum(pts.map(p=>p[1]))/pts.length],xy=pts.map(p=>toXY(p,o)),xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]);
  const m=hole==null?80:50,x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,y0=Math.min(...ys)-m,y1=Math.max(...ys)+m;
  let w=Math.max(x1-x0,200),h=Math.max(y1-y0,120);const ratio=Math.max(.6,Math.min(1.05,h/w)); // the picture is never a thin strip and never taller than about a square
  if(h<w*ratio)h=w*ratio;else w=h/ratio;
  const bar=w/360*24; // a strip along the bottom for the scale bar, so it never sits on a tee
  return{o,box:[(x0+x1)/2-w/2,(y0+y1)/2-h/2,w,h+bar],H,T,ts};
}
// One colour per disc when a single player marked throws, otherwise one colour per player
function recapColors(r,D){
  const T=D.T.filter(t=>t.from&&t.to),who=[...new Set(T.map(t=>t.p))],byDisc=who.length===1&&T.some(t=>t.disc);
  const dcol=n=>n?discColor(discBy(n)||{name:n,id:n}):"#cfd8e0",pcol=n=>RCOL[Math.max(0,r.players.findIndex(p=>p.name===n))%4];
  return{byDisc,col:t=>byDisc?dcol(t.disc):pcol(t.p),legend:byDisc?[...new Set(T.map(t=>t.disc||""))].map(n=>[n||"No disc picked",dcol(n)]):who.map(n=>[n,pcol(n)])};
}
const haloOf=col=>/^#[0-9a-f]{6}$/i.test(col)&&isLight(col)?"#082f4e":"#ffffff";
function recapMapSVG(r,D,hole=null){ // every throw of the round (or of one hole) drawn over the aerial photo
  const G=recapGeo(r,D,hole);if(!G)return "";
  const [x0,y0,w,h]=G.box,u=w/360,K=recapColors(r,D),AV=aerialTiles(G.box,G.o,u,0,hole==null?42:20,true),photo=AV.n>0,N=n=>+n.toFixed(1);
  let top="",g=`<rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(h)}" fill="${photo?"#56624a":"#0d4470"}"/>`;
  if(photo)g+=AV.svg+`<rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(h)}" fill="#082f4e" opacity=".26"/>`;
  for(const s of G.H){const on=hole==null||s.i===hole,T=s.tee&&toXY(s.tee,G.o),B=s.basket&&toXY(s.basket,G.o),op=on?1:.4;
    if(T&&B)g+=`<line x1="${N(T[0])}" y1="${N(T[1])}" x2="${N(B[0])}" y2="${N(B[1])}" stroke="#fff" stroke-opacity="${.5*op}" stroke-width="${N(1.5*u)}" stroke-dasharray="${N(4*u)} ${N(4*u)}"/>`;
    if(T)g+=`<rect x="${N(T[0]-5*u)}" y="${N(T[1]-3*u)}" width="${N(10*u)}" height="${N(6*u)}" rx="${N(1.5*u)}" fill="#e3e7ea" stroke="#0B416B" stroke-width="${N(u)}" opacity="${op}"/>`;
    if(B)top+=`<g opacity="${op}" data-rch="${s.i}" style="cursor:pointer"><circle cx="${N(B[0])}" cy="${N(B[1])}" r="${N(7.5*u)}" fill="#fa6e00" stroke="#fff" stroke-width="${N(1.5*u)}"/><text x="${N(B[0])}" y="${N(B[1]+3*u)}" text-anchor="middle" font-size="${N(8.5*u)}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff">${s.i+1}</text><title>Hole ${s.i+1}</title></g>`}
  for(const t of G.ts){const F=toXY(t.from,G.o),Q=toXY(t.to,G.o),col=K.col(t),halo=haloOf(col);
    g+=`<line x1="${N(F[0])}" y1="${N(F[1])}" x2="${N(Q[0])}" y2="${N(Q[1])}" stroke="${halo}" stroke-opacity=".8" stroke-width="${N(4.4*u)}" stroke-linecap="round"/><line x1="${N(F[0])}" y1="${N(F[1])}" x2="${N(Q[0])}" y2="${N(Q[1])}" stroke="${col}" stroke-width="${N(2.4*u)}" stroke-linecap="round"/>`;
    if(!t.made)g+=`<circle cx="${N(Q[0])}" cy="${N(Q[1])}" r="${N((hole==null?3.2:7)*u)}" fill="${col}" stroke="${halo}" stroke-width="${N(u)}"/>`+(hole==null?"":`<text x="${N(Q[0])}" y="${N(Q[1]+3*u)}" text-anchor="middle" font-size="${N(8.5*u)}" font-weight="800" font-family="Montserrat,sans-serif" fill="${halo}">${t.n}</text>`)}
  const sb=w>1500?500:w>700?200:w>320?100:50;
  g+=top+`<g transform="translate(${N(x0+10*u)},${N(y0+h-10*u)})"><rect x="${N(-4*u)}" y="${N(-14*u)}" width="${N(sb+44*u)}" height="${N(19*u)}" rx="${N(4*u)}" fill="#082f4e" opacity=".7"/><line x2="${sb}" stroke="#fff" stroke-width="${N(2.5*u)}"/><text x="${N(sb+5*u)}" y="${N(3.5*u)}" font-size="${N(10*u)}" font-weight="700" fill="#fff">${sb} ft</text></g>`+
    `<g transform="translate(${N(x0+w-16*u)},${N(y0+18*u)})"><circle r="${N(11*u)}" fill="#082f4e" opacity=".7"/><path d="M0 ${N(-7*u)}L${N(4*u)} ${N(5*u)}L0 ${N(2.5*u)}L${N(-4*u)} ${N(5*u)}Z" fill="#fff"/></g>`;
  if(photo)g+=`<text x="${N(x0+w-6*u)}" y="${N(y0+h-6*u)}" text-anchor="end" font-size="${N(8.5*u)}" fill="#fff" opacity=".85">Imagery: USGS</text>`;
  return `<svg viewBox="${N(x0)} ${N(y0)} ${N(w)} ${N(h)}" class="rcmap" data-photo="${photo?AV.n:0}" role="img" aria-label="${hole==null?"Map of every throw this round":"Map of the throws on hole "+(hole+1)}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`;
}
// One throw in words
function throwLine(t){
  const d=t.disc?`<b>${esc(t.disc)}</b> · `:"";
  if(t.kind==="putt")return `${d}putt${t.before!=null?` from ${t.before}′`:""}${t.circle?` (${esc(t.circle)})`:""} · ${t.made?"in ✓":"missed"}`;
  return `${d}${t.kind==="drive"?"drive":"approach"}${t.ft?` ${t.ft}′`:""}${t.made?" · in the basket ✓":t.left!=null?` · ${t.left}′ to go`:""}${!t.made&&t.side!=null&&Math.abs(t.side)>=6?` · ${Math.abs(t.side)}′ ${t.side<0?"left":"right"} of the line`:""}`;
}
let recapRound=null,recapHole=null;
function paintRecapMap(){ // the map, the hole buttons under it and the throw-by-throw list for the hole that is picked
  const r=recapRound,box=$("rcmap");if(!r||!box)return;
  const D=recapData(r),{pars,P,T}=D;let pic=recapMapSVG(r,D,recapHole);
  if(!pic&&recapHole!=null){recapHole=null;pic=recapMapSVG(r,D,null)} // a hole with nothing to draw: stay on the whole round
  if(box._pic!==pic){box.innerHTML=pic;box._pic=pic}
  $("rcholes").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.rch===(recapHole==null?"all":String(recapHole)))));
  const i=recapHole,out=$("rchole");
  if(i==null){out.innerHTML=`Tap a hole number to zoom in and read it throw by throw.`;return}
  const gp=(COURSES[r.course]||{gps:{}}).gps[i+1]||{},ft=gp.tee&&gp.basket?feet(gp.tee,gp.basket):0;
  out.innerHTML=`<b>Hole ${i+1}</b> · par ${pars[i]}${ft?` · ${ft}′ tee to basket`:""}`+P.map(p=>{const L=T.filter(t=>t.p===p.name&&t.h===i).sort((a,b)=>a.n-b.n),s=p.scores[i];
    return `<div class="who" style="color:${RCOL[p.j%4]}">${esc(p.name)}${s?`: ${s} (${scoreWord(s-pars[i])})`:""}</div>`+(L.length?`<ol>${L.map(t=>`<li>${throwLine(t)}</li>`).join("")}</ol>`:`<div class="rcsub" style="margin:2px 0 0">No throws marked on this hole.</div>`)}).join("");
}
// A player's round in numbers
function recapNumbers(D,p){
  const {order,pars,T}=D,L=T.filter(t=>t.p===p.name),ok=t=>t.acc==null||t.acc<=50,mix={e:0,b:0,p:0,o:0,d:0};
  let run=0,best=0;for(const i of order){const s=p.scores[i];if(!s){run=0;continue}const d=s-pars[i];mix[s===1||d<=-2?"e":d===-1?"b":d===0?"p":d===1?"o":"d"]++;run=d<=0?run+1:0;best=Math.max(best,run)}
  const dr=L.filter(t=>t.kind==="drive"&&t.ft>0&&ok(t)).map(t=>t.ft),pu=L.filter(t=>t.kind==="putt"),c=k=>{const a=pu.filter(t=>t.circle===k);return[a.filter(t=>t.made).length,a.length]},lp=pu.filter(t=>t.made&&t.before>0).sort((a,b)=>b.before-a.before)[0];
  return{mix,streak:best,throws:L.length,drives:dr.length,driveAvg:dr.length?sum(dr)/dr.length:null,driveMax:dr.length?Math.max(...dr):null,c1:c("C1"),c2:c("C2"),longPutt:lp?lp.before:null,reg:regStats(L),thrown:sum(L.filter(t=>!t.made&&ok(t)).map(t=>t.ft||0))};
}
const MIXK=[["e","#3FA7DD","eagle or better","eagles or better"],["b","#72AE5A","birdie","birdies"],["p","rgba(255,255,255,.3)","par","pars"],["o","#fa6e00","bogey","bogeys"],["d","#dc3c3d","double or worse","doubles or worse"]];
function numRows(N){ // [label, value, small print] for every number that has something behind it
  const pct=(a,b)=>Math.round(100*a/b)+"%",R=N.reg,out=[];
  if(N.driveMax!=null)out.push(["Longest drive",N.driveMax+"′",""],["Average drive",Math.round(N.driveAvg)+"′",`${N.drives} drive${N.drives>1?"s":""} measured`]);
  if(N.c1[1])out.push(["Circle 1 putting",pct(...N.c1),`${N.c1[0]} of ${N.c1[1]} inside 33′`]);
  if(N.c2[1])out.push(["Circle 2 putting",pct(...N.c2),`${N.c2[0]} of ${N.c2[1]} from 33′ to 66′`]);
  if(N.longPutt!=null)out.push(["Longest putt made",N.longPutt+"′",""]);
  if(R.lined)out.push(["Drives on line",pct(R.online,R.lined),`${R.online} of ${R.lined} within 30′ of the line`]);
  if(R.holes)out.push(["Circle 1 in regulation",pct(R.c1r,R.holes),`${R.c1r} of ${R.holes} holes with a putt for birdie`]);
  if(R.parked)out.push(["Parked",String(R.parked),`drive${R.parked>1?"s":""} inside 11′`]);
  if(R.scrN)out.push(["Scramble",pct(R.scr,R.scrN),`par or better on ${R.scr} of ${R.scrN} after missing circle 1`]);
  if(N.streak>=3)out.push(["Best streak",N.streak+" holes","in a row at par or better"]);
  if(N.thrown>0)out.push(["Distance thrown",N.thrown>=5280?(N.thrown/5280).toFixed(2)+" mi":Math.round(N.thrown).toLocaleString()+"′",`${N.throws} throws marked`]);
  return out;
}
function recapNumbersHTML(D){
  const NS=D.P.map(p=>recapNumbers(D,p));
  if(D.P.length===1){const N=NS[0],tot=sum(Object.values(N.mix))||1,rows=numRows(N);
    return `<div class="rcmix" role="img" aria-label="Score mix">${MIXK.map(([k,col])=>N.mix[k]?`<i style="flex:${N.mix[k]} 0 0;background:${col}"></i>`:"").join("")}</div>`+
      `<div class="rcmixl">${MIXK.filter(([k])=>N.mix[k]).map(([k,col,one,many])=>`<span><b style="color:${k==="p"?"#fff":col}">${N.mix[k]}</b> ${N.mix[k]===1?one:many}</span>`).join("")}</div>`+
      (rows.length?`<div class="awards nums">${rows.map(([l,v,s])=>`<div class="aw"><small>${esc(l)}</small><b>${esc(v)}</b>${s?`<span>${esc(s)}</span>`:""}</div>`).join("")}</div>`:"");}
  // more than one player: a small table, one column each
  const labels=[...new Set(NS.flatMap(N=>numRows(N).map(x=>x[0])))],val=(N,l)=>{const x=numRows(N).find(y=>y[0]===l);return x?x[1]:"–"};
  const rows=[["Birdies or better",N=>N.mix.e+N.mix.b],["Pars",N=>N.mix.p],["Bogeys",N=>N.mix.o],["Doubles or worse",N=>N.mix.d],...labels.map(l=>[l,N=>val(N,l)])];
  return `<div class="rcnt" style="grid-template-columns:minmax(120px,1.5fr) repeat(${D.P.length},minmax(0,1fr))"><span></span>${D.P.map(p=>`<span class="h" style="color:${RCOL[p.j%4]}">${esc(p.name)}</span>`).join("")}`+
    rows.map(([l,f])=>`<span>${esc(l)}</span>${NS.map(N=>`<span class="v num">${esc(String(f(N)))}</span>`).join("")}`).join("")+`</div>`;
}
// The discs thrown this round: how far each one went, against that disc's usual, and where it finished
function recapDiscRows(r,D,p){
  const mine=D.T.filter(t=>t.p===p.name&&t.disc);if(!mine.length)return{rows:[],mine};
  const usual=Object.fromEntries(discStats(throwsPlus().filter(t=>t.p===p.name&&t.round!==r.id&&t.disc)).map(x=>[x.name,x]));
  const rows=discStats(mine).map(x=>{const u=usual[x.name],diff=u&&u.flights>=3&&u.avg!=null&&x.avg!=null?Math.round(x.avg-u.avg):null;
    return{...x,d:x.disc||{name:x.name,id:x.name},diff,words:[x.flights?`${x.flights} throw${x.flights>1?"s":""}`:"",x.avg!=null?`avg ${Math.round(x.avg)}′`:"",x.max!=null&&x.flights>1?`longest ${x.max}′`:"",diff!=null&&Math.abs(diff)>=5?`${Math.abs(diff)}′ ${diff>0?"longer":"shorter"} than usual`:"",x.side!=null?driftWord(x.side):"",x.putts?`putts ${x.made} of ${x.putts}`:""].filter(Boolean)}});
  return{rows,mine};
}
function recapDiscsHTML(r,D){
  let h="";
  for(const p of D.P){const {rows,mine}=recapDiscRows(r,D,p);if(!rows.length)continue;const mx=Math.max(1,...rows.map(x=>x.max||0));
    h+=(D.P.length>1?`<div class="rcwho" style="color:${RCOL[p.j%4]}">${esc(p.name)}</div>`:"")+rows.map(x=>`<div class="rcdisc"><span class="dpic">${discSVG(x.d,{small:true})}</span><div><b>${esc(x.name)}</b>${x.d.type?` <small>${esc(x.d.type)}</small>`:""}${flNums(x.d)?` <small class="num">${esc(flNums(x.d))}</small>`:""}`+
      (x.avg!=null?`<span class="bar"><i style="width:${x.avg/mx*100}%;background:${discColor(x.d)}"></i><i class="mx" style="left:calc(${x.max/mx*100}% - 2px)"></i></span>`:"")+`<small>${esc(x.words.join(" · "))}</small></div></div>`).join("");
    if(mine.some(t=>t.side!=null&&t.kind!=="putt"&&t.ft>0))h+=`<div class="rcflight">${flightSVG(rows,mine,360,250)}</div><div class="rcsub" style="margin-top:6px">Each dot is where a throw landed, seen from the tee: left or right of the line to the basket, and how far. The dashed curve is the flight the numbers on the disc predict.</div>`}
  return h;
}
function recapAwards(r,D){
  const {T,P,pars,order}=D,A=[],ok=t=>t.acc==null||t.acc<=50;
  const dr=T.filter(t=>t.kind==="drive"&&t.ft>0&&ok(t)).sort((a,b)=>b.ft-a.ft)[0];
  if(dr)A.push(["🚀","Longest drive",`${dr.ft}′`,`${dr.p} on #${dr.h+1}${dr.disc?" · "+dr.disc:""}`]);
  const ap=T.filter(t=>t.kind!=="putt"&&t.left!=null&&t.left>0&&ok(t)).sort((a,b)=>a.left-b.left)[0];
  if(ap)A.push(["🎯","Closest to the pin",`${ap.left}′`,`${ap.p} on #${ap.h+1}${ap.disc?" · "+ap.disc:""}`]);
  let best=null,worst=null;for(const p of P)for(const i of order){const d=(p.scores[i]||0)-pars[i];if(!p.scores[i])continue;if(!best||d<best.d)best={p,i,d};if(!worst||d>worst.d)worst={p,i,d}}
  if(best&&best.d<0)A.push([best.p.scores[best.i]===1?"🏆":"🐦",best.p.scores[best.i]===1?"ACE!":"Best hole",scoreWord(best.d)[0].toUpperCase()+scoreWord(best.d).slice(1),`${best.p.name} on #${best.i+1}`]);
  const birds=P.map(p=>[p,order.filter(i=>p.scores[i]&&p.scores[i]<pars[i]).length]).sort((a,b)=>b[1]-a[1]);
  if(birds[0]&&birds[0][1]>1)A.push(["🐦","Birdie machine",`${birds[0][1]} birdies`,birds[0][0].name]);
  const lp=T.filter(t=>t.kind==="putt"&&t.made&&t.before>=15).sort((a,b)=>b.before-a.before)[0];
  if(lp)A.push(["🧲","Longest putt",`${lp.before}′`,`${lp.p} on #${lp.h+1}${lp.disc?" · "+lp.disc:""}`]);
  const pu=P.map(p=>{const L=T.filter(t=>t.p===p.name&&t.kind==="putt"&&t.circle==="C1");return[p,L.filter(t=>t.made).length,L.length]}).filter(x=>x[2]>=2).sort((a,b)=>b[1]/b[2]-a[1]/a[2])[0];
  if(pu)A.push(["🥏","Best putter",`${Math.round(100*pu[1]/pu[2])}% C1`,`${pu[0].name} · ${pu[1]} of ${pu[2]}`]);
  // the longest run of holes at par or better
  let hot=null;for(const p of P){let run=[];for(const i of order){const s=p.scores[i];if(s&&s<=pars[i])run.push(i);else run=[];if(run.length>=3&&(!hot||run.length>hot.n))hot={p,n:run.length,a:run[0],b:i}}}
  if(hot)A.push(["🔥","Hot streak",`${hot.n} holes`,`${hot.p.name} · par or better, #${hot.a+1} to #${hot.b+1}`]);
  const use={};for(const t of T)if(t.disc)use[t.p+"|"+t.disc]=(use[t.p+"|"+t.disc]||0)+1;
  const wh=Object.entries(use).sort((a,b)=>b[1]-a[1])[0];
  if(wh&&wh[1]>=3)A.push(["🎒","Workhorse disc",wh[0].split("|")[1],`${wh[1]} throws${P.length>1?" · "+wh[0].split("|")[0]:""}`]);
  if(P.length>1){const sd=P.map(p=>{const v=order.map(i=>(p.scores[i]||0)-pars[i]),m=sum(v)/v.length;return[p,Math.sqrt(sum(v.map(x=>(x-m)**2))/v.length)]}).sort((a,b)=>a[1]-b[1])[0];
    A.push(["🧊","Steady hands",`±${sd[1].toFixed(1)}`,`${sd[0].name}, steadiest hole to hole`])}
  if(worst&&worst.d>0)A.push(["😬","The one that got away",`${worst.p.scores[worst.i]} on a par ${pars[worst.i]}`,`${worst.p.name} on #${worst.i+1}`]);
  const miles=sum(T.filter(t=>!t.made&&ok(t)).map(t=>t.ft||0));if(miles>0)A.push(["📏","Distance thrown",miles>=5280?(miles/5280).toFixed(2)+" mi":Math.round(miles).toLocaleString()+"′",P.length>1?`by the whole group`:`${T.length} throws marked`]);
  return A;
}
function openRecap(r){
  recapRound=r;recapHole=null;const D=recapData(r),{P,order,pars,T}=D,sorted=P.slice().sort((a,b)=>a.tot-b.tot),c=COURSES[r.course];
  const tie=P.length>1&&sorted[0].tot===sorted[1].tot,win=sorted[0];
  const pb=P.length===1&&rounds.filter(x=>x!==r&&x.course===r.course&&layoutKey(x)===layoutKey(r)).every(x=>{const q=x.players.find(y=>y.name===win.name);return !q||relOf(x,q)>win.rel});
  let h=`<div class="rcsub">${esc(r.courseName||c&&c.name||"")} · ${esc(r.date)} · ${order.length} holes${r.level==="adv"?" · Advanced":""}</div>`;
  h+=`<div class="win"><small>${P.length>1?(tie?"🤝 Tie":"🏆 Winner"):pb?"🏆 Personal best":"Your round"}</small><b>${tie?esc(sorted.filter(p=>p.tot===win.tot).map(p=>p.name).join(" & ")):esc(win.name)} ${fmt(win.rel)}</b><span>${win.tot} strokes${P.length>1&&!tie?` · won by ${sorted[1].tot-win.tot}`:""}</span></div>`;
  h+=`<h3>Scorecard</h3>`+sorted.map(p=>`<div class="prow" style="--pc:${RCOL[p.j%4]}"><span class="nm">${esc(p.name)}</span><span class="strip">${order.map(i=>{const d=(p.scores[i]||0)-pars[i];return `<i style="background:${scoreCol(d)}" title="#${i+1}: ${p.scores[i]} (${scoreWord(d)})">${p.scores[i]||""}</i>`}).join("")}</span><span class="tot">${fmt(p.rel)}<small>${p.tot}</small></span></div>`).join("")+
    `<div class="rcsub" style="margin-top:6px"><span style="color:#3FA7DD">■</span> eagle+ <span style="color:#72AE5A">■</span> birdie <span style="opacity:.5">■</span> par <span style="color:#fa6e00">■</span> bogey <span style="color:#dc3c3d">■</span> double+</div>`;
  h+=`<h3>By the numbers</h3><div id="rcnums">${recapNumbersHTML(D)}</div>`;
  if(r.ghost){const G=r.ghost,lines=P.map(p=>{let me=0,gh=0,n=0;D.order.forEach(i=>{if(p.scores[i]&&G.sc[i]){me+=p.scores[i]-pars[i];gh+=G.sc[i]-(G.par[i]||pars[i]);n++}});return{p,d:me-gh,n,gh}});
    h+=`<h3>⚔️ Challenge vs ${esc(G.n)}'s ghost</h3>`+lines.map(l=>`<div class="prow" style="--pc:${RCOL[l.p.j%4]}"><span class="nm">${esc(l.p.name)}</span><span>${l.d<0?`🏆 beat ${esc(G.n)} by ${-l.d}`:l.d>0?`${esc(G.n)} wins by ${l.d}`:"🤝 tied"}${(()=>{const S=stakeOf(G.sk);if(!S||S[0]==="brag"||!l.d)return "";
      if(S[0]==="disc")return l.d<0?`<br><b>🥏 ${esc(l.p.name)} wins ${esc(G.n)}'s ${esc(S[3])}!</b>`:`<br><b>🥏 ${esc(G.n)} keeps the ${esc(S[3])}.</b>`;
      const who=l.d<0?G.n:l.p.name,what=S[2].replace(/^Loser buys /,"");return `<br><b>${S[1]} ${esc(who)} buys ${esc(what)}!</b>`})()}</span><span class="tot">${fmt(l.gh)}<small>ghost</small></span></div>`).join("")+
      `<div class="rcsub" style="margin-top:6px">Compared against par on the ${lines[0]?lines[0].n:0} holes you both played${G.d?` (${esc(G.d)})`:""}. Tap ⚔️ Challenge to send your score back.</div>`}
  const GS=gameState(r.players,pars,order,r.game);
  if(GS)h+=`<h3>🎲 ${GS.title}</h3><div class="prow" style="display:block"><div>${GS.line}</div>${GS.sub?`<div class="rcsub">${GS.sub}</div>`:""}</div>`;
  // the map: every marked throw over the aerial photo, with a button for each hole
  const hasMap=T.some(t=>t.from&&t.to)&&!!recapGeo(r,D);
  if(hasMap){const K=recapColors(r,D),withT=new Set(T.filter(t=>t.from&&t.to).map(t=>t.h));
    h+=`<h3>Every throw, on the map</h3><div class="rcmapbox" id="rcmap"></div>`+
      `<div class="rclegend">${K.legend.map(([n,col])=>`<span><i style="background:${col}"></i>${esc(n)}</span>`).join("")}<span><i style="background:#fa6e00"></i>basket</span></div>`+
      `<div class="rcholes" id="rcholes" role="group" aria-label="Zoom the map to a hole"><button type="button" data-rch="all" aria-pressed="true">Whole round</button>${order.filter(i=>withT.has(i)).map(i=>`<button type="button" data-rch="${i}" aria-pressed="false" aria-label="Hole ${i+1}">${i+1}</button>`).join("")}</div><div class="rchole" id="rchole"></div>`}
  const DH=recapDiscsHTML(r,D);if(DH)h+=`<h3>Discs this round</h3>${DH}`;
  h+=`<h3>${P.length>1?"The race":"How the round went"}</h3>${raceSVG(r,D)}`;
  const RF=roundFacts(r);if(RF.length)h+=`<h3>Round facts</h3><div class="awards">${RF.map(([e,v,l])=>`<div class="aw"><span class="e">${e}</span><small>${esc(l)}</small><b>${esc(v)}</b></div>`).join("")}</div>`;
  const A=recapAwards(r,D);if(A.length)h+=`<h3>Awards</h3><div class="awards">${A.map(([e,l,v,s])=>`<div class="aw"><span class="e">${e}</span><small>${esc(l)}</small><b>${esc(v)}</b><span>${esc(s)}</span></div>`).join("")}</div>`;
  // strokes gained by player for this round, against everyone's history
  const withT=P.filter(p=>T.some(t=>t.p===p.name));
  if(withT.length&&allThrows().length>=25){const E=sgModel(allThrows()),cats=["Driving","Approach","C1 putting","C2 putting"];
    h+=`<h3>Strokes gained this round</h3><div class="sgt"><div><span></span>${cats.map(c=>`<span style="font-weight:500;opacity:.75;font-size:11px">${c}</span>`).join("")}</div>`+
      withT.map(p=>{const g=strokesGained(T.filter(t=>t.p===p.name),E);return `<div><b style="color:${RCOL[p.j%4]}">${esc(p.name)}</b>${cats.map(c=>{const v=g[c]?g[c].sum:null;return `<span style="background:${v==null?"transparent":v>=0?"rgba(114,174,90,.35)":"rgba(220,60,61,.35)"}">${v==null?"–":(v>0?"+":"")+v.toFixed(1)}</span>`}).join("")}</div>`}).join("")+`</div><div class="rcsub" style="margin-top:4px">Green = better than usual, red = worse. Compared with all the throws on this phone.</div>`}
  if(!T.length)h+=`<div class="rcsub" style="margin-top:16px">Tip: mark throws next round (▶ Play mode) to unlock the throw map on an aerial photo, how far each disc flew, putting numbers and strokes gained.</div>`;
  h+=`<div class="rcsub" style="margin-top:18px">💡 Something you wish this recap showed? <a href="#" data-openideas style="color:#8fd27a">Tell me</a> and I'll try to add it.</div>`;
  h+=`<button type="button" class="rcdel" data-rcdel>🗑 Delete this round</button>`;
  $("rcbody").innerHTML=h+`<div style="height:10px"></div>`;
  if(hasMap)paintRecapMap();
  if(!$("recap").open)$("recap").showModal();$("recap").scrollTop=0;
}
$("rcclose").onclick=$("rcdone").onclick=()=>$("recap").close();
$("rcbody").addEventListener("click",e=>{
  const hb=e.target.closest("[data-rch]");
  if(hb&&$("rcmap")){const v=hb.dataset.rch;recapHole=v==="all"||String(recapHole)===v?null:+v;paintRecapMap();
    const cur=$("rcholes").querySelector('[aria-pressed="true"]');if(cur&&hb.closest("svg"))cur.scrollIntoView({block:"nearest",inline:"center"});return}
  const del=e.target.closest("[data-rcdel]");if(!del||!recapRound)return;
  if(del.dataset.arm!=="1"){del.dataset.arm="1";del.textContent="Tap again to delete this round";setTimeout(()=>{if(del.isConnected){del.dataset.arm="";del.textContent="🗑 Delete this round"}},3500);return}
  const id=recapRound.id;$("recap").close();deleteRound(id,$("rndd").open?$("rndd"):null);
});
// ---------- Share recap: one tall picture that carries the whole round ----------
// It is drawn section by section, top to bottom, and then cut off right under the last section,
// so a round with a lot of data makes a long picture and a score-only round a short one. Never an empty half.
async function discDot(g,d,cx,cy,R){ // a disc seen from above: its photo if it has one, otherwise its colour
  const c=discColor(d),hex=/^#[0-9a-f]{6}$/i.test(c)?c:"#1F78B4",ph=discPhotos[d.id];
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle=shade(hex,-.3);g.fill();
  let drawn=false;
  if(ph)try{const im=await loadImg(ph),m=Math.min(im.width,im.height);g.save();g.beginPath();g.arc(cx,cy,R*.94,0,7);g.clip();g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,cx-R,cy-R,2*R,2*R);g.restore();drawn=true}catch{}
  if(!drawn){const gr=g.createRadialGradient(cx-R*.25,cy-R*.35,R*.1,cx,cy,R);gr.addColorStop(0,shade(hex,.35));gr.addColorStop(.7,hex);gr.addColorStop(1,shade(hex,-.2));
    g.beginPath();g.arc(cx,cy,R*.9,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=isLight(hex)?"rgba(11,65,107,.22)":"rgba(255,255,255,.22)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,R*.62,0,7);g.stroke()}
  g.restore();
}
async function recapMapCanvas(g,r,D,x,y,w,say){ // the throw map, drawn straight onto the picture. Returns its height (0 = nothing to draw).
  const G=recapGeo(r,D,null);if(!G||!G.ts.length)return 0;
  const [bx,by,bw,bh]=G.box,h=Math.round(w*bh/bw),k=w/bw,X=p=>x+(p[0]-bx)*k,Y=p=>y+(p[1]-by)*k,K=recapColors(r,D);
  await tilesFor(G.box,G.o,42,say);const AV=aerialTiles(G.box,G.o,bw/360,0,42,true);
  g.save();g.beginPath();g.roundRect(x,y,w,h,26);g.clip();g.fillStyle="#0d4470";g.fillRect(x,y,w,h);
  let n=0;for(const t of AV.list){if(!t.safe)continue;try{const im=await loadImg(t.url);g.drawImage(im,x+(t.x-bx)*k,y+(t.y-by)*k,t.w*k+1,t.h*k+1);n++}catch{}}
  if(n){g.fillStyle="rgba(8,47,78,.26)";g.fillRect(x,y,w,h)}
  g.lineCap="round";
  for(const s of G.H){const T=s.tee&&toXY(s.tee,G.o),B=s.basket&&toXY(s.basket,G.o);
    if(T&&B){g.setLineDash([10,10]);g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=3;g.beginPath();g.moveTo(X(T),Y(T));g.lineTo(X(B),Y(B));g.stroke();g.setLineDash([])}
    if(T){g.fillStyle="#e3e7ea";g.strokeStyle="#0B416B";g.lineWidth=2;g.beginPath();g.roundRect(X(T)-12,Y(T)-7,24,14,3);g.fill();g.stroke()}}
  for(const t of G.ts){const F=toXY(t.from,G.o),Q=toXY(t.to,G.o),col=K.col(t),halo=haloOf(col);
    g.globalAlpha=.8;g.strokeStyle=halo;g.lineWidth=10;g.beginPath();g.moveTo(X(F),Y(F));g.lineTo(X(Q),Y(Q));g.stroke();g.globalAlpha=1;
    g.strokeStyle=col;g.lineWidth=5.5;g.beginPath();g.moveTo(X(F),Y(F));g.lineTo(X(Q),Y(Q));g.stroke();
    if(!t.made){g.fillStyle=col;g.strokeStyle=halo;g.lineWidth=2;g.beginPath();g.arc(X(Q),Y(Q),7.5,0,7);g.fill();g.stroke()}}
  for(const s of G.H){if(!s.basket)continue;const B=toXY(s.basket,G.o);g.fillStyle="#fa6e00";g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.arc(X(B),Y(B),17,0,7);g.fill();g.stroke();
    g.fillStyle="#fff";g.font="800 19px Montserrat, sans-serif";g.textAlign="center";g.fillText(String(s.i+1),X(B),Y(B)+7)}
  g.textAlign="left";
  if(n){g.font="500 18px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.85)";g.textAlign="right";g.fillText("Imagery: USGS",x+w-14,y+h-14);g.textAlign="left"}
  g.restore();return h;
}
async function recapPicture(r,say){
  const D=recapData(r),{P,order,pars,T}=D,sorted=P.slice().sort((a,b)=>a.tot-b.tot),W=1080,M=70,IW=W-2*M;
  const cv=document.createElement("canvas");cv.width=W;cv.height=5200;const g=cv.getContext("2d");
  await document.fonts.load("800 40px Montserrat").catch(()=>{});
  const SYS="system-ui, sans-serif",MONT="Montserrat, sans-serif",DIM="rgba(255,255,255,.72)";
  const txt=(s,x,y,font,col,align="left",maxW=0)=>{g.font=font;g.fillStyle=col;g.textAlign=align;s=String(s);if(maxW)while(s.length>2&&g.measureText(s).width>maxW)s=s.slice(0,-2).trimEnd()+"…";g.fillText(s,x,y);g.textAlign="left"};
  const box=(x,y,w,h,rad,fill)=>{g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,rad);g.fill()};
  const head=(s,y)=>txt(s.toUpperCase(),M,y,`700 26px ${SYS}`,DIM);
  // ---- header ----
  txt("Chain",M,120,`800 56px ${MONT}`,"#fff");txt("Gang",M+g.measureText("Chain ").width,120,`800 56px ${MONT}`,"#72AE5A");
  txt(`Round recap · ${r.courseName||""}`,M,170,`500 30px ${SYS}`,DIM,"left",IW);txt(`${r.date} · ${order.length} holes${T.length?` · ${T.length} throws tracked`:""}`,M,212,`500 30px ${SYS}`,DIM);
  // ---- winner ----
  const tie=P.length>1&&sorted[0].tot===sorted[1].tot,w0=sorted[0];
  {const wg=g.createLinearGradient(M,250,W-M,250);wg.addColorStop(0,"rgba(255,215,106,.32)");wg.addColorStop(1,"rgba(242,169,59,.12)");g.fillStyle=wg;g.beginPath();g.roundRect(M,250,IW,170,28);g.fill();g.strokeStyle="#F2A93B";g.lineWidth=4;g.stroke();
    txt(P.length>1?(tie?"🤝 TIE":"🏆 WINNER"):"🏁 FINAL",M+34,300,`700 26px ${SYS}`,"#FFD76A");
    txt(`${tie?sorted.filter(p=>p.tot===w0.tot).map(p=>p.name).join(" & "):w0.name}  ${fmt(w0.rel)}`,M+34,380,`800 70px ${MONT}`,"#fff","left",IW-260);
    txt(`${w0.tot} strokes`,W-M-34,380,`600 34px ${SYS}`,"rgba(255,255,255,.85)","right")}
  let y=470;
  // ---- scorecard: one strip per player, the score written in each box ----
  for(const p of sorted){txt(p.name,M,y+30,`700 34px ${SYS}`,RCOL[p.j%4],"left",IW-330);txt(`${fmt(p.rel)} (${p.tot})`,W-M,y+32,`800 40px ${MONT}`,"#fff","right");
    const gap=order.length>24?3:5,sw=Math.min(50,(IW-gap*(order.length-1))/order.length),fs=Math.round(Math.min(26,sw*.62));
    order.forEach((i,k)=>{const d=(p.scores[i]||0)-pars[i],x=M+k*(sw+gap);box(x,y+52,sw,48,7,scoreCol(d));if(p.scores[i])txt(p.scores[i],x+sw/2,y+52+24+fs*.36,`800 ${fs}px ${MONT}`,d===0?"#fff":"#082f4e","center")});y+=132}
  y+=18;
  // ---- by the numbers ----
  const NS=P.map(p=>recapNumbers(D,p));
  head("By the numbers",y+26);y+=46;
  if(P.length===1){const N=NS[0],K=MIXK.filter(([k])=>N.mix[k]),cw=(IW-12*(K.length-1))/Math.max(1,K.length);
    K.forEach(([k,col,one,many],q)=>{const x=M+q*(cw+12);box(x,y,cw,104,20,"rgba(255,255,255,.08)");box(x,y,cw,10,5,col);
      txt(N.mix[k],x+cw/2,y+64,`800 48px ${MONT}`,"#fff","center");txt(N.mix[k]===1?one:many,x+cw/2,y+92,`600 20px ${SYS}`,DIM,"center",cw-12)});
    if(K.length)y+=122;
    const rows=numRows(N).slice(0,T.length?6:3),tw=(IW-2*14)/3;
    rows.forEach(([l,v,s],q)=>{const x=M+(q%3)*(tw+14),yy=y+Math.floor(q/3)*134;box(x,yy,tw,120,20,"rgba(255,255,255,.08)");
      txt(l.toUpperCase(),x+18,yy+34,`600 19px ${SYS}`,DIM,"left",tw-30);txt(v,x+18,yy+80,`800 44px ${MONT}`,"#fff","left",tw-30);if(s)txt(s,x+18,yy+106,`500 18px ${SYS}`,"rgba(255,255,255,.8)","left",tw-30)});
    y+=Math.ceil(rows.length/3)*134+8}
  else{const labels=[...new Set(NS.flatMap(N=>numRows(N).map(x=>x[0])))].slice(0,5),val=(N,l)=>{const x=numRows(N).find(q=>q[0]===l);return x?x[1]:"–"};
    const rows=[["Birdies or better",N=>N.mix.e+N.mix.b],["Pars",N=>N.mix.p],["Bogeys or worse",N=>N.mix.o+N.mix.d],...labels.map(l=>[l,N=>val(N,l)])],c0=330,cw=(IW-c0)/P.length;
    P.forEach((p,q)=>txt(p.name,M+c0+q*cw+cw/2,y+30,`800 28px ${MONT}`,RCOL[p.j%4],"center",cw-10));y+=46;
    rows.forEach(([l,f],k)=>{if(k%2===0)box(M,y,IW,50,10,"rgba(255,255,255,.06)");txt(l,M+16,y+34,`500 26px ${SYS}`,"rgba(255,255,255,.85)","left",c0-20);
      NS.forEach((N,q)=>txt(f(N),M+c0+q*cw+cw/2,y+35,`800 28px ${MONT}`,"#fff","center",cw-10));y+=50});y+=18}
  // ---- every throw on the aerial photo ----
  {const mh=await recapMapCanvas(g,r,D,M,y+46,IW,say);
    if(mh){head("Every throw, on the map",y+26);y+=46+mh+14;
      const K=recapColors(r,D);let x=M;for(const [n,col] of [...K.legend.slice(0,7),["basket","#fa6e00"]]){g.font=`600 22px ${SYS}`;const tw=g.measureText(n).width+44;if(x+tw>W-M){x=M;y+=34}
        g.fillStyle=col;g.beginPath();g.arc(x+9,y+12,9,0,7);g.fill();g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=1.5;g.stroke();txt(n,x+26,y+20,`600 22px ${SYS}`,"rgba(255,255,255,.88)");x+=tw}
      y+=52}}
  // ---- the discs ----
  {const all=P.flatMap(p=>recapDiscRows(r,D,p).rows.map(x=>({...x,who:p.name}))).sort((a,b)=>(b.avg??-1)-(a.avg??-1)).slice(0,4); // longest flyers first, the putter last
    if(all.length){head("Discs this round",y+26);y+=46;
      for(const x of all){box(M,y,IW,96,20,"rgba(255,255,255,.08)");await discDot(g,x.d,M+52,y+48,36);
        const big=x.avg!=null?Math.round(x.avg)+"′":x.putts?`${x.made}/${x.putts}`:"";
        txt(x.name+(P.length>1?` · ${x.who}`:""),M+104,y+42,`800 30px ${MONT}`,"#fff","left",IW-330);
        txt(x.words.filter(s=>!/^avg /.test(s)).join(" · "),M+104,y+76,`500 21px ${SYS}`,"rgba(255,255,255,.82)","left",IW-330);
        if(big){txt(big,W-M-20,y+52,`800 44px ${MONT}`,"#fff","right");txt(x.avg!=null?"average":"putts made",W-M-20,y+78,`600 18px ${SYS}`,DIM,"right")}
        y+=106}
      y+=12}}
  // ---- the race ----
  {const rh=P.length>1?300:240,svgTxt=raceSVG(r,D,IW,rh,2.2).replace("<svg ",`<svg xmlns="http://www.w3.org/2000/svg" width="${IW}" height="${rh}" `),u=URL.createObjectURL(new Blob([svgTxt],{type:"image/svg+xml"}));
    head(P.length>1?"The race":"How the round went",y+26);try{g.drawImage(await loadImg(u),M,y+44,IW,rh)}catch{}URL.revokeObjectURL(u);y+=44+rh+26}
  // ---- awards ----
  {const told=P.length===1?["Longest drive","Longest putt","Distance thrown"]:[]; // already in "By the numbers" above
    const A=recapAwards(r,D).filter(a=>!told.includes(a[1])).slice(0,T.length?4:6);
    if(A.length){head("Awards",y+26);y+=46;
      A.forEach(([e,l,v,s2],k)=>{const x=M+(k%2)*480,yy=y+Math.floor(k/2)*170;box(x,yy,460,154,24,"rgba(255,255,255,.08)");
        txt(e,x+22,yy+62,`44px ${SYS}`,"#fff");txt(l.toUpperCase(),x+90,yy+44,`600 21px ${SYS}`,DIM,"left",350);txt(v,x+90,yy+92,`800 40px ${MONT}`,"#fff","left",350);txt(s2,x+90,yy+128,`500 23px ${SYS}`,"rgba(255,255,255,.8)","left",350)});
      y+=Math.ceil(A.length/2)*170+10}}
  // ---- footer: scan to try it ----
  {const fh=210;box(M,y,IW,fh,28,"rgba(255,255,255,.1)");
    let qr=false;try{await loadScript("lib/qrcode.js");const q=qrcode(0,"M");q.addData(APP_URL);q.make();const n=q.getModuleCount(),px=Math.floor(150/n),s=px*n,qx=M+30+Math.round((158-s)/2),qy=y+26+Math.round((158-s)/2);
      box(M+24,y+20,170,170,16,"#fff");g.fillStyle="#0B416B";for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b))g.fillRect(qx+b*px,qy+a*px,px,px);qr=true}catch{}
    const tx=qr?M+224:M+30;
    txt("Track your own round",tx,y+62,`800 38px ${MONT}`,"#fff","left",W-M-tx-20);txt("Free scorecard that maps every throw.",tx,y+102,`500 25px ${SYS}`,"rgba(255,255,255,.85)","left",W-M-tx-20);
    txt(APP_NAME,tx,y+146,`700 28px ${SYS}`,"#8fd27a","left",W-M-tx-20);txt("Powered by DANalytics",tx,y+184,`700 22px ${MONT}`,DIM);y+=fh+50}
  // ---- cut to length, and paint the background behind everything ----
  const H=Math.min(cv.height,Math.round(y)),out=document.createElement("canvas");out.width=W;out.height=H;const o=out.getContext("2d");
  const bg=o.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#0F4F7C");bg.addColorStop(1,"#082f4e");o.fillStyle=bg;o.fillRect(0,0,W,H);o.fillStyle="#72AE5A";o.fillRect(0,0,W,14);
  o.drawImage(cv,0,0,W,H,0,0,W,H);
  return new Promise(ok=>out.toBlob(ok,"image/png"));
}
$("rcshare").onclick=async()=>{
  const r=recapRound;if(!r)return;const b=$("rcshare"),was=b.textContent;b.disabled=true;b.textContent="Making the picture…";
  try{
    const blob=await recapPicture(r,(got,of)=>{if(got<of)b.textContent=`Getting the photo… ${got} of ${of}`;else b.textContent="Making the picture…"}),fname=`chain-gang-recap-${r.date}.png`,file=new File([blob],fname,{type:"image/png"});
    try{if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[file],title:"Our round",text:"Round recap from Chain Gang, the free disc golf scorecard"});return}}catch(err){if(err&&err.name==="AbortError")return}
    const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }catch(err){oops(err,"Could not make the recap picture")}
  finally{b.disabled=false;b.textContent=was}
};

// ---------- Ideas box: players send feature ideas straight to the developer's email (Netlify Forms) ----------
// No signal? The idea waits on the phone and sends itself the next time you're online.
const ideaQueue=()=>ls.get("cg-ideas-queue",[]);
async function postIdea(fields){
  const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(fields).toString()});
  if(!r.ok)throw new Error("HTTP "+r.status);
}
async function flushIdeas(){const Q=ideaQueue();if(!Q.length||!navigator.onLine)return;const left=[];
  for(const f of Q){try{await postIdea(f)}catch{left.push(f)}}ls.set("cg-ideas-queue",left);
  if(left.length<Q.length)$("msg").textContent=`💡 Sent ${Q.length-left.length} saved idea${Q.length-left.length>1?"s":""}. Thanks!`}
function openIdeas(){$("ideastat").textContent="";$("ideadon").hidden=!DONATE_URL;if(!$("ideaname").value)$("ideaname").value=draft.players[0]&&!/^Player \d|^Me$/.test(draft.players[0].name)?draft.players[0].name:"";$("ideasd").showModal();$("ideamsg").focus()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-openideas]");if(!b)return;e.preventDefault();if($("info").open)$("info").close();openIdeas()});
$("ideafoot").onclick=e=>{e.preventDefault();openIdeas()};
$("ideacancel").onclick=()=>$("ideasd").close();
$("ideakind").addEventListener("click",e=>{const b=e.target.closest("[data-ik]");if(!b)return;$("ideakind").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));$("ideakindv").value=b.dataset.ik});
$("ideaform").onsubmit=async e=>{
  e.preventDefault();const msg=$("ideamsg").value.trim();if(!msg){$("ideamsg").focus();return}
  const fd=new FormData($("ideaform"));if(fd.get("bot-field"))return;
  $("ideasubj").value=`[Chain Gang] ${fd.get("kind")}${fd.get("name")?" from "+fd.get("name"):""}`;$("ideaver").value=(await caches.keys().catch(()=>[])).find(k=>k.startsWith("chaingang-"))||"";
  const fields=Object.fromEntries(new FormData($("ideaform")));
  $("ideastat").textContent="Sending…";
  try{if(!navigator.onLine)throw 0;await postIdea(fields);$("ideastat").textContent="";$("ideasd").close();$("ideamsg").value="";
    $("msg").textContent="💡 Thanks! Your idea is on its way. If you left an email, you'll hear back.";}
  catch{ls.set("cg-ideas-queue",[...ideaQueue(),fields].slice(-20));$("ideasd").close();$("ideamsg").value="";
    $("msg").textContent="💡 Thanks! No connection right now, so your idea is saved and will send itself next time you're online."}
};
addEventListener("online",flushIdeas);

// ---------- Ghost challenges: play against a friend's round, even on different days ----------
// A challenge link carries one player's hole scores, the holes, basket spots and level, where their marked throws landed,
// the tee and basket spots they marked on those holes (and a custom course if needed). Nothing else about the player.
// Opening it puts that player on your card as a 👻 ghost, so you always know if you're up or down.
const ghostOn=i=>draft.ghost&&draft.ghost.course===draft.course&&draft.ghost.sc[i]>0;
function ghostVs(p){const G=draft.ghost,PARS=curPars();let me=0,gh=0,n=0;if(!G||!p)return{n:0,d:0,grel:0};
  played().forEach(i=>{if(p.scores[i]&&G.sc[i]){me+=p.scores[i]-PARS[i];gh+=G.sc[i]-(G.par[i]||PARS[i]);n++}});return{n,d:me-gh,grel:gh}}
function ghostChip(){
  const G=draft.ghost;if(!G||G.course!==draft.course)return "";const p=draft.players[thrower()]||draft.players[0],V=ghostVs(p),tot=sum(G.sc),gtot=sum(G.sc.map((v,i)=>v?v-(G.par[i]||0):0));
  return `<div class="chip ghost" style="--pc:#8a96a3"><div class="gname"><span>👻 ${esc(G.n)}${stakeOf(G.sk)?" "+stakeOf(G.sk)[1]:""}</span><button class="x" data-ghostx aria-label="Remove ghost">×</button></div>
    <div class="rel num ${cls(V.n?V.grel:gtot)}">${V.n?fmt(V.grel):fmt(gtot)}</div>
    <small>${V.n?(V.d<0?`${esc(p.name)} is ${-V.d} up`:V.d>0?`${esc(p.name)} is ${V.d} down`:"all square")+` thru ${V.n}`:`shot ${tot}${G.d?" on "+esc(G.d):""}. Beat it!`}</small></div>`;
}
const STAKES=[["beer","🍺","Loser buys the beer"],["coffee","☕","Loser buys coffee"],["tacos","🌮","Loser buys tacos"],["brag","🏆","Bragging rights"]];
// "disc:Destroyer" = pink slips for discs: the challenger puts one of their discs on the line, winner takes it
const stakeOf=k=>{if(typeof k==="string"&&k.startsWith("disc:")){const d=k.slice(5,40);return["disc","🥏",`Winner takes my ${d}`,d]}return STAKES.find(x=>x[0]===k)||null};
async function challengeLink(r,p,stake){
  const c=COURSES[r.course],P={v:1,...(stake?{sk:stake}:{}),n:p.name,c:r.course,cn:r.courseName||c.name,ho:r.holes||null,st:r.start??null,pos:r.pos||{},lv:r.level||"int",par:parsOf(r),sc:p.scores,d:r.date,id:r.id};
  const own=!(r.course in BUILTIN)&&c;
  if(own)P.course={name:c.name,par:c.par,ft:c.ft,gps:c.gps,pos:c.pos,lastPos:c.lastPos,teeElev:c.teeElev,...(c.par2?{par2:c.par2}:{})};
  // where each of their throws landed, so the friend sees 👻 dots on every hole
  const T=(r.throws||[]).filter(t=>t.p===p.name&&Array.isArray(t.to)&&!t.made);
  // On a built-in course the friend's phone only knows the spots that ship with the app. Send the tees and baskets
  // this phone has marked for the holes played, so the friend gets the map, the distances and the ghost on those holes too.
  const S=[];
  if(c&&!own){const B=BUILTIN[r.course];
    parsOf(r).forEach((par,i)=>{if(!par)return;const h=i+1,L=posList(c,h),q=L&&(L.find(x=>x.id===(r.pos||{})[h])||L.find(x=>x.id===c.lastPos[h])||L[0]),t=(c.gps[h]||{}).tee,bk=L?q.basket:(c.gps[h]||{}).basket;
      const BL=posList(B,h),bq=BL&&q&&BL.find(x=>x.id===q.id),bt=((B.gps||{})[h]||{}).tee,bb=BL?bq&&bq.basket:((B.gps||{})[h]||{}).basket;
      const st=t&&!bt?t:null,sb=bk&&!bb?bk:null;if(st||sb)S.push([h,st,sb])})}
  // Places travel as whole numbers: steps of 0.00001 of a degree (about 3 feet) away from one starting point. That keeps the link short.
  const first=(T[0]&&T[0].to)||(S[0]&&(S[0][1]||S[0][2]));
  if(first){const o=[r5(first[0]),r5(first[1])],dx=pt=>pt?[Math.round((pt[0]-o[0])*1e5),Math.round((pt[1]-o[1])*1e5)]:[null,null];P.o=o;
    if(T.length)P.t2=T.flatMap(t=>[t.h,t.n,...dx(t.to),t.ft|0,t.kind==="drive"?1:0]); // hole, throw number, place, feet, drive?
    if(S.length)P.g2=S.flatMap(([h,t,bk])=>[h,...dx(t),...dx(bk)])}                    // hole number, tee, basket
  const enc=async()=>b64u.enc(await zip(JSON.stringify(P)));
  let data=await enc();
  // Some texting apps cut very long links. If this one is huge, leave out the ghost landings first, then the course's GPS spots.
  if(data.length>6000&&P.t2){delete P.t2;data=await enc()}
  if(data.length>6000&&P.course){P.course.gps={};for(const L of Object.values(P.course.pos||{}))for(const q of L)delete q.basket;data=await enc()}
  const base=/^https:/.test(location.protocol)&&!/localhost|127\.0\.0\.1/.test(location.hostname)?location.origin+location.pathname:APP_URL;
  return base+"#chal="+data;
}
async function sendChallenge(p,stake){
  const r=recapRound,url=await challengeLink(r,p,stake),rel=relOf(r,p),S=stakeOf(stake),txt=`⚔️ I shot ${sum(p.scores)} (${fmt(rel)}) at ${r.courseName}. Think you can beat my ghost?${S&&S[0]!=="brag"?` ${S[1]} ${S[2]}.`:""}${S&&S[0]==="disc"?" (Pink slips, disc golf style.)":""} Free disc golf scorecard:`;
  try{if(navigator.share){await navigator.share({title:"Chain Gang challenge",text:txt,url});return}}catch(err){if(err&&err.name==="AbortError")return}
  const say=t=>{const b=$("chalbox");if(b){let n=b.querySelector(".chstat");if(!n){n=document.createElement("div");n.className="rcsub chstat";n.style.marginTop="8px";b.appendChild(n)}n.textContent=t}else $("msg").textContent=t};
  try{await navigator.clipboard.writeText(txt+" "+url);say("✅ Challenge copied. Paste it in a text to your friend.")}catch{say(url)}
}
// Tap ⚔️ Challenge: pick what's on the line (and whose round, if several played), then send
$("rcchal").onclick=()=>{const r=recapRound;if(!r)return;if($("chalbox"))$("chalbox").remove();
  const box=document.createElement("div");box.id="chalbox";box.className="chalbox";let pick=r.players.length===1?0:null,stake="beer";
  const B=discs().filter(d=>d.bag);
  const draw=()=>{const isDisc=stake.startsWith("disc");box.innerHTML=`<h3 style="margin-top:0">⚔️ Challenge a friend</h3><div class="rcsub">What's on the line?</div><div class="stakes">${STAKES.map(([k,e,l])=>`<button type="button" data-stk="${k}" aria-pressed="${stake===k}">${e} ${l}</button>`).join("")}<button type="button" data-stk="disc" aria-pressed="${isDisc}">🥏 Wager a disc</button></div>`+
    (isDisc?`<div class="rcsub" style="margin-top:10px">Which disc are you putting up? Winner takes it.</div><div class="stakes">${B.map(d=>`<button type="button" data-stk="disc:${esc(d.name)}" aria-pressed="${stake==="disc:"+d.name}"><span class="dmini">${discSVG(d,{small:true})}</span>${esc(d.name)}</button>`).join("")}<input id="chdisc" maxlength="30" placeholder="or type a disc" style="min-height:40px;border-radius:20px;padding:0 12px;width:150px" value="${stake.startsWith("disc:")&&!B.some(d=>"disc:"+d.name===stake)?esc(stake.slice(5)):""}"></div>`:"")+
    (r.players.length>1?`<div class="rcsub" style="margin-top:10px">Whose round?</div><div class="stakes">${r.players.map((p,j)=>`<button type="button" data-chp="${j}" aria-pressed="${pick===j}">${esc(p.name)} ${fmt(relOf(r,p))}</button>`).join("")}</div>`:"")+
    `<button type="button" class="primary" data-chgo ${pick==null||stake==="disc"?"disabled":""} style="margin-top:12px;width:100%;min-height:50px">Send challenge</button>`;
    const inp=box.querySelector("#chdisc");if(inp)inp.oninput=()=>{const v=inp.value.trim();stake=v?"disc:"+v:"disc";const go=box.querySelector("[data-chgo]");go.disabled=pick==null||stake==="disc"}};
  draw();$("rcbody").appendChild(box);box.scrollIntoView({behavior:"smooth"});
  box.onclick=e=>{const s=e.target.closest("[data-stk]"),pl=e.target.closest("[data-chp]");if(s){stake=s.dataset.stk;draw()}if(pl){pick=+pl.dataset.chp;draw()}
    if(e.target.closest("[data-chgo]")&&pick!=null)sendChallenge(r.players[pick],stake)}};
async function challengeFromLink(){
  const m=/#chal=([\w-]+)/.exec(location.hash);if(!m)return;history.replaceState(null,"",location.pathname+location.search);
  await openChallenge(m[1]);
}
// The throws and the tee/basket spots in a link, in either format: old links listed full coordinates ("tw"), new ones use small steps from one point
function ghostParts(P){
  const o=Array.isArray(P.o)&&P.o.length===2&&P.o.every(v=>typeof v==="number"&&Number.isFinite(v))?P.o:null,stepOk=v=>Number.isInteger(v)&&Math.abs(v)<2e6;
  const at=(x,y)=>o&&stepOk(x)&&stepOk(y)?[r5(o[0]+x/1e5),r5(o[1]+y/1e5)]:null,onEarth=q=>q&&Math.abs(q[0])<=90&&Math.abs(q[1])<=180?q:null,tw=[],sp=[];
  for(const t of Array.isArray(P.tw)?P.tw:[])if(Array.isArray(t)&&typeof t[2]==="number"&&typeof t[3]==="number"&&onEarth([t[2],t[3]]))tw.push({h:t[0]|0,n:t[1]|0,to:[t[2],t[3]],ft:Math.max(0,t[4]|0),dr:!!t[5]});
  const A=Array.isArray(P.t2)?P.t2:[],G=Array.isArray(P.g2)?P.g2:[];
  for(let i=0;i+5<A.length;i+=6){const q=onEarth(at(A[i+2],A[i+3]));if(q)tw.push({h:A[i]|0,n:A[i+1]|0,to:q,ft:Math.max(0,A[i+4]|0),dr:!!A[i+5]})}
  for(let i=0;i+4<G.length;i+=5)sp.push([G[i]|0,onEarth(at(G[i+1],G[i+2])),onEarth(at(G[i+3],G[i+4]))]);
  return{tw:tw.slice(0,500),sp:sp.slice(0,36)};
}
// quiet = put it on the card without the welcome box (used when a waiting challenge is picked up after a save)
async function openChallenge(code,quiet){
  try{const P=JSON.parse(await zip(b64u.dec(code),true));if(!P||P.v!==1||!Array.isArray(P.sc)||!P.sc.length||P.sc.length>36)throw new Error("it isn't a Chain Gang challenge");
    let key=COURSES[P.c]&&COURSES[P.c].name===P.cn?P.c:Object.keys(COURSES).find(k=>COURSES[k].name===P.cn);
    const sent=P.course?cleanCourse(P.course):null; // a course that came along is checked and tidied before it is kept
    if(!key&&!sent)throw new Error(`the course "${String(P.cn).slice(0,60)}" isn't on this phone`);
    const who=String(P.n||"A friend").slice(0,30);
    // A round is under way on another course: keep the challenge and offer it again once that round is saved or cleared
    if(busyRound()&&(!key||draft.course!==key)){ls.set("cg-chal-wait",code);
      $("msg").textContent=`⚔️ ${who}'s challenge is waiting. Save or clear the round you have going on ${COURSES[draft.course].name} and it goes on your card.`;
      if(!quiet)showChallenge({who,P,wait:COURSES[draft.course].name});return}
    if(!key)key=addCourse(sent);else if(sent)mergeSpots(COURSES[key],sent); // a course you already have only gains spots it was missing
    const c=COURSES[key],n=c.par.length,int=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi,pos=P.pos&&typeof P.pos==="object"?P.pos:{},joined=busyRound();
    if(!joined){const ho=Array.isArray(P.ho)?[...new Set(P.ho.filter(v=>int(v,0,n-1)))].sort((x,y)=>x-y):null;
      draft.course=key;draft.holes=ho&&ho.length?ho:null;draft.start=int(P.st,0,n-1)?P.st:null;draft.pos={};draft.level=P.lv==="adv"?"adv":"int";sel=null;vb=null;
      for(const [h,id] of Object.entries(pos)){const L=posList(c,h);if(L&&L.some(q=>q.id===id)){draft.pos[h]=id;c.lastPos[h]=id}}}
    // tee and basket spots the challenger marked: fill in what this phone is missing, never move a spot it already has
    const G=ghostParts(P);let added=0;
    for(const [h,t,bk] of G.sp){if(!int(h,1,n))continue;const g=c.gps[h]||{},L=posList(c,h);
      if(t&&!g.tee){g.tee=t;added++}
      if(bk){if(L){const q=L.find(x=>x.id===pos[h])||L.find(x=>x.id===c.lastPos[h])||L[0];if(!q.basket){q.basket=bk;added++}}else if(!g.basket){g.basket=bk;added++}}
      if(Object.keys(g).length)c.gps[h]=g}
    saveCourses();
    draft.ghost={...(stakeOf(P.sk)?{sk:String(P.sk).slice(0,45)}:{}),n:who,sc:Array.from({length:n},(_,i)=>Math.max(0,Math.min(20,P.sc[i]|0))),par:Array.from({length:n},(_,i)=>Math.max(0,Math.min(9,(Array.isArray(P.par)?P.par:[])[i]|0))),
      d:/^\d{4}-\d\d-\d\d$/.test(P.d)?P.d:"",id:String(P.id||"").slice(0,40),course:key,tw:G.tw.filter(t=>int(t.h,0,n-1))};
    if(draft.players.length===1&&/^Player \d+$/.test(draft.players[0].name)&&!rounds.length)draft.players[0].name="Me"; // a brand-new player; anyone with saved rounds keeps their name so their history stays in one piece
    ls.set("cg-chal-wait",null);
    saveDraft();renderCard();renderHist();
    const S=stakeOf(draft.ghost.sk),G0=draft.ghost,line=`⚔️ <b>${esc(G0.n)}</b> challenged you: ${sum(G0.sc)} at ${esc(c.name)}${G0.d?" on "+esc(G0.d):""}.${S&&S[0]==="disc"?` <b>🥏 Beat them and you win their ${esc(S[3])}!</b>`:S&&S[0]!=="brag"?` <b>${S[1]} ${S[2]}.</b>`:""} Their 👻 ghost is on your card${joined?"":", set to the same holes and basket spots"}. Go get 'em!`;
    if(quiet)$("msg").insertAdjacentHTML("beforeend",($("msg").textContent?"<br>":"")+line);
    else{$("msg").innerHTML=line;showChallenge({who,P,key,joined,added})}
  }catch(err){$("msg").textContent="⚠ Couldn't open that challenge: "+(err.message||"the link may be cut off.");if(!quiet)$("msg").scrollIntoView({behavior:"smooth",block:"center"})}
}
// The welcome box a friend sees when they open a challenge link (often their very first look at the app)
function showChallenge({who,P,key,joined,added,wait}){
  const G=draft.ghost,S=stakeOf(P.sk),li=t=>{const x=document.createElement("li");x.textContent=t;$("challist").appendChild(x)};
  $("chalh").textContent=`${who} challenged you`;$("challist").textContent="";
  if(wait){const tot=sum(P.sc.map(v=>v|0));
    $("chalsub").textContent=`${who} shot ${tot} at ${String(P.cn).slice(0,60)}.`;
    li(`You have a round going on ${wait}. Save it or clear the card, and this challenge goes on your card by itself.`);
    li("Nothing is lost: the challenge is kept on this phone until then.");
    $("chalplay").hidden=true;$("challater").textContent="OK"}
  else{const c=COURSES[key],holes=G.sc.filter(Boolean).length,rel=sum(G.sc.map((v,i)=>v?v-(G.par[i]||c.par[i]):0)),nt=G.tw.length;
    $("chalsub").textContent=`${who} shot ${sum(G.sc)} (${fmt(rel)}) on ${holes} hole${holes===1?"":"s"} at ${c.name}${G.d?", "+new Date(G.d+"T12:00").toLocaleDateString([],{month:"short",day:"numeric"}):""}.`;
    li(joined?`${who}'s ghost joined the round you already have going.`:`Your card is set to the same ${holes} holes and basket spots.`);
    li(`After every hole you see if you are up or down on ${who}.`);
    li(nt?`The map shows a 👻 where each of ${who}'s ${nt} marked throws landed, and compares your drive with theirs.`:`${who} did not mark throws in this round, so the map has no ghost landings. The scores still race hole by hole.`);
    if(added)li(`The link also taught your phone ${added} tee and basket spot${added===1?"":"s"} ${who} had marked.`);
    $("chalplay").hidden=false;$("challater").textContent="Later"}
  $("chalstake").hidden=!S;if(S)$("chalstake").textContent=S[0]==="disc"?`🥏 Beat ${who} and you win their ${S[3]}!`:S[0]==="brag"?"🏆 Bragging rights are on the line.":`${S[1]} ${S[2]}.`;
  if(!$("chald").open)$("chald").showModal();
}
$("chalplay").onclick=()=>{$("chald").close();openPlay()};
$("chalhelp").onclick=e=>{e.preventDefault();$("chald").close();$("info").showModal()};
// A challenge that had to wait for a round to finish
function resumeChallenge(quiet){const code=ls.get("cg-chal-wait",null);if(code&&!busyRound())return openChallenge(code,quiet)}
$("board").addEventListener("click",e=>{if(e.target.closest("[data-ghostx]")){draft.ghost=null;saveDraft();renderCard();$("msg").textContent="Ghost removed."}});

// ---------- Holes dialog ----------
function drawHolesDialog(){
  const n=COURSES[draft.course].par.length,on=new Set(played()),half=Math.ceil(n/2);
  $("hquick").innerHTML=`<button type="button" data-hq="all">All ${n}</button>`+(n>18?`<button type="button" data-hq="first18">Holes 1 to 18</button>`:"")+(n>=6?`<button type="button" data-hq="front">Front ${half}</button><button type="button" data-hq="back">Back ${n-half}</button>`:"");
  $("hgrid").innerHTML=[...Array(n).keys()].map(i=>`<label><input type="checkbox" data-hc="${i}"${on.has(i)?" checked":""}>${i+1}</label>`).join("");
  const O=playOrder();$("hstart").innerHTML=played().slice().sort((a,b)=>a-b).map(i=>`<option value="${i}"${i===O[0]?" selected":""}>Hole ${i+1}</option>`).join("");
}
function setHoles(list){const n=COURSES[draft.course].par.length;draft.holes=list.length===n?null:list;if(!list.includes(draft.start))draft.start=null;sel=null;saveDraft();drawHolesDialog();renderCard();renderHist()}
$("holesb").onclick=()=>{drawHolesDialog();$("holesd").showModal()};
$("hquick").addEventListener("click",e=>{const b=e.target.closest("[data-hq]");if(!b)return;const n=COURSES[draft.course].par.length,half=Math.ceil(n/2),a=[...Array(n).keys()];
  setHoles(b.dataset.hq==="front"?a.slice(0,half):b.dataset.hq==="back"?a.slice(half):b.dataset.hq==="first18"?a.slice(0,18):a)});
$("hgrid").addEventListener("change",()=>{const l=[...$("hgrid").querySelectorAll("input:checked")].map(x=>+x.dataset.hc);if(!l.length){$("hgrid").querySelector("input").checked=true;l.push(0)}setHoles(l)});
$("hstart").onchange=e=>{draft.start=+e.target.value;sel=draft.start;saveDraft();renderCard()};
$("lvl").addEventListener("click",e=>{const b=e.target.closest("button[data-lvl]");if(!b)return;draft.level=b.dataset.lvl;ls.set("cg-level",draft.level);saveDraft();renderCard();
  $("msg").textContent=`Using ${b.dataset.lvl==="adv"?"advanced":"intermediate"} pars from the tee signs.`});
$("posbar").addEventListener("click",e=>{
  const b=e.target.closest("button[data-pos]");if(b){setPos(sel+1,b.dataset.pos);renderCard();return}
  const a=e.target.closest("button[data-allpos]");if(!a)return;const c=COURSES[draft.course];let n=0;
  for(const [h,L] of Object.entries(c.pos))if(L.some(p=>p.id===a.dataset.allpos)){setPos(+h,a.dataset.allpos);n++}
  $("msg").textContent=`Set ${n} holes to basket ${a.dataset.allpos}. Holes without a ${a.dataset.allpos} position stay as they were.`;renderCard();
});
$("mtee").onclick=()=>markSpot("tee");$("mbasket").onclick=()=>markSpot("basket");
$("hnme").onchange=e=>{const c=COURSES[draft.course];c.noteMe=c.noteMe||{};if(e.target.checked)c.noteMe[sel+1]=1;else delete c.noteMe[sel+1];saveCourses()};
$("hnotes").oninput=e=>{const c=COURSES[draft.course];const v=e.target.value.trim();if(v)c.notes[sel+1]=e.target.value;else delete c.notes[sel+1];saveCourses()};
$("hphotob").onclick=()=>$("hphoto").click();
$("hphoto").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  try{const small=await shrinkPhoto(f);await photoDB.put(photoKey(draft.course,sel+1),small);
    $("msg").textContent=`Photo saved for hole ${sel+1} (${Math.round(small.size/1024)} KB).`;renderHoleTools()}
  catch{$("msg").textContent="Couldn't save that photo."}
};
let delArm=0;
$("hphotodel").onclick=async()=>{
  if(!delArm){delArm=1;$("hphotodel").textContent="Tap again to remove";setTimeout(()=>{delArm=0;$("hphotodel").textContent="Remove photo"},3000);return}
  delArm=0;$("hphotodel").textContent="Remove photo";await photoDB.del(photoKey(draft.course,sel+1)).catch(()=>{});renderHoleTools();
};
$("himg").onclick=()=>{if(!photoURL)return;$("pbig").src=photoURL;$("pview").showModal()};

// ---------- Add holes to a course from the card or the Play screen (no trip to the course editor) ----------
// The course simply gets longer: new holes go on the end, scores already on the card stay where they are,
// and rounds saved before keep their own pars, so nothing old is rewritten.
let addN=1,addPar=3;
function drawAddHoles(){
  const c=COURSES[draft.course],n=c.par.length,room=36-n;addN=Math.max(1,Math.min(room,addN));
  $("addhsub").textContent=`${c.name} has ${n} hole${n===1?"":"s"} on this phone. New holes go on the end, and the scores already on your card stay put.`;
  $("addhn").textContent=addN;$("addhm").disabled=addN<=1;$("addhp").disabled=addN>=room;
  $("addhpar").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.ap===addPar));
  $("addhgo").textContent=addN===1?`Add hole ${n+1}`:`Add holes ${n+1} to ${n+addN}`;
}
function openAddHoles(){if(COURSES[draft.course].par.length>=36)return;addN=1;addPar=3;drawAddHoles();$("addhd").showModal()}
function addHoles(count,par){
  const c=COURSES[draft.course],n=c.par.length;count=Math.max(0,Math.min(36-n,count|0));par=Math.max(2,Math.min(6,par|0||3));if(!count)return 0;
  const some=draft.holes&&played().length<n?played().slice():null; // playing only some holes today: the new ones join today's list
  for(let k=0;k<count;k++){c.par.push(par);c.ft.push(0);if(c.par2)c.par2.push(null)}
  if(some)draft.holes=some.concat([...Array(count).keys()].map(k=>n+k));
  for(const p of draft.players)while(p.scores.length<c.par.length)p.scores.push(0);
  saveCourses();fillCourses();closeFinish();saveDraft();renderCard();renderHist();
  const t=count===1?`Added hole ${n+1} (par ${par}).`:`Added holes ${n+1} to ${n+count} (par ${par} each).`,more=` ${c.name} now has ${c.par.length} holes. Change a par any time under ✎ Course.`;
  $("msg").textContent=t+more;if($("play").open)playSay(t+" Tap Next hole to play on.");
  return count;
}
$("addhole").onclick=$("paddhole").onclick=openAddHoles;
$("addhm").onclick=()=>{addN--;drawAddHoles()};$("addhp").onclick=()=>{addN++;drawAddHoles()};
$("addhpar").addEventListener("click",e=>{const b=e.target.closest("button[data-ap]");if(!b)return;addPar=+b.dataset.ap;drawAddHoles()});
$("addhgo").onclick=()=>{$("addhd").close();addHoles(addN,addPar)};

// ---------- Undo bar: "Deleted. Undo" for a few seconds after anything that removes data ----------
// A dialog opened with showModal() sits above the page, so the bar is moved inside whichever dialog is in front.
let undoT=0;
function showUndo(text,fn,host){
  const bar=$("undo");(host&&host.open?host:document.body).appendChild(bar);
  $("undotxt").textContent=text;bar.hidden=false;clearTimeout(undoT);
  $("undob").onclick=()=>{clearTimeout(undoT);bar.hidden=true;fn()};
  undoT=setTimeout(()=>{bar.hidden=true},10000);
}
// ---------- Saved rounds: every round on this phone in one list, with Recap and Delete ----------
const roundHoles=r=>parsOf(r).filter(v=>v>0).length;
function afterRounds(){renderHist();renderCard();caddySoon();renderInstall();if($("rndd").open)drawRounds()}
function deleteRound(id,host){
  const r=rounds.find(x=>x.id===id);if(!r)return false;
  const at=rounds.indexOf(r),name=r.courseName||(COURSES[r.course]||{}).name||"that course";
  rounds=rounds.filter(x=>x!==r);ls.set("cg-gone-rounds",[...ls.get("cg-gone-rounds",[]),r.id].slice(-500));persist(r,true);afterRounds();
  showUndo(`Deleted the ${r.date} round at ${name}.`,()=>{
    if(rounds.some(x=>x.id===r.id))return;
    rounds.splice(Math.min(at,rounds.length),0,r);ls.set("cg-gone-rounds",ls.get("cg-gone-rounds",[]).filter(x=>x!==r.id));persist(r);afterRounds();
    $("msg").textContent=`Brought back the ${r.date} round at ${name}.`},host);
  return true;
}
let rndArm=null; // the round whose Delete was tapped once and is waiting for a yes
function drawRounds(){
  const L=chrono(rounds).reverse();
  $("rndsub").textContent=L.length?`${L.length} round${L.length===1?"":"s"} saved on this phone, newest first. Deleting one also takes its throws out of your disc and putting numbers.`:"No saved rounds yet. Finish a round and tap Save round.";
  $("rndlist").innerHTML=L.map(r=>{const n=(r.throws||[]).length,id=esc(r.id);
    return `<li><span><b>${esc(r.courseName||(COURSES[r.course]||{}).name||"Course")}</b> · ${esc(r.date)}<span class="ps num">${r.players.map(p=>{const v=relOf(r,p);return `${esc(p.name)} <b class="${cls(v)}">${sum(p.scores)} (${fmt(v)})</b>`}).join(" · ")}</span><small>${roundHoles(r)} holes${n?` · ${n} throw${n===1?"":"s"} marked`:""}${r.notes?" · "+esc(r.notes):""}</small></span>`+
      (rndArm===r.id?`<span class="rndask"><b>Delete this round?</b><span><button type="button" class="danger" data-rndyes="${id}">Yes, delete</button><button type="button" data-rndno>Keep</button></span></span>`
        :`<span class="rndbtn"><button type="button" data-rndrecap="${id}">Recap</button><button type="button" class="danger" data-rnddel="${id}" aria-label="Delete the ${esc(r.date)} round">🗑 Delete</button></span>`)+`</li>`}).join("");
}
function openRounds(){rndArm=null;drawRounds();if(!$("rndd").open)$("rndd").showModal()}
$("allrounds").onclick=openRounds;
$("rndlist").addEventListener("click",e=>{
  const rc=e.target.closest("button[data-rndrecap]");if(rc){const r=rounds.find(x=>x.id===rc.dataset.rndrecap);if(r)openRecap(r);return}
  const d=e.target.closest("button[data-rnddel]");if(d){rndArm=d.dataset.rnddel;drawRounds();return}
  if(e.target.closest("button[data-rndno]")){rndArm=null;drawRounds();return}
  const y=e.target.closest("button[data-rndyes]");if(y){rndArm=null;deleteRound(y.dataset.rndyes,$("rndd"))}
});
// ---------- Clear a course's map spots: tees, baskets and the hill profiles that came from them ----------
const spotsOn=c=>c?Object.values(c.gps||{}).reduce((a,g)=>a+(g.tee?1:0)+(g.basket?1:0),0)+Object.values(c.pos||{}).flat().filter(q=>q.basket).length:0;
let cclrArm=0;
$("cclear").onclick=()=>{
  const c=COURSES[editKey];if(!c)return;const b=$("cclear"),n=spotsOn(c);
  if(!cclrArm){cclrArm=1;b.textContent=`Tap again to clear ${n} spot${n===1?"":"s"}`;setTimeout(()=>{cclrArm=0;if(b.isConnected)b.textContent="🧹 Clear map spots"},3000);return}
  cclrArm=0;b.textContent="🧹 Clear map spots";
  const key=editKey,keep=JSON.stringify({gps:c.gps,pos:c.pos,elev:c.elev||null,teeElev:c.teeElev,lastPos:c.lastPos});
  c.gps={};c.teeElev={};delete c.elev;for(const L of Object.values(c.pos||{}))for(const q of L){delete q.basket;delete q.elev}
  saveCourses();vb=null;renderCard();b.hidden=true;
  $("msg").textContent=`Cleared ${n} tee and basket spot${n===1?"":"s"} at ${c.name}. Pars, distances, notes and saved rounds are untouched. Mark fresh spots as you play.`;
  showUndo(`Cleared ${n} map spot${n===1?"":"s"} at ${c.name}.`,()=>{const k=JSON.parse(keep),c2=COURSES[key];if(!c2)return;
    c2.gps=k.gps;c2.pos=k.pos;c2.teeElev=k.teeElev;c2.lastPos=k.lastPos;if(k.elev)c2.elev=k.elev;saveCourses();vb=null;renderCard();
    if($("ced").open&&editKey===key)$("cclear").hidden=false;$("msg").textContent=`Map spots at ${c2.name} are back.`},$("ced"));
};

// ---------- Course guide: the course on the card as an overview, a yardage book and a printable poster ----------
// Everything here is worked out from what the phone already holds: the course's pars, tee and basket spots, hill profiles,
// hole notes and photos, and your saved rounds there. Nothing new is stored, and nothing is sent anywhere
// (the aerial photo squares are the same ones the maps use: see "Aerial photos for any course").
const gdMe=()=>draft.players[0].name;
function guideData(){
  const key=draft.course,c=COURSES[key],n=c.par.length,AT=allThrows(),me=gdMe();
  const H=[...Array(n).keys()].map(i=>{const x=hp(i),gft=x.tee&&x.basket?feet(x.tee,x.basket):0,e=holeElev(i+1),ok=!!e&&e.src!=="phone";
    let up=0,dn=0;if(ok)for(let k=1;k<e.pts.length;k++){const d=e.pts[k]-e.pts[k-1];if(d>0)up+=d;else dn-=d}
    return{i,par:x.par,ft:gft||x.ft||0,gps:gft>0,tee:x.tee||null,basket:x.basket||null,pos:x.pos,dz:ok?Math.round(e.pts[e.pts.length-1]-e.pts[0]):null,up,dn,hist:holeHistory(me,i,AT),note:(c.notes||{})[i+1]||"",marks:sortedMarks(c,i,x)}});
  const withFt=H.filter(h=>h.ft>0),here=chrono(rounds).filter(r=>r.course===key),full=here.filter(r=>layoutKey(r)==="all");
  let rec=null,mine=null;for(const r of full)for(const p of r.players){const v=relOf(r,p),o={name:p.name,rel:v,tot:sum(p.scores),date:r.date};if(!rec||v<rec.rel)rec=o;if(p.name===me&&(!mine||v<mine.rel))mine=o}
  const diff=H.filter(h=>h.hist.n>0).map(h=>({h,d:h.hist.avg-h.par}));
  return{key,c,n,H,me,AT,mapped:H.filter(h=>h.tee&&h.basket).length,len:sum(H.map(h=>h.ft)),par:sum(H.map(h=>h.par)),
    long:withFt.slice().sort((a,b)=>b.ft-a.ft)[0]||null,short:withFt.slice().sort((a,b)=>a.ft-b.ft)[0]||null,
    up:Math.round(sum(H.map(h=>h.up))),dn:Math.round(sum(H.map(h=>h.dn))),hasElev:H.some(h=>h.dz!=null),rounds:here.length,rec,mine,
    tough:diff.slice().sort((a,b)=>b.d-a.d)[0]||null,easy:diff.slice().sort((a,b)=>a.d-b.d)[0]||null};
}
const ftText=v=>Math.round(v).toLocaleString()+"′";
// A view, in feet around the middle of some map points, that holds them all. ratio = height / width (null = follow the points).
function fitBox(pts,m=80,ratio=null){
  const o=[sum(pts.map(p=>p[0]))/pts.length,sum(pts.map(p=>p[1]))/pts.length],xy=pts.map(p=>toXY(p,o)),xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]);
  const x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,y0=Math.min(...ys)-m,y1=Math.max(...ys)+m;let w=Math.max(x1-x0,200),h=Math.max(y1-y0,120);
  const R=ratio||Math.max(.6,Math.min(1.05,h/w));if(h<w*R)h=w*R;else w=h/R;
  return{o,box:[(x0+x1)/2-w/2,(y0+y1)/2-h/2,w,h]};
}
const guidePts=G=>G.H.flatMap(h=>[h.tee,h.basket].filter(Boolean));
function guideMapSVG(G){ // the whole course from above: every tee, fairway line and basket, and the walk from each basket to the next tee
  const pts=guidePts(G);if(pts.length<2)return "";
  const F=fitBox(pts,90);F.box[3]+=F.box[2]/360*24; // a strip along the bottom for the scale bar
  const [x0,y0,w,h]=F.box,u=w/360,AV=aerialTiles(F.box,F.o,u,0,42,true),photo=AV.n>0,N=n=>+n.toFixed(1),P=p=>toXY(p,F.o);
  let g=`<rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(h)}" fill="${photo?"#56624a":"#0d4470"}"/>`,top="";
  if(photo)g+=AV.svg+`<rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(h)}" fill="#082f4e" opacity=".2"/>`;
  G.H.forEach((a,k)=>{const b=G.H[k+1];if(!b||!a.basket||!b.tee)return;const A=P(a.basket),B=P(b.tee);
    g+=`<line x1="${N(A[0])}" y1="${N(A[1])}" x2="${N(B[0])}" y2="${N(B[1])}" stroke="#fff" stroke-opacity=".55" stroke-width="${N(1.2*u)}" stroke-dasharray="${N(1.5*u)} ${N(4*u)}" stroke-linecap="round"/>`});
  for(const s of G.H){const T=s.tee&&P(s.tee),B=s.basket&&P(s.basket);
    if(T&&B)g+=`<line x1="${N(T[0])}" y1="${N(T[1])}" x2="${N(B[0])}" y2="${N(B[1])}" stroke="#082f4e" stroke-opacity=".75" stroke-width="${N(4.6*u)}" stroke-linecap="round"/><line x1="${N(T[0])}" y1="${N(T[1])}" x2="${N(B[0])}" y2="${N(B[1])}" stroke="#fff" stroke-width="${N(2.2*u)}" stroke-linecap="round"/>`;
    if(T)g+=`<rect x="${N(T[0]-4*u)}" y="${N(T[1]-2.5*u)}" width="${N(8*u)}" height="${N(5*u)}" rx="${N(1.3*u)}" fill="#e3e7ea" stroke="#0B416B" stroke-width="${N(u)}"/>`; // tees go under the hole numbers
    const at=B||T;if(at)top+=`<g data-gdh="${s.i}" style="cursor:pointer"><circle cx="${N(at[0])}" cy="${N(at[1]-(B?0:9*u))}" r="${N(8*u)}" fill="${B?"#fa6e00":"#0B416B"}" stroke="#fff" stroke-width="${N(1.5*u)}"/><text x="${N(at[0])}" y="${N(at[1]-(B?0:9*u)+3.1*u)}" text-anchor="middle" font-size="${N(8.8*u)}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff">${s.i+1}</text><title>Hole ${s.i+1}</title></g>`}
  const sb=w>1500?500:w>700?200:w>320?100:50;
  g+=top+`<g transform="translate(${N(x0+10*u)},${N(y0+h-10*u)})"><rect x="${N(-4*u)}" y="${N(-14*u)}" width="${N(sb+44*u)}" height="${N(19*u)}" rx="${N(4*u)}" fill="#082f4e" opacity=".7"/><line x2="${sb}" stroke="#fff" stroke-width="${N(2.5*u)}"/><text x="${N(sb+5*u)}" y="${N(3.5*u)}" font-size="${N(10*u)}" font-weight="700" fill="#fff">${sb} ft</text></g>`+
    `<g transform="translate(${N(x0+w-16*u)},${N(y0+18*u)})"><circle r="${N(11*u)}" fill="#082f4e" opacity=".7"/><path d="M0 ${N(-7*u)}L${N(4*u)} ${N(5*u)}L0 ${N(2.5*u)}L${N(-4*u)} ${N(5*u)}Z" fill="#fff"/></g>`;
  if(photo)g+=`<text x="${N(x0+w-6*u)}" y="${N(y0+h-6*u)}" text-anchor="end" font-size="${N(8.5*u)}" fill="#fff" opacity=".85">Imagery: USGS</text>`;
  return `<svg viewBox="${N(x0)} ${N(y0)} ${N(w)} ${N(h)}" data-photo="${photo?AV.n:0}" role="img" aria-label="Map of the whole course" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`;
}
// One hole, turned so the tee is at the bottom and the basket at the top, the way a yardage book draws it.
// Feet are measured from the tee. rot() turns a map point into that frame; the photo squares are turned with one SVG transform.
function holeFrame(h){
  const o=h.tee,B=toXY(h.basket,o),L=Math.hypot(B[0],B[1])||1,deg=-90-Math.atan2(B[1],B[0])*180/Math.PI,a=deg*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);
  const rot=p=>[p[0]*ca-p[1]*sa,p[0]*sa+p[1]*ca],unrot=p=>[p[0]*ca+p[1]*sa,-p[0]*sa+p[1]*ca];
  const padT=Math.max(85,L*.2),padB=Math.max(55,L*.13),Hh=L+padT+padB,Wd=Math.max(Hh*.74,240),vb=[-Wd/2,-(L+padT),Wd,Hh];
  const mid=unrot([0,-(L+padT)+Hh/2]),R=Math.hypot(Wd,Hh)/2; // the photo must cover the turned page: a square around its middle
  return{o,L,deg,rot,vb,u:Wd/340,photoBox:[mid[0]-R,mid[1]-R,2*R,2*R]};
}
function guideHoleSVG(G,h){
  if(!h.tee||!h.basket)return "";
  const F=holeFrame(h),[x0,y0,w,hh]=F.vb,u=F.u,L=F.L,N=n=>+n.toFixed(1),AV=aerialTiles(F.photoBox,F.o,u,0,24,true),photo=AV.n>0;
  let g=`<rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(hh)}" fill="${photo?"#56624a":"#0d4470"}"/>`;
  if(photo)g+=`<g transform="rotate(${N(F.deg)})">${AV.svg}</g><rect x="${N(x0)}" y="${N(y0)}" width="${N(w)}" height="${N(hh)}" fill="#082f4e" opacity=".2"/>`;
  // the putting circles, the line, and a mark every 100 feet from the tee
  g+=`<circle cx="0" cy="${N(-L)}" r="${C2}" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".7" stroke-width="${N(1.1*u)}" stroke-dasharray="${N(4*u)} ${N(4*u)}"/><circle cx="0" cy="${N(-L)}" r="${C1}" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".85" stroke-width="${N(1.1*u)}"/>`+
    `<text x="${N(C2*.72)}" y="${N(-L-C2*.72)}" font-size="${N(8.5*u)}" font-weight="700" fill="#fff" opacity=".9">66′</text>`+
    `<line x1="0" y1="0" x2="0" y2="${N(-L)}" stroke="#72AE5A" stroke-opacity=".35" stroke-width="${N(Math.max(30,22*u))}" stroke-linecap="round"/>`+
    `<line x1="0" y1="0" x2="0" y2="${N(-L)}" stroke="#fff" stroke-width="${N(4.6*u)}" stroke-linecap="round" opacity=".9"/><line x1="0" y1="0" x2="0" y2="${N(-L)}" stroke="#fa6e00" stroke-width="${N(2.4*u)}" stroke-linecap="round" stroke-dasharray="${N(7*u)} ${N(5*u)}"/>`;
  for(let d=100;d<L-25;d+=100)g+=`<circle cx="0" cy="${-d}" r="${N(3.6*u)}" fill="#fff" stroke="#0B416B" stroke-width="${N(1.3*u)}"/><text x="${N(9*u)}" y="${N(-d+3.5*u)}" font-size="${N(10*u)}" font-weight="700" font-family="Montserrat,sans-serif" fill="#fff" paint-order="stroke" stroke="#0B416B" stroke-width="${N(3*u)}">${d}</text>`;
  // where your drives have landed here before
  const mine=G.AT.filter(t=>t.course===G.key&&t.h===h.i&&t.p===G.me&&t.kind==="drive"&&t.to&&!t.made&&(t.acc==null||t.acc<=50));
  for(const t of mine){const p=F.rot(toXY(t.to,F.o));if(p[0]<x0||p[0]>x0+w||p[1]<y0||p[1]>y0+hh)continue;const col=t.disc?discColor(discBy(t.disc)||{name:t.disc,id:t.disc}):"#cfd8e0";
    g+=`<circle cx="${N(p[0])}" cy="${N(p[1])}" r="${N(4.2*u)}" fill="${col}" stroke="${haloOf(col)}" stroke-width="${N(1.2*u)}" opacity=".92"><title>${esc(t.disc||"Drive")}: ${t.ft}′ on ${esc(t.date)}</title></circle>`}
  g+=marksSVG(h.marks.map(q=>q.m),p=>F.rot(toXY(p,F.o)).map(N),u);
  g+=`<rect x="${N(-7*u)}" y="${N(-4.5*u)}" width="${N(14*u)}" height="${N(9*u)}" rx="${N(2*u)}" fill="#d5d9dd" stroke="#0B416B" stroke-width="${N(1.6*u)}"/><text x="0" y="${N(20*u)}" text-anchor="middle" font-size="${N(10*u)}" font-weight="800" font-family="Montserrat,sans-serif" fill="#fff" paint-order="stroke" stroke="#0B416B" stroke-width="${N(3*u)}">TEE</text>`+
    `<g transform="translate(0,${N(-L)})"><circle r="${N(11*u)}" fill="#fff" stroke="#fa6e00" stroke-width="${N(2.6*u)}"/><path d="M${N(-6.5*u)},${N(-5*u)}h${N(13*u)}M${N(-5*u)},${N(-5*u)}l${N(2.4*u)},${N(8*u)}M0,${N(-5*u)}v${N(8*u)}M${N(5*u)},${N(-5*u)}l${N(-2.4*u)},${N(8*u)}M${N(-5.6*u)},${N(3*u)}h${N(11.2*u)}" stroke="#0B416B" stroke-width="${N(1.5*u)}" stroke-linecap="round" fill="none"/></g>`+
    `<g transform="translate(${N(x0+w-18*u)},${N(y0+20*u)})"><circle r="${N(12*u)}" fill="#082f4e" opacity=".72"/><g transform="rotate(${N(F.deg)})"><path d="M0 ${N(-8*u)}L${N(4.2*u)} ${N(5*u)}L0 ${N(2.4*u)}L${N(-4.2*u)} ${N(5*u)}Z" fill="#fff"/></g><text y="${N(24*u)}" text-anchor="middle" font-size="${N(8.5*u)}" font-weight="800" fill="#fff" paint-order="stroke" stroke="#082f4e" stroke-width="${N(2.5*u)}">N</text></g>`;
  if(photo)g+=`<text x="${N(x0+w-6*u)}" y="${N(y0+hh-6*u)}" text-anchor="end" font-size="${N(8.5*u)}" fill="#fff" opacity=".85">Imagery: USGS</text>`;
  return `<svg viewBox="${N(x0)} ${N(y0)} ${N(w)} ${N(hh)}" data-photo="${photo?AV.n:0}" data-drives="${mine.length}" role="img" aria-label="Hole ${h.i+1} from tee (bottom) to basket (top)" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`;
}
function guidePageHTML(G,h){
  const X=h.hist,like=h.dz!=null&&h.ft?playsLike(h.ft,h.dz):null,SG=suggestDisc(G.me,like??(h.ft||null),G.AT),notes=[];
  for(const {w} of h.marks)notes.push(`<div>${w.ic} <b>${esc(w.l)}</b>${w.txt?" · "+esc(w.txt):""}${w.where?` <small>${esc(w.where)}</small>`:""}</div>`);
  if(h.note)notes.push(`<div>📝 ${esc(h.note)}</div>`);
  if(X.n)notes.push(`<div>📊 <b>${esc(G.me)} here:</b> average ${X.avg.toFixed(1)} (${fmt(X.avg-h.par)}) · best ${X.best} · ${X.n} round${X.n>1?"s":""}</div>`);
  if(X.drives)notes.push(`<div>🥏 Your drives here average <b>${X.drive}′</b>${X.disc?` with the ${esc(X.disc)}`:""}. The dots on the map are where they landed.</div>`);
  if(SG)notes.push(`<div>💡 Closest match in your bag: <b>${esc(SG.name)}</b>, which averages ${Math.round(SG.avg)}′.</div>`);
  if(!notes.length)notes.push(`<div class="rcsub" style="margin:0">Play this hole and mark a throw or two, and your own numbers show up here.</div>`);
  return `<section class="gdpage" data-gdp="${h.i}" aria-label="Hole ${h.i+1}"><div class="gdph"><b class="num">${h.i+1}</b><span><strong>Par ${h.par}</strong>${h.ft?` · ${h.ft}′`:""}<small>${h.gps?"tee to basket by GPS":h.ft?"posted distance":"no distance yet"}${h.pos?` · basket ${esc(h.pos.id)}`:""}</small></span>`+
    `<span class="gdel">${h.dz==null?"":Math.abs(h.dz)<3?"▬ about level":h.dz>0?`▲ ${h.dz}′ uphill`:`▼ ${-h.dz}′ downhill`}${like!=null&&Math.abs(like-h.ft)>=5?`<br>plays like ${like}′`:""}</span></div>`+
    `<div class="gdpm" id="gdpm${h.i}">${h.tee&&h.basket?"":`<div class="none">${h.tee||h.basket?`Only the ${h.tee?"tee":"basket"} is marked so far.`:"Not on the map yet."}<br>Mark the tee and the basket from the Play screen and this page draws the hole on an aerial photo.</div>`}</div>`+
    `<img class="gdphoto" id="gdph${h.i}" alt="Photo of hole ${h.i+1}" hidden><div class="gdpn">${notes.join("")}</div></section>`;
}
let guideG=null,guideCur=0,gdScrollT=0,gdSaveT=0,gdPhotos=[];
function paintGuide(){ // the maps (they are redrawn when photo squares arrive), the page buttons and the pager
  const G=guideG;if(!G||!$("guide").open)return;
  const m=$("gdmap");if(m){const pic=guideMapSVG(G);if(m._pic!==pic){m.innerHTML=pic;m._pic=pic}}
  for(const i of [guideCur-1,guideCur,guideCur+1]){const h=G.H[i],el=h&&$("gdpm"+i);if(!el||!h.tee||!h.basket)continue;const pic=guideHoleSVG(G,h);if(el._pic!==pic){el.innerHTML=pic;el._pic=pic}
    const im=$("gdph"+i);if(im&&!im._asked){im._asked=1;photoDB.get(photoKey(G.key,i+1)).then(b=>{if(b&&im.isConnected){const u=URL.createObjectURL(b);gdPhotos.push(u);im.src=u;im.hidden=false}}).catch(()=>{})}}
  const strip=$("gdchips");strip.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.gdh===guideCur)));
  const cur=strip.querySelector('[aria-pressed="true"]');if(cur)strip.scrollTo({left:cur.offsetLeft-strip.clientWidth/2+cur.offsetWidth/2});
  $("gdprev").disabled=guideCur<=0;$("gdnext").disabled=guideCur>=G.n-1;$("gdat").textContent=`Hole ${guideCur+1} of ${G.n}`;
  $("gdplay").textContent=`▶ Play hole ${guideCur+1}`;
  clearTimeout(gdSaveT);gdSaveT=setTimeout(paintGuideSave,600); // photo squares may have arrived: count again what is still to download
}
function guideGo(i,smooth=true){
  const B=$("gdbook");if(!B||!guideG)return;guideCur=Math.max(0,Math.min(guideG.n-1,i));
  B.scrollTo({left:guideCur*B.clientWidth,behavior:smooth&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"auto"});paintGuide();
}
const gdDay=d=>{const t=new Date(d+"T12:00");return isNaN(t)?d:t.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})};
function openGuide(at,toBook){
  const G=guideG=guideData(),c=G.c,tile=(l,v,s)=>`<div class="aw"><small>${esc(l)}</small><b>${esc(v)}</b>${s?`<span>${esc(s)}</span>`:""}</div>`,T=[];
  guideCur=Math.max(0,Math.min(G.n-1,at??sel??0));
  T.push(tile("Holes",String(G.n),`par ${G.par}`));
  if(G.len)T.push(tile("Length",ftText(G.len),`${(G.len/5280).toFixed(2)} mi tee to basket`));
  if(G.long)T.push(tile("Longest hole",`#${G.long.i+1} · ${G.long.ft}′`,`par ${G.long.par}`));
  if(G.short&&G.short!==G.long)T.push(tile("Shortest hole",`#${G.short.i+1} · ${G.short.ft}′`,`par ${G.short.par}`));
  if(G.hasElev)T.push(tile("Hills",`▲ ${G.up}′  ▼ ${G.dn}′`,"climb and drop, tee to basket"));
  if(G.rounds)T.push(tile("Your rounds here",String(G.rounds),G.mine?`best ${fmt(G.mine.rel)} (${G.mine.tot}), ${gdDay(G.mine.date)}`:""));
  if(G.rec)T.push(tile("Course record",`${G.rec.name} ${fmt(G.rec.rel)}`,`${G.rec.tot} strokes · ${gdDay(G.rec.date)}`));
  if(G.tough&&G.tough.d>0)T.push(tile("Your toughest hole",`#${G.tough.h.i+1}`,`${fmt(G.tough.d)} a round on average`));
  if(G.easy&&G.easy!==G.tough&&G.easy.d<=0)T.push(tile("Your best hole",`#${G.easy.h.i+1}`,`${fmt(G.easy.d)} a round on average`));
  let h=`<div class="gdname">${esc(c.name)}</div><div class="rcsub">${G.n} holes · par ${G.par}${G.len?` · ${ftText(G.len)}`:""} · ${G.mapped===G.n?"every hole mapped":`${G.mapped} of ${G.n} holes mapped`}</div>`;
  h+=`<h3>The course from above</h3>`+(guidePts(G).length>=2?`<div class="rcmapbox" id="gdmap"></div><div class="rcsub" style="margin:8px 0 0">White lines run from tee to basket, dotted lines are the walk to the next tee. Tap a hole number to open its page.</div><button type="button" class="gdsave" id="gdsave" hidden></button>`
    :`<div class="rchole">No tee or basket spots yet. Mark them from the Play screen as you play (two taps a hole) and this guide fills in with an aerial photo of the whole course.</div>`);
  h+=`<h3>Course facts</h3><div class="awards nums">${T.join("")}</div>`;
  h+=`<h3 id="gdbookh">Yardage book</h3><div class="rcholes" id="gdchips" role="group" aria-label="Jump to a hole">${G.H.map(x=>`<button type="button" data-gdh="${x.i}" aria-pressed="false" aria-label="Hole ${x.i+1}">${x.i+1}</button>`).join("")}</div>`+
    `<div class="gdbook" id="gdbook" tabindex="0" aria-label="Yardage book: swipe sideways to turn the page">${G.H.map(x=>guidePageHTML(G,x)).join("")}</div>`+
    `<div class="gdpager"><button type="button" id="gdprev">◀ Previous</button><span id="gdat"></span><button type="button" id="gdnext">Next ▶</button></div>`;
  h+=`<h3>Every hole at a glance</h3><div class="gdtab"><div class="gdrow hd"><span>Hole</span><span>Par</span><span>Feet</span><span>Hill</span><span>Your avg</span></div>${G.H.map(x=>`<button type="button" class="gdrow" data-gdh="${x.i}"><span class="num"><b>${x.i+1}</b></span><span class="num">${x.par}</span><span class="num">${x.ft||"–"}</span><span class="num">${x.dz==null?"–":Math.abs(x.dz)<3?"level":x.dz>0?"▲ "+x.dz+"′":"▼ "+(-x.dz)+"′"}</span><span class="num">${x.hist.n?x.hist.avg.toFixed(1):"–"}</span></button>`).join("")}`+
    `<div class="gdrow hd"><span>Total</span><span class="num">${G.par}</span><span class="num">${G.len?Math.round(G.len).toLocaleString():"–"}</span><span></span><span></span></div></div>`;
  h+=`<div class="rcsub" style="margin-top:16px" id="gdpnote">🖼 <b>Course poster</b> makes a picture of this course to print or post: the map, every hole's par and distance, and a code that loads the course into a friend's Chain Gang.</div>`;
  for(const u of gdPhotos)URL.revokeObjectURL(u);gdPhotos=[];
  $("guidebody").innerHTML=h+`<div style="height:10px"></div>`;
  if(!$("guide").open)$("guide").showModal();$("guide").scrollTop=0;
  guideGo(guideCur,false);paintGuideSave();
  if(toBook)$("gdbookh").scrollIntoView({block:"start"});
}
$("gdclose").onclick=$("gddone").onclick=()=>$("guide").close();
$("guide").addEventListener("close",()=>{for(const u of gdPhotos)URL.revokeObjectURL(u);gdPhotos=[];guideG=null});
$("guideb").onclick=()=>openGuide();
$("guidebody").addEventListener("click",e=>{
  if(e.target.closest("#gdprev")){guideGo(guideCur-1);return}
  if(e.target.closest("#gdnext")){guideGo(guideCur+1);return}
  if(e.target.closest("#gdsave")){guideSave();return}
  const b=e.target.closest("[data-gdh]");if(!b)return;
  guideGo(+b.dataset.gdh,false);if(!b.closest("#gdchips"))$("gdbookh").scrollIntoView({block:"start"});
});
// swiping the book sideways turns the page: when the scrolling settles, the nearest page becomes the current one
$("guidebody").addEventListener("scroll",e=>{if(e.target.id!=="gdbook")return;clearTimeout(gdScrollT);
  gdScrollT=setTimeout(()=>{const B=$("gdbook");if(!B||!guideG)return;const i=Math.max(0,Math.min(guideG.n-1,Math.round(B.scrollLeft/B.clientWidth)));if(i!==guideCur){guideCur=i;paintGuide()}},90)},true);
$("guidebody").addEventListener("keydown",e=>{if(e.target.id!=="gdbook")return;if(e.key==="ArrowRight"){e.preventDefault();guideGo(guideCur+1)}else if(e.key==="ArrowLeft"){e.preventDefault();guideGo(guideCur-1)}});
$("gdplay").onclick=()=>{const i=guideCur,on=playOrder().includes(i);$("guide").close();if(on){sel=i;wholeCourse=false}
  if($("play").open)renderCard();else{showTab("card");openPlay()}
  if(!on)$("msg").textContent=`Hole ${i+1} is not in today's holes. Change that under ⛳ on the card.`};
// ---- Keep the whole course's photo squares on the phone, for a round with no signal ----
function guideTiles(G){ // every photo square the guide and the hole maps use for this course
  const need=new Map(),add=(box,o,max)=>{const {z,r}=tileRange(box,o,0,max,true);for(let x=r[0];x<=r[1];x++)for(let y=r[2];y<=r[3];y++)need.set(`${z}/${x}/${y}`,[z,x,y])};
  const pts=guidePts(G);if(pts.length>=2){const F=fitBox(pts,90);F.box[3]+=F.box[2]/360*24;add(F.box,F.o,42);const FP=fitBox(pts,110,POSTER_MAP);add(FP.box,FP.o,42)}
  for(const h of G.H)if(h.tee&&h.basket){const F=holeFrame(h);add(F.photoBox,F.o,24)}
  return need;
}
// ---- Photos ahead of time ----
// A few seconds after a course with marked tees and baskets is picked (or a new spot is marked), its photo squares are saved quietly in the background:
// about 1 MB a course, once. The guide, the poster and the recap are then ready at once and work with no signal.
// Skipped for the built-in courses (their card map ships with the app), when aerial photos are off, with no signal, and when the phone asks apps to save data.
function warmCourse(){clearTimeout(warmT);warmT=setTimeout(()=>{
  try{if(!aerialOn()||navigator.onLine===false||(navigator.connection&&navigator.connection.saveData))return;
    if(draft.course in BUILTIN)return;const G=guideData(),pts=guidePts(G).length,id=G.key+":"+pts;if(pts<2||warmed.has(id))return;warmed.add(id);
    const need=guideTiles(G);tileLow=true;try{for(const [z,x,y] of need.values())tileURL(z,x,y)}finally{tileLow=false}
    // a minute later: squares that failed (weak signal) get another go, three rounds at most
    const n=(warmTries.get(id)||0)+1;warmTries.set(id,n);
    if(n<3)setTimeout(()=>{if([...need.keys()].some(k=>!(AERIAL&&AERIAL.set.has(k))&&(TILES.get(k)||{}).st!=="ok")){warmed.delete(id);if(draft.course===G.key)warmCourse()}},60000);
  }catch(e){console.error(e)}},3500)}
addEventListener("online",()=>{warmed.clear();warmTries.clear();warmCourse()}); // the signal is back: pick up where it stopped
async function guideSaved(G){
  const need=guideTiles(G);let have=0,set=new Set();
  try{set=new Set((await (await caches.open(TILE_CACHE)).keys()).map(r=>r.url))}catch{}
  for(const [k,[z,x,y]] of need)if((AERIAL&&AERIAL.set.has(k))||set.has(aerURL(z,x,y)))have++;
  return{need,have};
}
let gdSaving=false;
async function paintGuideSave(){
  const b=$("gdsave"),G=guideG;if(!b||!G||gdSaving)return;
  if(!aerialOn()){b.hidden=false;b.disabled=true;b.textContent="Aerial photos are switched off (Caddy page), so the maps here are drawn without them.";return}
  const S=await guideSaved(G);if(guideG!==G||!b.isConnected)return;const left=S.need.size-S.have;
  b.hidden=!S.need.size;b.disabled=!left;b.dataset.left=left;
  b.textContent=left?`⬇ Keep this course's photos on the phone for a round with no signal (${left} to download, about ${Math.max(.1,left*.018).toFixed(1)} MB)`:`✓ The aerial photos for all ${G.mapped} mapped holes are saved on this phone.`;
}
async function guideSave(){
  const G=guideG,b=$("gdsave");if(!G||gdSaving)return;gdSaving=true;b.disabled=true;
  const need=guideTiles(G),keys=[...need.keys()].filter(k=>!(AERIAL&&AERIAL.set.has(k)));for(const k of keys)tileURL(...need.get(k));
  const t0=Date.now();
  for(;;){const st=keys.map(k=>(TILES.get(k)||{}).st),wait=st.filter(s=>s==="wait").length,ok=st.filter(s=>s==="ok").length;
    if(b.isConnected)b.textContent=`Saving photos… ${ok} of ${keys.length}`;
    if(!wait||Date.now()-t0>120000||guideG!==G)break;await new Promise(r=>setTimeout(r,250))}
  gdSaving=false;if(guideG!==G)return;
  const bad=keys.filter(k=>(TILES.get(k)||{}).st!=="ok").length;await paintGuideSave();
  if(bad&&b.isConnected)b.textContent=`${bad} photo${bad===1?"":"s"} could not be downloaded. Tap to try again when the signal is better.`;
}

// ---- Course poster: one picture of the course to print or post. Map, every hole, and a code that loads the course into a friend's app. ----
const POSTER_MAP=980/1560; // the poster's map box: height over width
let posterPhoto=null;      // how the last poster's aerial photo went: {of, got} squares
async function guideMapCanvas(g,G,x,y,w,h,say){ // the overview map drawn straight onto the poster. Returns false when there is nothing to draw.
  const pts=guidePts(G);if(pts.length<2)return false;
  const F=fitBox(pts,110,h/w),[bx,by,bw]=F.box,k=w/bw,X=p=>x+(p[0]-bx)*k,Y=p=>y+(p[1]-by)*k,P=p=>toXY(p,F.o);
  const ph=await tilesFor(F.box,F.o,42,say),AV=aerialTiles(F.box,F.o,bw/360,0,42,true);
  g.save();g.beginPath();g.roundRect(x,y,w,h,30);g.clip();g.fillStyle="#0d4470";g.fillRect(x,y,w,h);
  let n=0;for(const t of AV.list){if(!t.safe)continue;try{const im=await loadImg(t.url);g.drawImage(im,x+(t.x-bx)*k,y+(t.y-by)*k,t.w*k+1,t.h*k+1);n++}catch{}}
  posterPhoto={of:ph.of,got:Math.min(n,ph.of)};
  if(n){g.fillStyle="rgba(8,47,78,.22)";g.fillRect(x,y,w,h)}
  g.lineCap="round";
  G.H.forEach((a,i)=>{const b=G.H[i+1];if(!b||!a.basket||!b.tee)return;const A=P(a.basket),B=P(b.tee);
    g.setLineDash([4,16]);g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=5;g.beginPath();g.moveTo(X(A),Y(A));g.lineTo(X(B),Y(B));g.stroke();g.setLineDash([])});
  for(const s of G.H){const T=s.tee&&P(s.tee),B=s.basket&&P(s.basket);
    if(T&&B){g.strokeStyle="rgba(8,47,78,.8)";g.lineWidth=17;g.beginPath();g.moveTo(X(T),Y(T));g.lineTo(X(B),Y(B));g.stroke();g.strokeStyle="#fff";g.lineWidth=8;g.beginPath();g.moveTo(X(T),Y(T));g.lineTo(X(B),Y(B));g.stroke()}
    if(T){g.fillStyle="#e3e7ea";g.strokeStyle="#0B416B";g.lineWidth=3.5;g.beginPath();g.roundRect(X(T)-18,Y(T)-11,36,22,5);g.fill();g.stroke()}}
  g.textAlign="center";
  for(const s of G.H){const at=s.basket?P(s.basket):s.tee?P(s.tee):null;if(!at)continue;const cy=Y(at)-(s.basket?0:34);
    g.fillStyle=s.basket?"#fa6e00":"#0B416B";g.strokeStyle="#fff";g.lineWidth=5;g.beginPath();g.arc(X(at),cy,30,0,7);g.fill();g.stroke();
    g.fillStyle="#fff";g.font="800 32px Montserrat, sans-serif";g.fillText(String(s.i+1),X(at),cy+11)}
  // scale bar and north arrow
  // the scale bar goes in whichever left corner has fewer tees and baskets under it
  const sb=bw>1500?500:bw>700?200:100,sw=sb*k+150,under=top=>pts.filter(q=>{const c=P(q),cx=X(c),cy=Y(c);return cx<x+24+sw+40&&(top?cy<y+24+50+40:cy>y+h-74-40)}).length,sy=under(false)<=under(true)?y+h-74:y+24;
  g.fillStyle="rgba(8,47,78,.75)";g.beginPath();g.roundRect(x+24,sy,sw,50,12);g.fill();
  g.strokeStyle="#fff";g.lineWidth=8;g.beginPath();g.moveTo(x+44,sy+26);g.lineTo(x+44+sb*k,sy+26);g.stroke();
  g.fillStyle="#fff";g.textAlign="left";g.font="700 28px system-ui, sans-serif";g.fillText(sb+" ft",x+62+sb*k,sy+36);
  g.fillStyle="rgba(8,47,78,.75)";g.beginPath();g.arc(x+w-60,y+60,36,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(x+w-60,y+34);g.lineTo(x+w-46,y+76);g.lineTo(x+w-60,y+67);g.lineTo(x+w-74,y+76);g.closePath();g.fill();
  if(n){g.font="500 22px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.9)";g.textAlign="right";g.fillText("Imagery: USGS",x+w-20,y+h-20)}
  g.restore();g.textAlign="left";return true;
}
async function guidePoster(G,say){posterPhoto=null;
  const W=1700,M=70,MONT="Montserrat, system-ui, sans-serif",SYS="system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",c=G.c;
  await document.fonts.load("800 40px Montserrat").catch(()=>{});
  const cv=document.createElement("canvas");cv.width=W;cv.height=2400;const g=cv.getContext("2d");
  const txt=(s,x,y,font,col,align="left",max)=>{g.font=font;g.fillStyle=col;g.textAlign=align;if(max)g.fillText(s,x,y,max);else g.fillText(s,x,y);g.textAlign="left"};
  g.fillStyle="#fff";g.fillRect(0,0,W,cv.height);
  // header
  const hd=g.createLinearGradient(0,0,0,300);hd.addColorStop(0,"#0F4F7C");hd.addColorStop(1,"#082f4e");g.fillStyle=hd;g.fillRect(0,0,W,300);g.fillStyle="#72AE5A";g.fillRect(0,300,W,12);
  txt("CHAIN",M,86,`800 34px ${MONT}`,"#fff");const cw=(g.font=`800 34px ${MONT}`,g.measureText("CHAIN ").width);txt("GANG",M+cw,86,`800 34px ${MONT}`,"#72AE5A");
  txt("COURSE GUIDE",W-M,86,`700 28px ${MONT}`,"rgba(255,255,255,.8)","right");
  const name=c.name.replace(/ \(\d+\)$/,"");let fs=104;g.font=`800 ${fs}px ${MONT}`;while(fs>48&&g.measureText(name).width>W-2*M){fs-=4;g.font=`800 ${fs}px ${MONT}`}
  txt(name,M,200,`800 ${fs}px ${MONT}`,"#fff");
  txt([`${G.n} holes`,`par ${G.par}`,G.len?`${ftText(G.len)} (${(G.len/5280).toFixed(2)} mi)`:"",G.hasElev?`▲ ${G.up}′ ▼ ${G.dn}′`:""].filter(Boolean).join("   ·   "),M,262,`600 36px ${SYS}`,"rgba(255,255,255,.92)");
  let y=352;
  // map
  const mh=Math.round((W-2*M)*POSTER_MAP);if(await guideMapCanvas(g,G,M,y,W-2*M,mh,say))y+=mh+44;
  // every hole: number, par, distance, hill
  const cols=G.n>18?4:3,rows=Math.ceil(G.n/cols),colW=(W-2*M)/cols,rh=G.n>27?44:50;
  txt("EVERY HOLE",M,y+8,`800 26px ${MONT}`,"#0B416B");y+=40;
  G.H.forEach((h,i)=>{const cx=M+Math.floor(i/rows)*colW,ry=y+(i%rows)*rh;
    if(i%rows%2===0){g.fillStyle="#eef5fc";g.beginPath();g.roundRect(cx,ry,colW-24,rh,8);g.fill()}
    g.fillStyle="#fa6e00";g.beginPath();g.arc(cx+30,ry+rh/2,rh*.36,0,7);g.fill();txt(String(h.i+1),cx+30,ry+rh/2+9,`800 ${Math.round(rh*.48)}px ${MONT}`,"#fff","center");
    txt(`Par ${h.par}`,cx+66,ry+rh/2+11,`700 30px ${MONT}`,"#0B416B");
    txt(h.ft?`${h.ft}′`:"",cx+colW*.62,ry+rh/2+11,`600 30px ${SYS}`,"#191919","right");
    txt(h.dz==null||Math.abs(h.dz)<3?"":h.dz>0?`▲ ${h.dz}′`:`▼ ${-h.dz}′`,cx+colW-40,ry+rh/2+10,`500 24px ${SYS}`,"#5f6b76","right")});
  y+=rows*rh+44;
  // the code: the whole course, or (when a course is too big for a code that prints well) the app itself
  let link=APP_URL,whole=false;try{const L=await courseLink(G.key);await loadScript("lib/qrcode.js");const q=qrcode(0,"L");q.addData(L);q.make();if(q.getModuleCount()<=121){link=L;whole=true}}catch{}
  const fh=440;g.fillStyle="#0B416B";g.beginPath();g.roundRect(M,y,W-2*M,fh,34);g.fill();
  let tx=M+50;
  try{await loadScript("lib/qrcode.js");const q=qrcode(0,whole?"L":"M");q.addData(link);q.make();const n=q.getModuleCount(),px=Math.floor(340/n),s=px*n,qx=M+40+Math.round((360-s)/2),qy=y+40+Math.round((360-s)/2);
    g.fillStyle="#fff";g.beginPath();g.roundRect(M+30,y+30,380,380,22);g.fill();g.fillStyle="#0B416B";
    for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))g.fillRect(qx+k*px,qy+r*px,px,px);tx=M+460}catch{}
  txt(whole?"Scan to load this course":"Scan to get Chain Gang",tx,y+110,`800 58px ${MONT}`,"#fff","left",W-M-tx-40);
  txt(whole?"Point your phone camera here. The pars, distances and map":"Point your phone camera here. A free disc golf scorecard",tx,y+176,`500 32px ${SYS}`,"rgba(255,255,255,.9)","left",W-M-tx-40);
  txt(whole?"open in Chain Gang, the free disc golf scorecard.":"with GPS distances, throw tracking and course maps.",tx,y+220,`500 32px ${SYS}`,"rgba(255,255,255,.9)","left",W-M-tx-40);
  txt("No account. No ads. Your scores stay on your phone.",tx,y+282,`600 30px ${SYS}`,"#8fd27a","left",W-M-tx-40);
  txt(APP_NAME,tx,y+352,`800 40px ${MONT}`,"#fff","left",W-M-tx-260);
  const mk=await markImage();if(mk)g.drawImage(mk,W-M-150,y+fh-128,98,70);txt("Powered by DANalytics",W-M-40,y+fh-34,`700 22px ${MONT}`,"rgba(255,255,255,.75)","right");
  y+=fh+M;
  const out=document.createElement("canvas");out.width=W;out.height=y;out.getContext("2d").drawImage(cv,0,0);
  return{blob:await new Promise(ok=>out.toBlob(ok,"image/png")),whole,w:W,h:y,photo:posterPhoto};
}
$("gdposter").onclick=async()=>{const G=guideG,b=$("gdposter");if(!G||b.disabled)return;const was=b.textContent,note=()=>$("gdpnote");b.disabled=true;b.textContent="Making the poster…";
  try{const P=await guidePoster(G,(got,of)=>{if(got>=of)return;b.textContent=`Photo ${got} of ${of}…`;
      if(note())note().textContent=`Getting the aerial photo for the poster: ${got} of ${of} squares so far. The first time takes a little while. After that the photo is kept on the phone.`});
    b.textContent="Making the poster…";const ph=P.photo,miss=ph?ph.of-ph.got:0;
    if(note()&&ph&&ph.of){note().textContent=miss?`The poster is made, but ${miss} of its ${ph.of} photo squares did not arrive (weak signal?). Tap 🖼 Poster again when the signal is better and the map fills in.`:"✓ The poster is made, with the aerial photo of the course.";
      if(miss)note().scrollIntoView({block:"nearest"})}
    await giveFile(P.blob,fileSlug(G.c.name.replace(/ \(\d+\)$/,"")).replace(/^-+|-+$/g,"")+"-course-guide.png",`${G.c.name}: course guide`)}catch(e){oops(e,"The poster hit a problem")}
  b.disabled=false;b.textContent=was};
// ---------- Course editor: new course, edit pars, share, import, delete ----------
let editKey=null,editRows=[];
const LETTERS="ABCDEFGH";
const parSel=(attr,v,label)=>`<select ${attr} aria-label="${label}">${[2,3,4,5,6].map(n=>`<option${n===v?" selected":""}>${n}</option>`).join("")}</select>`;
let editTwo=false; // true = this course has an Advanced par row too
// One par cell: just Par, or Int + Adv side by side when the course has two levels
const parCell=(key,par,par2,label)=>editTwo?`<span class="pp">${parSel(`data-par="${key}"`,par,label+" intermediate par")}${parSel(`data-par2="${key}"`,par2??par,label+" advanced par")}</span>`:parSel(`data-par="${key}"`,par,label+" par");
function drawRows(){
  $("ccount").value=editRows.length;
  $("ctwo").checked=editTwo;
  $("ctable").innerHTML=`<span class="th">Hole</span><span class="th">${editTwo?"Par: Int · Adv":"Par"}</span><span class="th">Distance (ft)</span><span class="th">Baskets</span>`+
    editRows.map((r,i)=>{
      if(!r.pos.length)return `<span class="hn2">${i+1}</span>${parCell(i,r.par,r.par2,`Hole ${i+1}`)}<input data-ft="${i}" type="number" min="0" max="2000" inputmode="numeric" value="${r.ft||""}" placeholder="optional" aria-label="Hole ${i+1} distance in feet"><button type="button" class="padd" data-padd="${i}" title="Add basket positions A, B, C">+ A/B</button>`;
      return `<span class="hn2">${i+1}</span><span class="sub">${r.pos.length} basket positions</span><button type="button" class="padd" data-padd="${i}" ${r.pos.length>=8?"disabled":""}>+ ${LETTERS[r.pos.length]||""}</button>`+
        r.pos.map((q,j)=>`<span class="pl">${q.id}</span>${parCell(i+":"+j,q.par,q.par2,`Hole ${i+1} basket ${q.id}`)}<input data-pft="${i}:${j}" type="number" min="0" max="2000" inputmode="numeric" value="${q.ft||""}" placeholder="optional" aria-label="Hole ${i+1} basket ${q.id} distance"><button type="button" class="pdel" data-pdel="${i}:${j}" aria-label="Remove basket ${q.id} from hole ${i+1}">×</button>`).join("");
    }).join("");
}
function setCount(n){n=Math.max(1,Math.min(36,n|0||1));while(editRows.length<n)editRows.push({par:3,ft:0,pos:[]});editRows.length=n;drawRows()}
function openEditor(key){
  editKey=key;const c=key?COURSES[key]:null;
  $("cedh").textContent=c?"Edit course":"New course";$("cname").value=c?c.name:"";
  editTwo=!!c&&hasLevels(c);
  editRows=c?c.par.map((p,i)=>({par:p,...(c.par2&&c.par2[i]!=null?{par2:c.par2[i]}:{}),ft:c.ft[i]||0,pos:JSON.parse(JSON.stringify((c.pos||{})[i+1]||[]))})):Array.from({length:18},()=>({par:3,ft:0,pos:[]}));
  $("cclear").hidden=!c||key in BUILTIN||!spotsOn(c); // built-in courses keep the spots they shipped with
  $("cdel").hidden=!c||Object.keys(COURSES).length<2;$("cshare").hidden=!c;$("cstick").hidden=!c;
  drawRows();$("ced").showModal();if(!c)$("cname").focus();
}
$("editc").onclick=()=>openEditor(draft.course);
$("ced").addEventListener("click",e=>{const b=e.target.closest("button[data-holes]");if(b)setCount(+b.dataset.holes);
  const ad=e.target.closest("button[data-padd]");
  if(ad){const r=editRows[+ad.dataset.padd];
    const p2=v=>v!=null?{par2:v}:{};
    if(!r.pos.length)r.pos=[{id:"A",par:r.par,...p2(r.par2),ft:r.ft||0},{id:"B",par:r.par,...p2(r.par2),ft:0}];
    else if(r.pos.length<8){const L=r.pos[r.pos.length-1];r.pos.push({id:LETTERS[r.pos.length],par:L.par,...p2(L.par2),ft:0})}
    drawRows();return}
  const dl=e.target.closest("button[data-pdel]");
  if(dl){const [i,j]=dl.dataset.pdel.split(":").map(Number),r=editRows[i];r.pos.splice(j,1);
    if(r.pos.length===1){r.par=r.pos[0].par;r.par2=r.pos[0].par2;r.ft=r.pos[0].ft;r.pos=[]} // one position left = a normal hole again
    r.pos.forEach((q,k)=>q.id=LETTERS[k]);drawRows()}});
$("ccount").onchange=e=>setCount(+e.target.value);
$("ctwo").onchange=e=>{editTwo=e.target.checked;drawRows()};
$("ctable").addEventListener("change",e=>{const t=e.target;
  for(const k of ["par","par2"])if(t.dataset[k]!==undefined){const [i,j]=t.dataset[k].split(":").map(Number),o=j==null?editRows[i]:editRows[i].pos[j];o[k]=+t.value}
  if(t.dataset.ft!==undefined)editRows[+t.dataset.ft].ft=Math.max(0,+t.value||0);
  if(t.dataset.pft){const [i,j]=t.dataset.pft.split(":").map(Number);editRows[i].pos[j].ft=Math.max(0,+t.value||0)}});
$("ccancel").onclick=()=>$("ced").close();
$("cedform").onsubmit=e=>{
  if(e.submitter&&e.submitter.value!=="save")return;
  const name=$("cname").value.trim();if(!name){e.preventDefault();$("cname").focus();return}
  const key=editKey||("c"+Date.now().toString(36)),old=COURSES[key]||{gps:{},notes:{}};
  const pos={};
  editRows.forEach((r,i)=>{if(r.pos.length)pos[i+1]=r.pos.map(q=>{const was=((old.pos||{})[i+1]||[]).find(o=>o.id===q.id)||{};const o={...was,id:q.id,par:q.par,ft:q.ft||0};delete o.par2;if(editTwo&&q.par2!=null&&q.par2!==q.par)o.par2=q.par2;return o})});
  const par2=editRows.map(r=>!r.pos.length&&editTwo&&r.par2!=null&&r.par2!==r.par?r.par2:null);
  // a hole with positions keeps position A's par and distance as its default
  COURSES[key]={...old,name,par:editRows.map(r=>r.pos.length?r.pos[0].par:r.par),ft:editRows.map(r=>r.pos.length?r.pos[0].ft||0:r.ft||0),pos,lastPos:old.lastPos||{},teeElev:old.teeElev||{}};
  if(par2.some(v=>v!=null))COURSES[key].par2=par2;else delete COURSES[key].par2;
  saveCourses();fillCourses();
  if(draft.course!==key){draft.course=key;draft.players.forEach(p=>p.scores=[]);sel=null;vb=null}
  saveDraft();renderCard();renderHist();$("msg").textContent=`${editKey?"Saved":"Created"} ${name}.`;
};
let cdelArm=0;
$("cdel").onclick=()=>{
  if(!editKey)return;
  if(!cdelArm){cdelArm=1;$("cdel").textContent="Tap again to delete";setTimeout(()=>{cdelArm=0;$("cdel").textContent="Delete"},3000);return}
  cdelArm=0;$("cdel").textContent="Delete";const name=COURSES[editKey].name;
  photoDB.keys().then(ks=>ks.filter(k=>String(k).startsWith(editKey+"|")).forEach(k=>photoDB.del(k))).catch(()=>{});
  delete COURSES[editKey];saveCourses();fillCourses();
  draft.course=Object.keys(COURSES)[0];draft.players.forEach(p=>p.scores=[]);sel=null;vb=null;saveDraft();
  $("ced").close();renderCard();renderHist();$("msg").textContent=`Deleted ${name}. Rounds you played there stay in your backup and CSV.`;
};
// ---------- Getting courses in and out: a file, a QR code, or the shared library ----------
// Whatever the source, a course goes through cleanCourse first: only fields the app knows, only numbers in a sane range.
function cleanCourse(c){
  if(!c||!Array.isArray(c.par)||!c.par.length||c.par.length>36)throw new Error("not a course");
  const n=c.par.length,pt=a=>Array.isArray(a)&&a.length>=2&&a.slice(0,2).every(v=>typeof v==="number"&&Number.isFinite(v))?a.slice(0,3).map(Number):null,isO=o=>o&&typeof o==="object"&&!Array.isArray(o);
  const holes=o=>Object.entries(isO(o)?o:{}).filter(([h])=>/^\d{1,2}$/.test(h)&&+h>=1&&+h<=n);
  const o={name:String(c.name||"Imported course").replace(/\s+/g," ").trim().slice(0,56)||"Imported course",par:c.par.map(v=>Math.max(2,Math.min(6,v|0||3))),ft:Array.from({length:n},(_,i)=>Math.max(0,(c.ft||[])[i]|0)),gps:{},notes:{},pos:{},lastPos:{},teeElev:{}};
  for(const [h,g] of holes(c.gps)){const t=pt(g&&g.tee),bk=pt(g&&g.basket);if(t||bk)o.gps[h]={...(t?{tee:t}:{}),...(bk?{basket:bk}:{})}}
  for(const [h,t] of holes(c.notes))if(typeof t==="string"&&t.trim())o.notes[h]=t.slice(0,300);
  for(const [h,L] of holes(c.pos))if(Array.isArray(L)&&L.length)o.pos[h]=L.slice(0,8).map((q,k)=>{q=isO(q)?q:{};const bk=pt(q.basket);return{id:LETTERS[k],par:Math.max(2,Math.min(6,q.par|0||3)),...(q.par2!=null?{par2:Math.max(2,Math.min(6,q.par2|0||3))}:{}),ft:Math.max(0,q.ft|0),...(bk?{basket:bk}:{}),...(typeof q.elev==="number"?{elev:q.elev}:{})}});
  for(const [h,v] of holes(c.lastPos))if(typeof v==="string"&&/^[A-H]$/.test(v))o.lastPos[h]=v;
  for(const [h,v] of holes(c.teeElev))if(typeof v==="number"&&Number.isFinite(v))o.teeElev[h]=v;
  {const M=cleanMarks(c.marks,n);if(Object.keys(M).length)o.marks=M}
  if(Array.isArray(c.par2))o.par2=Array.from({length:n},(_,i)=>c.par2[i]==null?null:Math.max(2,Math.min(6,c.par2[i]|0||3)));
  // elevation profiles someone already looked up: keep only well-formed numbers
  if(isO(c.elev)){const E=Object.fromEntries(Object.entries(c.elev).filter(([k])=>/^\d{1,2}[A-H]?$/.test(k)).map(([k,e])=>[k,e&&pt(e.tee)&&pt(e.basket)&&Array.isArray(e.profile)&&e.profile.length>1&&e.profile.length<=50&&e.profile.every(Number.isFinite)
    ?{tee:pt(e.tee).slice(0,2),basket:pt(e.basket).slice(0,2),profile:e.profile,src:e.src==="usgs"?"usgs":"open-meteo"}:null]).filter(([,e])=>e));if(Object.keys(E).length)o.elev=E}
  return o;
}
// Add a course to this phone and return its key. A name that is already taken gets "(2)".
function addCourse(c,extra){
  const o=cleanCourse(c),key="c"+Date.now().toString(36)+Math.random().toString(36).slice(2,4),base=o.name;let k=2;
  while(Object.values(COURSES).some(x=>x.name===o.name))o.name=`${base} (${k++})`;
  COURSES[key]={...o,...(extra||{})};saveCourses();fillCourses();return key;
}
// Copy tee and basket spots from one version of a course into another, only where the target has none. Returns how many were added.
function mergeSpots(into,from){
  let n=0;
  for(const [h,g] of Object.entries(from.gps||{})){const m=(into.gps[h]=into.gps[h]||{});for(const w of ["tee","basket"])if(g[w]&&!m[w]){m[w]=g[w];n++}}
  for(const [h,L] of Object.entries(from.pos||{})){const mine=(into.pos[h]=into.pos[h]||[]);for(const q of L){const x=mine.find(y=>y.id===q.id);if(!x){mine.push(q);n++}else if(q.basket&&!x.basket){x.basket=q.basket;n++}}}
  for(const [h,t] of Object.entries(from.notes||{}))if(!into.notes[h])into.notes[h]=t;
  for(const [k,e] of Object.entries(from.elev||{})){into.elev=into.elev||{};if(!into.elev[k])into.elev[k]=e}
  n+=mergeMarks(into,from);
  return n;
}
// Switch the card to a course, unless a round is under way (then it just waits in the course list)
function useCourse(key){
  if(busyRound()&&draft.course!==key)return false;
  draft.course=key;draft.holes=null;draft.start=null;draft.throws=[];draft.pos={};draft.players.forEach(p=>p.scores=[]);sel=null;vb=null;saveDraft();renderCard();renderHist();return true;
}
// What travels when a course is shared: the course itself and nothing about the person
const courseBody=(c,notes=true)=>({name:c.name,par:c.par,ft:c.ft,gps:c.gps,notes:notes?shareNotes(c):{},pos:c.pos,lastPos:c.lastPos,teeElev:c.teeElev,...(c.par2?{par2:c.par2}:{}),...(c.elev?{elev:c.elev}:{}),...(Object.keys(shareMarks(c)).length?{marks:shareMarks(c)}:{})});

// The Share course button opens a small menu: QR code, file, or (when the library is switched on) everyone
$("cshare").onclick=()=>{
  const c=COURSES[editKey];if(!c)return;const g=Object.values(c.gps||{}).filter(x=>x.tee||x.basket).length;
  $("cshh").textContent="Share "+c.name;$("cshsub").textContent=`${c.par.length} holes · par ${sum(c.par)}${g?` · ${g} mapped`:" · no tee or basket spots marked yet"}`;
  $("cshopts").hidden=false;$("cshqrbox").hidden=true;$("cshpub").hidden=!LIB_ON;
  if(LIB_ON){const S=ls.get("cg-shared",{})[editKey];$("cshpub").querySelector("small").textContent=S?`Sent for review ${whenTxt(S.t)}. You can send it again if you changed it.`:c.lib?"Suggest your changes as an update to the shared course.":"Send it to the Chain Gang course library. A person checks it before it appears."}
  $("cshd").showModal();
};
$("cshfile").onclick=async()=>{
  const c=COURSES[editKey];if(!c)return;
  const body={app:"chain-gang",type:"course",version:1,course:courseBody(c)};
  const fname=c.name.replace(/[^\w-]+/g,"-").replace(/^-|-$/g,"").toLowerCase()+".chaingang.json";
  const file=new File([JSON.stringify(body,null,1)],fname,{type:"application/json"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:c.name,text:`${c.name} for Chain Gang, the free disc golf scorecard`});count("course-shared-file");$("cshd").close();return}}catch(err){if(err&&err.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);count("course-shared-file");
  $("cshd").close();$("msg").textContent=`Saved ${fname}. Send it to a friend and they can tap Import course.`;
};
// The whole course as a link, small enough for a QR code. Notes and hill profiles are left out to keep the code easy to scan.
// A course packed small: places rounded to about 3 feet, empty parts left out. Used by the course link and by Swap courses.
function packCourse(c){
  const pt=p=>p?[r5(p[0]),r5(p[1])]:0,g={},pos={};
  for(const [h,x] of Object.entries(c.gps||{}))if(x&&(x.tee||x.basket))g[h]=[pt(x.tee),pt(x.basket)];
  for(const [h,L] of Object.entries(c.pos||{}))if(L&&L.length)pos[h]=L.map(q=>({id:q.id,par:q.par,...(q.par2!=null?{par2:q.par2}:{}),...(q.ft?{ft:q.ft}:{}),...(q.basket?{basket:pt(q.basket)}:{})}));
  const mk={};for(const [h,L] of Object.entries(shareMarks(c)))if(L&&L.length)mk[h]=L.map(m=>[m.k,r5(m.pt[0]),r5(m.pt[1]),...(m.txt?[m.txt]:[])]);
  return{v:1,n:c.name,p:c.par,...(Object.keys(mk).length?{m:mk}:{}),...((c.ft||[]).some(Boolean)?{f:c.ft}:{}),...(c.par2?{q:c.par2}:{}),...(Object.keys(pos).length?{o:pos}:{}),g};
}
// ...and unpacked again, checked and tidied on the way in
function unpackCourse(P){
  if(!P||P.v!==1||!Array.isArray(P.p))throw new Error("not a course");
  const gps={};for(const [h,x] of Object.entries(P.g&&typeof P.g==="object"?P.g:{}))if(Array.isArray(x))gps[h]={...(x[0]?{tee:x[0]}:{}),...(x[1]?{basket:x[1]}:{})};
  const marks={};for(const [h,L] of Object.entries(P.m&&typeof P.m==="object"?P.m:{}))if(Array.isArray(L))marks[h]=L.filter(Array.isArray).map((x,k)=>({id:`m${h}x${k}`,k:x[0],pt:[x[1],x[2]],txt:x[3]}));
  return cleanCourse({name:P.n,par:P.p,ft:P.f,par2:P.q,pos:P.o,gps,marks});
}
async function courseLink(key){return APP_URL+"#course="+b64u.enc(await zip(JSON.stringify(packCourse(COURSES[key]))))}
let cshLink="";
$("cshqr").onclick=async()=>{
  try{await loadScript("lib/qrcode.js");cshLink=await courseLink(editKey);
    $("cshqrimg").innerHTML=qrSVG(cshLink,"L").svg;$("cshopts").hidden=true;$("cshqrbox").hidden=false;
    $("cshqrnote").textContent="Your friend opens their phone camera and points it here. Turn your screen brightness up if it struggles.";
    count("course-shared-qr");
  }catch(err){$("cshsub").textContent="Couldn't make the code: "+(err.message||err)}
};
$("cshback").onclick=()=>{$("cshopts").hidden=false;$("cshqrbox").hidden=true};
$("cshcopy").onclick=async()=>{try{await navigator.clipboard.writeText(cshLink);$("cshqrnote").textContent="Link copied. Paste it in a text to your friend."}catch{$("cshqrnote").textContent=cshLink}};
// Opening a course link (from a QR code or a text)
async function courseFromLink(){
  const m=/#course=([\w-]+)/.exec(location.hash);if(!m)return;history.replaceState(null,"",location.pathname+location.search);
  try{const o=unpackCourse(JSON.parse(await zip(b64u.dec(m[1]),true)));
    // same name and same pars = this phone already has the course: fill in the spots it lacks instead of adding a twin
    let key=Object.keys(COURSES).find(k=>COURSES[k].name===o.name&&COURSES[k].par.join()===o.par.join()),said;
    if(key){const n=mergeSpots(COURSES[key],o);saveCourses();said=`You already have ${esc(o.name)}.${n?` Added ${n} tee and basket spot${n>1?"s":""} it was missing.`:""}`}
    else{key=addCourse(o);said=`🥏 Added <b>${esc(COURSES[key].name)}</b>: ${o.par.length} holes, par ${sum(o.par)}.`}
    const on=useCourse(key);
    $("msg").innerHTML=said+(on?"":` It's in your course list for after this round.`);
  }catch{$("msg").textContent="That link isn't a Chain Gang course."}
}

// ---------- Swap courses, phone to phone, with no server ----------
// One phone shows its courses as a loop of QR codes. The other phone's camera reads them: first a short list (names and sizes),
// then each course in a few pieces. Courses the scanning phone already has are skipped. Nothing leaves either phone except course details.
// A code reads "CG2:<loop id>:<m or course number>:<piece>/<pieces>:<data>".
const SWAP_CHUNK=300;
const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)}; // a short fingerprint of some text
const courseSig=c=>fnv(JSON.stringify(packCourse(c)));
const spotCount=c=>Object.values(c.gps||{}).reduce((n,x)=>n+(x.tee?1:0)+(x.basket?1:0),0)+Object.values(c.pos||{}).reduce((n,L)=>n+L.filter(q=>q.basket).length,0);
// Worth offering: every course you made or added, and a built-in course once you have marked spots on it
const swapKeys=()=>Object.keys(COURSES).filter(k=>!(k in BUILTIN)||courseSig(COURSES[k])!==courseSig(BUILTIN[k]));
let swTimer=0,swStop=null,swSel=null,swGot=null,swMode="show";
async function swapShow(){
  clearInterval(swTimer);swTimer=0;
  const all=swapKeys();if(!swSel)swSel=new Set(all);for(const k of [...swSel])if(!all.includes(k))swSel.delete(k);
  $("swmine").innerHTML=all.map(k=>{const c=COURSES[k],n=spotCount(c);return `<label class="swrow"><input type="checkbox" data-swk="${esc(k)}"${swSel.has(k)?" checked":""}><span><b>${esc(c.name)}</b><small>${c.par.length} holes · par ${sum(c.par)} · ${n?n+" tee and basket spot"+(n===1?"":"s"):"no spots marked yet"}</small></span></label>`}).join("");
  const keys=all.filter(k=>swSel.has(k));$("swqrwrap").hidden=!keys.length;
  if(!keys.length){$("swinfo").textContent=all.length?"Tick at least one course to show a code.":"There is nothing of your own to show yet: this phone only has the courses that come with the app, unchanged. Mark a tee or basket, or make a course, and it appears here. You can still scan theirs.";return}
  try{await loadScript("lib/qrcode.js");
    const sid=Math.random().toString(36).slice(2,6),split=(tag,d)=>{const n=Math.ceil(d.length/SWAP_CHUNK);return Array.from({length:n},(_,i)=>`CG2:${sid}:${tag}:${i+1}/${n}:${d.slice(i*SWAP_CHUNK,(i+1)*SWAP_CHUNK)}`)};
    const packs=[];for(const k of keys){const js=JSON.stringify(packCourse(COURSES[k]));packs.push({c:COURSES[k],sig:fnv(js),data:b64u.enc(await zip(js))})}
    const man=b64u.enc(await zip(JSON.stringify({v:1,c:packs.map(p=>[p.c.name,p.c.par.length,sum(p.c.par),spotCount(p.c),p.sig,Math.ceil(p.data.length/SWAP_CHUNK)])})));
    const M=split("m",man),F=packs.flatMap((p,k)=>split(k,p.data)),seq=[];
    F.forEach((x,i)=>{if(i%5===0)seq.push(...M);seq.push(x)}); // the list comes round often, so their phone can show it straight away
    if(swMode!=="show"||!$("swapd").open)return;
    let i=0;drawQR(seq[0],$("swqr"));swTimer=setInterval(()=>{i=(i+1)%seq.length;drawQR(seq[i],$("swqr"))},380);
    $("swinfo").textContent=`${keys.length} course${keys.length===1?"":"s"} in ${M.length+F.length} codes on a loop. Hold this phone steady and turn the brightness up. On their phone: course list, Swap courses, Scan theirs.`;
  }catch(err){$("swinfo").textContent="⚠ Couldn't make the code: "+(err.message||err)}
}
$("swmine").addEventListener("change",e=>{const k=e.target.dataset.swk;if(!k)return;e.target.checked?swSel.add(k):swSel.delete(k);swapShow()});
// The camera: hands every code it sees to onText. Returns a function that turns the camera off.
async function qrCamera(video,onText,say){
  if(!navigator.mediaDevices||!isSecureContext){say("The camera needs the installed app or an https:// address.");return null}
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false})}catch{say("Camera permission was blocked. Allow it in your browser settings, then tap Scan again.");return null}
  video.srcObject=stream;await video.play().catch(()=>{});
  // Android Chrome has a built-in QR reader; everything else (iPhone too) uses jsQR
  let det=null;try{if("BarcodeDetector" in window)det=new BarcodeDetector({formats:["qr_code"]})}catch{}
  if(!det)await loadScript("lib/jsQR.js");
  const cv=document.createElement("canvas"),g=cv.getContext("2d",{willReadFrequently:true});let on=true,last=0,raf=0;
  const tick=async now=>{if(!on)return;raf=requestAnimationFrame(tick);if(now-last<90||video.readyState<2)return;last=now;let txt=null;
    try{if(det){const r=await det.detect(video);txt=r[0]&&r[0].rawValue}
      else{const w=Math.min(640,video.videoWidth),h=Math.round(video.videoHeight*w/video.videoWidth);cv.width=w;cv.height=h;g.drawImage(video,0,0,w,h);const r=jsQR(g.getImageData(0,0,w,h).data,w,h,{inversionAttempts:"dontInvert"});txt=r&&r.data}}catch{}
    if(txt&&on)onText(txt)};
  raf=requestAnimationFrame(tick);
  return()=>{on=false;cancelAnimationFrame(raf);stream.getTracks().forEach(t=>t.stop());video.srcObject=null};
}
function swapStopCam(){if(swStop){swStop();swStop=null}$("swbox").hidden=true}
async function swapScan(){
  swapStopCam();swGot=null;renderSwap();$("swbox").hidden=false;$("swagain").hidden=true;
  const say=t=>{$("swsay").textContent=t};say("Point the camera at the code on their screen and hold still.");
  swStop=await qrCamera($("swv"),txt=>{
    if(/^https?:\/\/[^#\s]+#(tee|join|chal|course)=/.test(txt)){$("swapd").close();location.hash=new URL(txt).hash;return} // a single course, sticker or invite code
    if(/^CG1:/.test(txt)){say("That is a group sync code for scores. Use 👥 Group sync to scan it.");return}
    swapFrame(txt)},say);
  if(!swStop){$("swbox").hidden=true;$("swagain").hidden=false}
  if(swMode!=="scan"||!$("swapd").open)swapStopCam();
}
// One code from the other phone's loop
function swapFrame(txt){
  const m=/^CG2:(\w{1,8}):(m|\d{1,2}):(\d{1,3})\/(\d{1,3}):([\w-]+)$/.exec(txt);if(!m)return;
  const [,sid,tag,is,ns,d]=m,i=+is,n=+ns;if(!n||n>80||i<1||i>n)return;
  if(!swGot||swGot.sid!==sid)swGot={sid,man:{},list:null,parts:{},done:{},pick:new Set(),applied:null};
  const G=swGot;if(G.applied)return;
  if(tag==="m"){if(G.list||G.manBusy||G.man[i])return;G.man[i]=d;if(Object.keys(G.man).length>=n){G.manBusy=true;swapList(G,n)}}
  else{const k=+tag;if(G.done[k]||(G.list&&(!G.list[k]||G.list[k].same)))return;const P=(G.parts[k]=G.parts[k]||{n,p:{}});if(P.p[i]||P.busy)return;P.p[i]=d;if(Object.keys(P.p).length>=P.n){P.busy=true;swapCourse(G,k)}}
  renderSwap();
}
async function swapList(G,n){
  try{const M=JSON.parse(await zip(b64u.dec([...Array(n).keys()].map(k=>G.man[k+1]).join("")),true));if(!M||M.v!==1||!Array.isArray(M.c))throw 0;
    const mine=new Set(Object.values(COURSES).map(courseSig));
    G.list=M.c.slice(0,40).map(x=>{x=Array.isArray(x)?x:[];return{name:String(x[0]||"Course").replace(/\s+/g," ").trim().slice(0,56),holes:x[1]|0,par:x[2]|0,spots:x[3]|0,same:mine.has(String(x[4])),fr:Math.max(1,x[5]|0)}});
  }catch{G.man={};G.manBusy=false} // a damaged list: wait for it to come round again
  swapCheck(G);
}
async function swapCourse(G,k){
  const P=G.parts[k];
  try{const o=unpackCourse(JSON.parse(await zip(b64u.dec([...Array(P.n).keys()].map(j=>P.p[j+1]).join("")),true)));
    // same name and same pars = you already have this course: see if theirs knows spots yours doesn't
    const key=Object.keys(COURSES).find(x=>COURSES[x].name===o.name&&COURSES[x].par.join()===o.par.join());
    let add=0;if(key){const tmp=JSON.parse(JSON.stringify(COURSES[key]));tmp.notes=tmp.notes||{};add=mergeSpots(tmp,o)}
    G.done[k]={o,key,add};if(!key||add)G.pick.add(k);
  }catch{G.parts[k]={n:P.n,p:{}}} // a damaged piece: collect this course again
  swapCheck(G);
}
function swapCheck(G){
  if(G!==swGot)return;
  if(G.list&&G.list.every((x,k)=>x.same||G.done[k])){swapStopCam();
    const n=G.list.filter((x,k)=>G.done[k]&&(!G.done[k].key||G.done[k].add)).length;
    $("swsay").textContent=n?"✅ Got their whole list. Untick anything you don't want, then tap the button.":"✅ Got their whole list. You already have everything on it.";$("swagain").hidden=false}
  renderSwap();
}
function renderSwap(){
  const G=swGot,box=$("swtheirs"),btn=$("swtake");
  if(!G){box.innerHTML="";btn.hidden=true;return}
  if(!G.list){const got=Object.values(G.parts).reduce((n,P)=>n+Object.keys(P.p).length,0)+Object.keys(G.man).length;
    box.innerHTML=`<div class="swrow"><span class="ic">⏳</span><span>Reading their course list…<small>${got} code${got===1?"":"s"} so far. Keep holding still.</small></span></div>`;btn.hidden=true;return}
  box.innerHTML=G.list.map((x,k)=>{const D=G.done[k],P=G.parts[k],have=P?Object.keys(P.p).length:0,size=`${x.holes} holes · par ${x.par}`;
    if(G.applied&&G.applied.has(k))return `<div class="swrow"><span class="ic">✅</span><span><b>${esc(x.name)}</b><small>${D.key?"Spots added to your copy":"Added to your phone"}</small></span></div>`;
    if(x.same||(D&&D.key&&!D.add))return `<div class="swrow"><span class="ic">✓</span><span><b>${esc(x.name)}</b><small>You already have this one · ${size}</small></span></div>`;
    if(D)return `<label class="swrow${D.key?"":" new"}"><input type="checkbox" data-swp="${k}"${G.pick.has(k)?" checked":""}><span><b>${esc(D.o.name)}</b><small>${D.key?`You have it. Theirs adds ${D.add} tee and basket spot${D.add===1?"":"s"} yours is missing.`:`${size} · ${x.spots?x.spots+" tee and basket spot"+(x.spots===1?"":"s"):"no spots marked"}`}</small></span></label>`;
    return `<div class="swrow"><span class="ic">⏳</span><span><b>${esc(x.name)}</b><small>${size} · receiving ${have} of ${x.fr}</small><span class="bar"><i style="width:${Math.round(100*have/x.fr)}%"></i></span></span></div>`}).join("");
  const P=[...G.pick].filter(k=>G.done[k]&&!(G.applied&&G.applied.has(k))),nNew=P.filter(k=>!G.done[k].key).length,nUp=P.length-nNew;
  btn.hidden=!P.length;btn.textContent=[nNew?`Add ${nNew} course${nNew===1?"":"s"}`:"",nUp?`${nNew?"update":"Update"} ${nUp} of mine`:""].filter(Boolean).join(" and ");
}
$("swtheirs").addEventListener("change",e=>{const k=e.target.dataset.swp;if(k==null||!swGot)return;e.target.checked?swGot.pick.add(+k):swGot.pick.delete(+k);renderSwap()});
$("swtake").onclick=()=>{const G=swGot;if(!G)return;const names=[];let spots=0;G.applied=G.applied||new Set();
  for(const k of [...G.pick]){const D=G.done[k];if(!D||G.applied.has(k))continue;
    if(D.key&&COURSES[D.key]){spots+=mergeSpots(COURSES[D.key],D.o)}else{const key=addCourse(D.o);names.push(COURSES[key].name)}
    G.applied.add(k)}
  saveCourses();fillCourses();$("course").value=draft.course;renderCard();swapStopCam();
  const said=[names.length?`Added ${names.length} course${names.length===1?"":"s"}: ${names.join(", ")}.`:"",spots?`Added ${spots} tee and basket spot${spots===1?"":"s"} to courses you already had.`:""].filter(Boolean).join(" ");
  $("swsay").textContent="✅ "+said+" They are in your course list. Tap Show my courses to return the favor.";$("msg").textContent="🔁 "+said;$("swagain").hidden=false;renderSwap()};
$("swagain").onclick=()=>swapScan();
function swapMode(m){swMode=m;$("swapmode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sw===m));$("swshow").hidden=m!=="show";$("swscan").hidden=m!=="scan";
  if(m==="show"){swapStopCam();swapShow()}else{clearInterval(swTimer);swTimer=0;swapScan()}}
function openSwap(m){if(!$("swapd").open)$("swapd").showModal();swapMode(m||"show")}
$("swapmode").addEventListener("click",e=>{const x=e.target.closest("[data-sw]");if(x)swapMode(x.dataset.sw)});
$("swapd").addEventListener("close",()=>{clearInterval(swTimer);swTimer=0;swapStopCam()});
$("cshswap").onclick=()=>{$("cshd").close();if($("ced").open)$("ced").close();openSwap("show")};
$("cimportb").onclick=()=>$("cimport").click();
$("cimport").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  try{const d=JSON.parse(await f.text());if(d.type!=="course")throw 0;
    const key=addCourse(d.course);draft.course=key;draft.players.forEach(p=>p.scores=[]);sel=null;vb=null;saveDraft();
    $("ced").close();renderCard();renderHist();$("msg").textContent=`Imported ${COURSES[key].name}.`;
  }catch{$("msg").textContent="That file isn't a Chain Gang course."}
};

// ---------- The shared course library (only when LIBRARY_FILE or LIBRARY_API is set) ----------
// Share with everyone: show exactly what will be sent, then post it to the review line.
function openPublish(){
  const c=COURSES[editKey];if(!c)return;
  const g=Object.values(c.gps||{}).reduce((a,x)=>a+(x.tee?1:0)+(x.basket?1:0),0)+Object.values(c.pos||{}).reduce((a,L)=>a+L.filter(q=>q.basket).length,0),N=Object.entries(c.notes||{}).filter(([,t])=>t);
  $("pubh").textContent=c.lib?"🌍 Suggest an update":"🌍 Share with everyone";
  $("pubbody").innerHTML=`<p style="margin:0 0 6px">${c.lib?"Your version goes to the review line as an update to the shared course.":"Your course goes to a review line. Once a person has checked it, every Chain Gang player can find it."} This is what is sent:</p>
    <table class="pubtab"><tr><td>Course</td><td><b>${esc(c.name)}</b> · ${c.par.length} holes · par ${sum(c.par)}</td></tr>
    <tr><td>Pars</td><td class="num">${c.par.join(" ")}</td></tr>
    ${c.ft.some(Boolean)?`<tr><td>Distances</td><td class="num">${c.ft.map(v=>v||"–").join(" ")}</td></tr>`:""}
    <tr><td>Map</td><td>${g?`${g} tee and basket spots (where the tees and baskets are)`:"No tee or basket spots yet. The course is much more useful with them: mark a few first if you can."}${c.elev?", plus the hill profiles":""}</td></tr>
    ${N.length?`<tr><td>Notes</td><td>${N.map(([h,t])=>`<b>${h}:</b> ${esc(t)}`).join("<br>")}</td></tr>`:""}</table>
    <p class="pubnever">🔒 <b>Never sent:</b> photos, rounds, scores, player names, discs, or where you are right now. Nothing about you is stored with the course.</p>`;
  $("pubnotesl").hidden=!N.length;$("pubnotes").checked=true;$("pubcredit").value=ls.get("cg-credit","");$("pubweb").value="";$("pubmsg").textContent="";$("pubgo").hidden=false;$("pubgo").disabled=false;$("pubcancel").textContent="Cancel";
  $("cshd").close();$("pubd").showModal();
}
$("cshpub").onclick=openPublish;
$("pubgo").onclick=async()=>{
  const key=editKey,c=COURSES[key];if(!c)return;const credit=$("pubcredit").value.trim();ls.set("cg-credit",credit);
  $("pubgo").disabled=true;$("pubmsg").textContent="Sending…";
  try{
    if(!navigator.onLine)throw new Error("You're offline. Try again when you have signal.");
    let j={};const body=courseBody(c,$("pubnotes").checked);
    if(LIBRARY_API){
      const r=await fetch(LIBRARY_API+"/courses/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({course:body,credit,...(c.lib?{parent:c.lib.id}:{}),website:$("pubweb").value})});
      j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||"The library didn't accept it. Try again in a minute.");
    }else{
      // The library is files on the site, so the course goes by form to the person who looks after it:
      // "link" opens the course in Chain Gang with one tap (to look it over), "course" is the whole course, packed small, for the library file.
      const pk=async o=>b64u.enc(await zip(JSON.stringify(o))),spots=Object.values(c.gps||{}).reduce((a,x)=>a+(x.tee?1:0)+(x.basket?1:0),0);
      try{await postIdea({"form-name":"course-share",subject:`[Chain Gang] Course for the library: ${c.name}`,app:"Chain Gang","course-name":c.name,
        summary:`${c.par.length} holes, par ${sum(c.par)}, ${spots} tee and basket spots`,"mapped-by":credit,"update-of":c.lib?String(c.lib.id):"",
        link:APP_URL+"#course="+await pk(packCourse(body)),course:await pk(body),"bot-field":$("pubweb").value})}
      catch{throw new Error("It didn't go through. Check your signal and try again in a minute.")}
    }
    ls.set("cg-shared",{...ls.get("cg-shared",{}),[key]:{id:j.id||0,t:Date.now()}});
    count("course-shared-library");$("pubmsg").textContent="✅ Sent. It is waiting for review and will show up in the Course library once it's approved. Thank you for mapping it.";$("pubgo").hidden=true;$("pubcancel").textContent="Done";
  }catch(err){$("pubmsg").textContent="⚠️ "+(err.message||err);$("pubgo").disabled=false}
};
// Browse and add shared courses. The list is kept on the phone, so it still opens with no signal.
let libList=[],libPos=null;
const libMine=id=>Object.keys(COURSES).find(k=>COURSES[k].lib&&COURSES[k].lib.id===id);
function renderLib(){
  const q=$("libq").value.trim().toLowerCase();let L=libList.filter(c=>!q||(c.name+" "+(c.place||"")).toLowerCase().includes(q));
  if(libPos)L=L.map(c=>({...c,mi:c.lat!=null?feet(libPos,[c.lat,c.lon])/5280:null})).sort((a,b)=>(a.mi??1e9)-(b.mi??1e9));
  $("libnear").setAttribute("aria-pressed",!!libPos);
  $("liblist").innerHTML=L.length?L.slice(0,150).map(c=>{const k=libMine(c.id),cur=k&&COURSES[k].lib.v>=c.v;
    return `<div class="librow"><div><b>${esc(c.name)}</b><small>${c.place?esc(c.place)+" · ":""}${c.holes} holes · par ${c.par}${c.mi!=null?` · ${c.mi<10?c.mi.toFixed(1):Math.round(c.mi)} mi away`:""}${c.credit?` · mapped by ${esc(c.credit)}`:""}</small></div><button type="button" data-lib="${c.id}"${cur?" disabled":""}>${k?cur?"✓ On this phone":"⬇ Update":"⬇ Add"}</button></div>`}).join("")
    :`<p class="note">${libList.length?"No course matches that search.":"No shared courses yet. Be the first: open ✎ Course, then Share course."}</p>`;
}
async function openLibrary(){
  const C=ls.get("cg-lib",null);libList=C?C.courses:[];$("libq").value="";$("libmsg").textContent=C?"":"Loading…";renderLib();$("libd").showModal();
  try{const r=await fetch(LIBRARY_API?LIBRARY_API+"/courses":LIBRARY_FILE,{cache:"no-cache"});if(!r.ok)throw 0;const j=await r.json();if(!Array.isArray(j.courses))throw 0;
    libList=j.courses.filter(c=>c&&Number.isFinite(c.id)&&typeof c.name==="string");ls.set("cg-lib",{t:Date.now(),courses:libList});$("libmsg").textContent=libList.length?`${plural(libList.length,"course")} shared so far.`:""}
  catch{$("libmsg").textContent=C?`No signal: showing the list saved ${whenTxt(C.t)}. Adding a course needs signal.`:"Couldn't reach the course library. Check your signal and try again."}
  renderLib();
}
$("libq").oninput=renderLib;
$("libnear").onclick=async()=>{
  if(libPos){libPos=null;renderLib();return}
  $("libmsg").textContent="Finding you…";
  try{const f=await getFix();libPos=f.pt.slice(0,2);$("libmsg").textContent="Closest courses first. Your location stays on this phone."}catch(err){$("libmsg").textContent=err.message||"Couldn't get a GPS fix."}
  renderLib();
};
$("liblist").addEventListener("click",async e=>{
  const b=e.target.closest("[data-lib]");if(!b)return;const id=+b.dataset.lib;b.disabled=true;b.textContent="Adding…";
  try{const r=await fetch(libURL(id),{cache:"no-cache"}).catch(()=>{throw new Error("Couldn't download it. Check your signal.")});if(!r.ok)throw new Error(r.status===404?"That course is no longer in the library.":"Couldn't download it. Check your signal.");
    const j=await r.json(),o=cleanCourse(j.course),lib={id,v:j.v|0||1},have=libMine(id);let key=have;
    if(have){const old=COURSES[have];mergeSpots(o,old);COURSES[have]={...o,name:old.name,lib};saveCourses();fillCourses();vb=null;renderCard();$("libmsg").textContent=`Updated ${old.name}. Spots and notes you added yourself were kept.`}
    else{key=addCourse(o,{lib});const on=useCourse(key);$("libmsg").innerHTML=`🥏 Added <b>${esc(COURSES[key].name)}</b>.${on?" Your card is on it now.":" It's in your course list for after this round."}`}
  }catch(err){$("libmsg").textContent="⚠️ "+(err.message||err)}
  renderLib();
});


// ---------- Ace! A score of 1 sets off the party ----------
let aceT=0,aceNow=null,actx=null;
const ordN=n=>n+(n%100>10&&n%100<14?"th":["th","st","nd","rd"][n%10]||"th");
function aceWatch(){
  const A=draft.aced=draft.aced||[],ON=new Set(played()),hit=[];
  // An ace needs a finished hole: a score of 1 typed by hand, or one marked throw that went in the basket.
  // A drive that is still lying in the fairway is not an ace.
  const real=(p,i)=>{const L=draft.throws.filter(t=>t.h===i&&t.p===p.name);return !L.length||(L.length===1&&!!L[0].made&&!penOf(p.name,i))};
  draft.players.forEach(p=>p.scores.forEach((s,i)=>{if(s===1&&ON.has(i)&&!A.includes(p.name+"|"+i)&&real(p,i))hit.push([p.name,i])}));
  clearTimeout(aceT);if(!hit.length)return;
  // wait a beat: tapping − down through 1 to clear a score shouldn't start a party
  aceT=setTimeout(()=>{const [n,i]=hit[0],p=draft.players.find(q=>q.name===n);if(!p||p.scores[i]!==1||!real(p,i))return;
    A.push(n+"|"+i);ls.set("cr-draft2",draft);celebrateAce(n,i)},1100);
}
function aceFacts(name,i){ // everything worth bragging about, from this player's own data
  const X=hp(i),T=(draft.throws||[]).filter(t=>t.h===i&&t.p===name).sort((a,b)=>a.n-b.n)[0];
  let past=0,holes=0;for(const r of rounds)for(const p of r.players)if(p.name===name)p.scores.forEach(s=>{if(s){holes++;if(s===1)past++}});
  const ON=new Set(played());for(const p of draft.players)if(p.name===name)p.scores.forEach((s,j)=>{if(s&&ON.has(j))holes++});
  const gps=!!(T&&T.ft>0&&(T.acc==null||T.acc<=50)),ft=gps?T.ft:(X.tee&&X.basket?feet(X.tee,X.basket):X.ft||0);
  return{name,h:i+1,par:X.par,pos:X.pos&&X.pos.id,ft,gps,disc:(T&&T.disc)||(draft.discs||{})[name]||null,n:past+1,holes,course:COURSES[draft.course].name.replace(/ \(\d+\)$/,""),date:draft.date};
}
function aceTiles(F){return[F.ft?[F.ft+"′",F.gps?"by GPS":"tee to basket"]:null,[ordN(F.n),"career ace"],[F.holes.toLocaleString(),"holes played"],F.disc?[F.disc,"the disc"]:[`1 in ${F.holes.toLocaleString()}`,"your odds so far"]].filter(Boolean)}
function celebrateAce(name,i){
  const F=aceNow=aceFacts(name,i);
  $("acewho").textContent=F.name;$("acehole").textContent=`Hole ${F.h}${F.pos?" · Basket "+F.pos:""} · Par ${F.par}`;
  $("acestats").innerHTML=aceTiles(F).map(([v,l])=>`<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  sndLabel();
  // the ace screen replays its animations each time
  const box=$("ace").querySelector(".acein");box.replaceWith(box.cloneNode(true));wireAce();
  $("ace").showModal();confetti($("acecv"));chains();
  if(navigator.vibrate)navigator.vibrate([90,50,90,50,280]);
}
function confetti(cv){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,dpr=devicePixelRatio||1,W=innerWidth,H=innerHeight;
  cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);
  const C=["#FFD76A","#F2A93B","#72AE5A","#ffffff","#3FA7DD"],N=reduce?50:180;
  const P=Array.from({length:N},(_,k)=>({x:reduce?Math.random()*W:W/2+(Math.random()-.5)*80,y:reduce?Math.random()*H:H*.3,vx:(Math.random()-.5)*15,vy:-Math.random()*16-3,r:Math.random()*6,vr:(Math.random()-.5)*.35,w:6+Math.random()*7,h:4+Math.random()*5,c:C[k%5]}));
  const t0=performance.now();cancelAnimationFrame(confetti.raf);
  const step=now=>{const k=(now-t0)/1000;g.clearRect(0,0,W,H);g.globalAlpha=Math.max(0,1-Math.max(0,k-3.2)/1.3);
    for(const p of P){if(!reduce){p.vy=p.vy*.985+.3;p.vx*=.985;p.x+=p.vx+Math.sin(k*3+p.r)*.6;p.y+=p.vy;p.r+=p.vr}
      const f=Math.abs(Math.cos(p.r*2));g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h*f/2,p.w,p.h*f+1);g.restore()}
    if(!reduce&&k<4.6&&$("ace").open)confetti.raf=requestAnimationFrame(step)};
  confetti.raf=requestAnimationFrame(step);
}
// The chains: made on the spot by the phone's sound chip (no audio file). A thunk, then dozens of tiny metal pings.
// n = how many pings, dur = seconds they are spread over, vol = loudness. Returns true when it played.
function chains(n=42,dur=1.4,vol=.55){
  if(ls.get("cg-sound",true)===false)return false;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const a=actx;if(a.state==="suspended")a.resume();
    const t0=a.currentTime+.03,out=a.createGain();out.gain.value=vol;out.connect(a.destination);
    const len=a.sampleRate*.22|0,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
    const ns=a.createBufferSource(),hpf=a.createBiquadFilter();hpf.type="highpass";hpf.frequency.value=1500;ns.buffer=buf;ns.connect(hpf).connect(out);ns.start(t0);
    for(let k=0;k<n;k++){const o=a.createOscillator(),gn=a.createGain(),t=t0+Math.pow(Math.random(),1.7)*dur,f=2300+Math.random()*4600;
      o.type="triangle";o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.05+Math.random()*.05,t+.003);gn.gain.exponentialRampToValueAtTime(.0004,t+.1+Math.random()*.35);
      o.connect(gn).connect(out);o.start(t);o.stop(t+.6)}
    return true;
  }catch{return false}
}
// ---------- Small cheers: chains for par or better, a stamp for a birdie ----------
// Only a score that someone on this phone just entered is cheered (never scores that arrive by sync or from a backup).
// We wait a moment first: the + button starts at par, so a player on the way to a bogey passes through par.
let cheerT=0;const cheerQ=new Map();
function cheerSoon(j,i,ms=900){if(j<0)return;cheerQ.set(j+"|"+i,[j,i]);clearTimeout(cheerT);cheerT=setTimeout(cheerNow,ms)}
function cheerNow(){
  const hits=[];
  for(const [j,i] of cheerQ.values()){const p=draft.players[j],s=p&&p.scores[i],par=hp(i).par;if(s>1&&s<=par)hits.push({j,i,name:p.name,d:s-par})} // a 1 is an ace: it has its own party
  cheerQ.clear();if(!hits.length||$("ace").open)return;
  const best=Math.min(...hits.map(h=>h.d)),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // par = a short rattle, birdie = a longer one, eagle or better = the full crash
  const heard=best===0?chains(9,.4,.3):best===-1?chains(20,.8,.42):chains();
  // sound switched off (or no sound chip): a short buzz instead, on phones that can buzz. Nothing buzzes when the phone asks for less motion.
  if(!heard&&!calm&&navigator.vibrate)navigator.vibrate(best===0?35:best===-1?[40,50,70]:[60,40,60,40,160]);
  for(const h of hits){ // the score itself shakes like a chain that was just hit
    const b=[document.querySelector(`#holes button.plus[data-h="${h.i}"][data-p="${h.j}"]`),h.i===sel?document.querySelector(`#play button.plus[data-pb][data-p="${h.j}"]`):null];
    for(const x of b){const s=x&&x.previousElementSibling;if(s){s.classList.add("rattle");setTimeout(()=>s.classList.remove("rattle"),650)}}}
  const top=hits.filter(h=>h.d<0&&h.d===best);
  if(top.length)showStamp(best,top);
}
// The stamp: a gold rubber stamp that thumps down on the hole's row (or on the Play screen), then fades.
function showStamp(d,hits){
  const word=d===-1?"Birdie":d===-2?"Eagle":"Albatross",who=[...new Set(hits.map(h=>h.name))],i=hits[0].i;
  const el=document.createElement("div");el.className="stamp";el.setAttribute("role","status");
  el.innerHTML=`<b>${word}!</b><small>${esc(who.join(" & "))} · hole ${i+1}</small>`;
  const host=$("play").open?$("play"):document.body;let y=innerHeight*.36;
  if(host===document.body){const b=document.querySelector(`#holes button.plus[data-h="${i}"]`),r=b&&b.closest("li").getBoundingClientRect();if(r&&r.height&&r.bottom>60&&r.top<innerHeight-60)y=r.top+r.height/2}
  el.style.top=Math.max(70,Math.min(innerHeight-120,y))+"px";
  document.querySelectorAll(".stamp").forEach(x=>x.remove());host.appendChild(el);
  setTimeout(()=>el.remove(),1700);
}
// phones only allow sound after a tap, so warm up the sound chip on the first tap
addEventListener("pointerdown",()=>{if(ls.get("cg-sound",true)===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume()}catch{}},{passive:true});
function sndLabel(){const on=ls.get("cg-sound",true)!==false;$("acesnd").textContent=on?"🔊 Sound on":"🔇 Sound off";$("acesnd").setAttribute("aria-pressed",on)}
function wireAce(){
  $("acedone").onclick=()=>$("ace").close();
  $("acesnd").onclick=()=>{ls.set("cg-sound",ls.get("cg-sound",true)===false);sndLabel();if(ls.get("cg-sound",true))chains()};
  $("aceshare").onclick=async()=>{const F=aceNow;if(!F)return;const blob=await aceImage(F),fname=`chain-gang-ace-hole-${F.h}-${F.date}.png`,file=new File([blob],fname,{type:"image/png"});
    try{if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[file],title:"ACE!",text:`${F.name} aced hole ${F.h} at ${F.course}! Scored with Chain Gang, the free disc golf scorecard`});return}}catch(err){if(err&&err.name==="AbortError")return}
    const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
}
wireAce();
function drawBasket(g,cx,top,s){ // a disc golf basket, top at y=top, s = scale
  g.save();g.translate(cx,top);g.scale(s,s);g.lineCap="round";
  g.fillStyle="#c9ced3";g.fillRect(-3,0,6,128);
  g.strokeStyle="#FFD76A";g.lineWidth=6;g.beginPath();g.ellipse(0,8,44,9,0,0,7);g.stroke();
  g.strokeStyle="#e8eef3";g.lineWidth=2.4;for(const [a,b] of [[-40,-14],[-27,-10],[-14,-5],[14,5],[27,10],[40,14]]){g.beginPath();g.moveTo(a,10);g.quadraticCurveTo(a*.7,42,b,72);g.stroke()}
  g.fillStyle="#FFD76A";g.strokeStyle="#a86b00";g.lineWidth=2;g.beginPath();g.ellipse(0,56,17,6,0,0,7);g.fill();g.stroke();
  g.fillStyle="#0F4F7C";g.strokeStyle="#e8eef3";g.lineWidth=3;g.beginPath();g.moveTo(-44,76);g.lineTo(44,76);g.lineTo(34,98);g.lineTo(-34,98);g.closePath();g.fill();g.stroke();
  g.restore();
}
async function aceImage(F){
  await document.fonts.ready;const W=1080,H=1920,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  const bg=g.createRadialGradient(W/2,620,60,W/2,760,1400);bg.addColorStop(0,"#1F78B4");bg.addColorStop(.45,"#0B416B");bg.addColorStop(1,"#062a47");g.fillStyle=bg;g.fillRect(0,0,W,H);
  let sd=F.h*977+F.n*131+7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,C=["#FFD76A","#F2A93B","#72AE5A","#ffffff","#3FA7DD"];
  for(let k=0;k<150;k++){const cx=rnd()*W,cy=rnd()*H*.62;if(cy>930&&cx>170&&cx<910||cy>180&&cy<580&&cx>380&&cx<700)continue;g.save();g.translate(cx,cy);g.rotate(rnd()*6);g.globalAlpha=.3+rnd()*.5;g.fillStyle=C[k%5];g.fillRect(-10,-5,20,10);g.restore()}
  g.globalAlpha=1;
  g.font="800 54px Montserrat, sans-serif";const w1=g.measureText("Chain ").width,w2=g.measureText("Gang").width,x0=W/2-(w1+w2)/2;g.fillStyle="#fff";g.fillText("Chain ",x0,140);g.fillStyle="#72AE5A";g.fillText("Gang",x0+w1,140);
  drawBasket(g,W/2,230,2.6);
  g.textAlign="center";g.font="900 290px Montserrat, sans-serif";const gr=g.createLinearGradient(0,630,0,880);gr.addColorStop(0,"#FFD76A");gr.addColorStop(1,"#F2A93B");
  g.fillStyle="rgba(0,0,0,.28)";g.fillText("ACE!",W/2+8,898);g.fillStyle=gr;g.fillText("ACE!",W/2,890);
  g.fillStyle="#fff";g.font="800 80px Montserrat, sans-serif";g.fillText(F.name.slice(0,20),W/2,1020);
  g.font="500 40px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.88)";g.fillText(`Hole ${F.h}${F.pos?" · Basket "+F.pos:""} · Par ${F.par}`,W/2,1090);g.fillText(`${F.course.slice(0,34)} · ${F.date}`,W/2,1145);
  const T=aceTiles(F),tw=440,th=190,gap=40;
  T.forEach(([v,l],k)=>{const row=k>>1,inRow=Math.min(2,T.length-row*2),x=W/2-(inRow*tw+(inRow-1)*gap)/2+(k%2)*(tw+gap),y=1230+row*(th+34);
    g.fillStyle="rgba(255,255,255,.09)";g.strokeStyle="rgba(255,255,255,.2)";g.lineWidth=2;g.beginPath();g.roundRect(x,y,tw,th,26);g.fill();g.stroke();
    let fs=68;g.font=`800 ${fs}px Montserrat, sans-serif`;while(g.measureText(String(v)).width>tw-40&&fs>30){fs-=4;g.font=`800 ${fs}px Montserrat, sans-serif`}
    g.fillStyle="#FFD76A";g.fillText(String(v),x+tw/2,y+104);g.fillStyle="rgba(255,255,255,.75)";g.font="600 26px system-ui, sans-serif";g.fillText(l.toUpperCase(),x+tw/2,y+152)});
  g.textAlign="left";g.font="600 28px system-ui, sans-serif";g.fillStyle="rgba(255,255,255,.75)";g.fillText("chaingang.danalytics.tech",70,H-60);
  g.textAlign="right";g.fillStyle="#72AE5A";g.font="700 26px Montserrat, sans-serif";g.fillText("Powered by DANalytics",W-70,H-60);
  return new Promise(ok=>cv.toBlob(ok,"image/png"));
}

// ---------- Ghost landings: the challenger's marked throws on each hole ----------
const r5=v=>Math.round(v*1e5)/1e5; // 5 decimals of a degree ≈ 1 m, plenty for a landing spot
function ghostThrows(h){const G=draft.ghost;if(!G||G.course!==draft.course||!G.tw)return[];return G.tw.filter(t=>t.h===h).sort((a,b)=>a.n-b.n)}
function ghostLine(h){
  const GT=ghostThrows(h),gd=GT.find(t=>t.dr&&t.n===1);if(!gd)return "";
  const pl=draft.players[thrower()],md=pl&&myThrows(h,pl.name).find(t=>t.kind==="drive"&&t.n===1&&t.ft>0);
  const diff=md?md.ft-gd.ft:null;
  return `👻 ${esc(draft.ghost.n)}'s drive: <b>${gd.ft}′</b>`+(md?` · ${esc(pl.name)}: <b>${md.ft}′</b> <span class="${diff>=0?"up":"down"}">(${diff>=0?"+":""}${diff}′)</span>`:"");
}

// ---------- QR tee stickers: print one per hole, scan to open the app on that hole ----------
async function stickerURL(key,h){ // h is 1-based
  if(key in BUILTIN)return APP_URL+"#tee="+key+"."+h; // every copy of the app already knows the built-in courses
  const c=COURSES[key],g=c.gps[h]||{},pt=p=>p?[r5(p[0]),r5(p[1])]:undefined,pos={};
  for(const [k,L] of Object.entries(c.pos||{}))if(L&&L.length)pos[k]=L.map(q=>({id:q.id,par:q.par,...(q.par2!=null?{par2:q.par2}:{}),...(q.ft?{ft:q.ft}:{}),...(+k===h&&q.basket?{basket:pt(q.basket)}:{})}));
  const P={v:1,n:c.name,p:c.par,...(c.ft.some(Boolean)?{f:c.ft}:{}),...(Object.keys(pos).length?{o:pos}:{}),...(c.par2?{q:c.par2}:{}),h,g:{...(g.tee?{tee:pt(g.tee)}:{}),...(g.basket?{basket:pt(g.basket)}:{})}};
  return APP_URL+"#tee="+b64u.enc(await zip(JSON.stringify(P)));
}
function qrSVG(text,lvl="M"){const q=qrcode(0,lvl);q.addData(text);q.make();const n=q.getModuleCount(),m=n+4;let d="";
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+2} ${r+2}h1v1h-1z`;
  return{n,svg:`<svg viewBox="0 0 ${m} ${m}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path d="${d}" fill="#0B416B"/></svg>`}}
let stickKey=null;
async function drawStickers(){
  await loadScript("lib/qrcode.js");const key=stickKey,c=COURSES[key],s=+$("stsize").value;$("stsheet").style.setProperty("--s",s);
  let big=0,html="";
  for(let i=0;i<c.par.length;i++){const h=i+1,L=posList(c,h),Q=qrSVG(await stickerURL(key,h));big=Math.max(big,Q.n);
    const par=L&&L.length?[...new Set(L.map(q=>q.par))].join("/"):c.par[i],ft=L&&L.length?"":c.ft[i];
    html+=`<div class="stk"><div class="stt"><span class="wm">Chain <b>Gang</b></span><span class="hn">${h}</span></div><div class="stq">${Q.svg}</div><div class="stb">Par ${par}${ft?` · ${ft}′`:""}<small>Scan to score · free</small></div><div class="stft">chaingang.danalytics.tech</div></div>`}
  $("stsheet").innerHTML=html;
  // each QR square should be at least 0.5 mm so a phone reads it from arm's length
  const mm=s*25.4*.76*.92/(big+4);
  $("stinfo").innerHTML=`${c.par.length} stickers for <b>${esc(c.name)}</b>. Biggest code: ${big}×${big} squares, ${mm.toFixed(2)} mm each. `+(mm<.5?`<span style="color:var(--acc-ink)">⚠ Pick a bigger size so phones can read them easily.</span>`:"✅ Big enough to scan from arm's length.")+` For outdoor stickers, print on weatherproof vinyl label sheets, or laminate them.`;
}
$("cstick").onclick=async()=>{stickKey=editKey;if(!COURSES[stickKey])return;$("ced").close();$("stsize").value=ls.get("cg-stsize","2.5");$("stickd").showModal();try{await drawStickers()}catch(err){$("stinfo").textContent="⚠ "+err.message}};
$("stsize").onchange=()=>{ls.set("cg-stsize",$("stsize").value);drawStickers()};
// printing: copy the sheet to a plain box at the top of the page (dialogs don't split across paper pages well)
$("stprint").onclick=()=>{let b=$("stprintbox");if(!b){b=document.createElement("div");b.id="stprintbox";document.body.appendChild(b)}
  b.innerHTML=`<div class="stsheet" style="--s:${$("stsize").value}">${$("stsheet").innerHTML}</div>`;document.body.classList.add("pst");print()};
addEventListener("afterprint",()=>document.body.classList.remove("pst"));
$("stclose").onclick=()=>$("stickd").close();
// Opening a sticker link: add or update the course, then start the card on that hole
async function teeFromLink(){
  const m=/#tee=([\w.-]+)/.exec(location.hash);if(!m)return;history.replaceState(null,"",location.pathname+location.search);
  try{let key,h;const b=/^(\w+)\.(\d+)$/.exec(m[1]);
    if(b&&b[1] in BUILTIN){key=b[1];h=+b[2]}
    else{const P=JSON.parse(await zip(b64u.dec(m[1]),true));if(!P||P.v!==1||!Array.isArray(P.p)||!P.p.length||P.p.length>36)throw new Error("it isn't a Chain Gang sticker");h=P.h|0;
      key=Object.keys(COURSES).find(k=>COURSES[k].name===P.n);
      if(!key){key="c"+Date.now().toString(36);COURSES[key]={name:String(P.n).slice(0,60),par:P.p.map(v=>Math.max(2,Math.min(6,v|0||3))),ft:P.p.map((_,i)=>Math.max(0,(P.f||[])[i]|0)),gps:{},notes:{},pos:{},lastPos:{},teeElev:{},...(Array.isArray(P.q)?{par2:P.p.map((_,i)=>P.q[i]==null?null:Math.max(2,Math.min(6,P.q[i]|0||3)))}:{})}}
      // every sticker teaches this phone one more hole: fill in spots it doesn't have yet, never overwrite its own
      const c=COURSES[key],pt=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)?p:null,G=P.g||{},t=pt(G.tee),bk=pt(G.basket);
      if(t||bk)c.gps[h]={...(t?{tee:t}:{}),...(bk?{basket:bk}:{}),...(c.gps[h]||{})};
      for(const [k,L] of Object.entries(P.o||{})){if(!Array.isArray(L))continue;const mine=(c.pos[k]=c.pos[k]||[]);
        for(const q of L){if(!q||typeof q.id!=="string")continue;const x=mine.find(y=>y.id===q.id),bq=pt(q.basket);
          if(!x)mine.push({id:q.id.slice(0,2),par:Math.max(2,Math.min(6,q.par|0||3)),...(q.par2!=null?{par2:q.par2|0}:{}),ft:Math.max(0,q.ft|0),...(bq?{basket:bq}:{})});else if(bq&&!x.basket)x.basket=bq}}
      saveCourses();fillCourses()}
    const c=COURSES[key];if(!h||h>c.par.length)throw new Error("that hole isn't on this course");
    const busy=draft.players.some(p=>p.scores.some(Boolean));
    if(busy&&draft.course!==key)throw new Error(`you have a round going on ${COURSES[draft.course].name}. Save or clear it, then scan again`);
    if(draft.course!==key){draft.course=key;draft.throws=[];draft.pos={};draft.players.forEach(p=>p.scores=[]);vb=null}
    if(!busy){draft.holes=null;draft.start=h>1?h-1:null}
    sel=h-1;saveDraft();renderCard();renderHist();
    const X=hp(sel);
    $("msg").innerHTML=`🏷 <b>Hole ${h}</b> at ${esc(c.name)}. Par ${X.par}${X.ft?`, ${X.ft}′`:""}.${busy?"":" Your card starts here."} Tap <b>▶ Play mode</b> for big buttons and live distance.`;
    $("msg").scrollIntoView({behavior:"smooth",block:"center"});
  }catch(err){$("msg").textContent="⚠ That sticker didn't work: "+(err.message||"try scanning it again.")}
}

// ---------- Bottom tab bar: Card, Stats and Caddy are three pages; Play opens the play screen ----------
// The tab is remembered while the app stays open (sessionStorage), and a fresh start lands on the card.
const TABS=["card","stats","caddy"],tabScroll={};
let curTab="card";try{const t=sessionStorage.getItem("cg-tab");if(TABS.includes(t)&&!location.hash)curTab=t}catch{}
function showTab(t){
  if(!TABS.includes(t))t="card";tabScroll[curTab]=scrollY;const same=t===curTab;curTab=t;document.body.dataset.tab=t;try{sessionStorage.setItem("cg-tab",t)}catch{}
  $("tabs").querySelectorAll("[data-tab]").forEach(b=>b.dataset.tab===t?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  $("toast").hidden=true;
  // each page measures the screen when it draws, so draw it again now that it is showing
  if(t==="caddy")renderCaddy();else if(!same){if(t==="card")renderCard();else renderHist()}
  if(!same)scrollTo(0,tabScroll[t]||0);
}
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.go==="play")openPlay();else showTab(b.dataset.tab)});
// A message for the card while you are on another page shows as a small banner above the tab bar. Tap it to go to the card.
let toastT=0;
new MutationObserver(()=>{const t=$("msg").textContent.trim();if(!t||$("msg").offsetParent||$("play").open)return;
  $("toast").textContent=t;$("toast").hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{$("toast").hidden=true},8000)}).observe($("msg"),{childList:true,characterData:true,subtree:true});
$("toast").onclick=()=>showTab("card");

// ---------- Caddy: your bag, how far each disc really flies, and what to throw ----------
const caddySoon=()=>{if(curTab==="caddy")requestAnimationFrame(renderCaddy)};
// "Me" = the player whose throws the Caddy shows: your pick, else whoever has played the most rounds on this phone
function caddyMe(){const ns=names(),pick=ls.get("cg-me","");if(ns.includes(pick))return pick;
  const n={};for(const r of rounds)for(const p of r.players)n[p.name]=(n[p.name]||0)+1;
  return ns.slice().sort((a,b)=>(n[b]||0)-(n[a]||0))[0]||draft.players[0].name}
// A fair guess for a disc with no throws yet: a straight line through your own discs (average distance against speed number)
function speedFit(R){const P=R.filter(r=>r.flights>=3&&r.disc&&r.disc.speed!=null&&r.disc.speed!=="").map(r=>[+r.disc.speed,r.avg]);
  if(P.length<2||new Set(P.map(p=>p[0])).size<2)return null;
  const mx=sum(P.map(p=>p[0]))/P.length,my=sum(P.map(p=>p[1]))/P.length,b=sum(P.map(p=>(p[0]-mx)*(p[1]-my)))/sum(P.map(p=>(p[0]-mx)**2));
  return b>0?sp=>my+b*(sp-mx):null}
// The distance ladder: one lane per disc. Bar = where most throws land (average plus and minus the spread), dot = average, tick = longest.
function ladderSVG(rows,W){
  const lane=34,padL=104,padR=58,top=6,H=top+rows.length*lane+22,maxX=Math.max(150,Math.ceil(Math.max(...rows.map(r=>r.max||r.est||0))*1.06/50)*50),X=v=>padL+v/maxX*(W-padL-padR);
  let g="";const step=maxX>450?100:50;
  for(let v=0;v<=maxX;v+=step)g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${top}" y2="${H-20}" stroke="currentColor" opacity="${v?".1":".25"}"/><text x="${X(v)}" y="${H-6}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${v}′</text>`;
  rows.forEach((r,i)=>{const y=top+i*lane+lane/2,d=r.disc,col=discColor(d),ink=isLight(col)?shade(col,-.45):col,nm=d.name.length>12?d.name.slice(0,11)+"…":d.name;
    g+=`<text x="${padL-8}" y="${y+4}" text-anchor="end" font-size="12.5" font-weight="700" font-family="Montserrat,sans-serif" fill="currentColor">${esc(nm)}</text><line x1="${X(0)}" x2="${X(maxX)}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".08" stroke-width="10" stroke-linecap="round"/>`;
    if(r.flights){const lo=Math.max(0,r.sd!=null?r.avg-r.sd:r.avg),hi=r.sd!=null?Math.min(r.max,r.avg+r.sd):r.avg;
      if(hi>lo)g+=`<rect x="${X(lo)}" y="${y-7}" width="${Math.max(2,X(hi)-X(lo))}" height="14" rx="7" fill="${ink}" fill-opacity=".3"/>`;
      g+=`<line x1="${X(r.max)}" x2="${X(r.max)}" y1="${y-9}" y2="${y+9}" stroke="${ink}" stroke-width="2.5"/><circle cx="${X(r.avg)}" cy="${y}" r="6.5" fill="${ink}" stroke="#fff" stroke-width="2"/>`+
        `<text x="${X(r.max)+7}" y="${y+4}" font-size="12" font-weight="700" fill="currentColor">${Math.round(r.avg)}′<title>${esc(d.name)}: average ${Math.round(r.avg)} ft over ${r.flights} throws, longest ${r.max} ft</title></text>`}
    else if(r.est)g+=`<circle cx="${X(r.est)}" cy="${y}" r="6.5" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="3 3"/><text x="${X(r.est)+(X(r.est)+118>W?-12:12)}" y="${y+4}"${X(r.est)+118>W?' text-anchor="end"':""} font-size="11.5" fill="currentColor" opacity=".7">about ${Math.round(r.est/5)*5}′ (a guess)</text>`;
    else g+=`<text x="${X(0)+8}" y="${y+4}" font-size="11.5" fill="currentColor" opacity=".6">no throws marked yet</text>`});
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="How far each disc flies" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`;
}
function caddyTips(R,me){
  const S=R.filter(r=>r.flights>=3&&r.disc.bag).sort((a,b)=>a.avg-b.avg),out=[],ft=v=>Math.round(v)+"′";
  if(S.length<2){out.push(["📍",`Pick a disc on the play screen before you tap Mark throw. Three throws with a disc gives a fair average, and two discs with three throws each unlocks the tips here.`]);return out}
  let gap=null,twin=null;for(let i=1;i<S.length;i++){const d=S[i].avg-S[i-1].avg;if(d>=60&&(!gap||d>gap[2]))gap=[S[i-1],S[i],d];if(d<=12&&!twin)twin=[S[i-1],S[i]]}
  if(gap)out.push(["🕳",`Biggest gap: nothing in your bag lands between ${ft(gap[0].avg)} (${gap[0].name}) and ${ft(gap[1].avg)} (${gap[1].name}). A disc for that ${ft(gap[2])} window would earn its place.`]);
  if(twin)out.push(["👯",`${twin[0].name} and ${twin[1].name} fly about the same distance (${ft(twin[0].avg)} and ${ft(twin[1].avg)}). One of them could stay home.`]);
  const V=S.filter(r=>r.flights>=5&&r.sd!=null).sort((a,b)=>a.sd-b.sd);
  if(V.length)out.push(["🎯",`Most repeatable: ${V[0].name}, within ±${ft(V[0].sd)} of its average.`]);
  if(V.length>1&&V[V.length-1].sd>=V[0].sd*1.8)out.push(["🌪",`Least predictable: ${V[V.length-1].name} (±${ft(V[V.length-1].sd)}). Worth a field session before you trust it in the woods.`]);
  const D=S.filter(r=>r.side!=null&&Math.abs(r.side)>=15).sort((a,b)=>Math.abs(b.side)-Math.abs(a.side))[0];
  if(D)out.push(["↪",`${D.name} finishes about ${ft(Math.abs(D.side))} ${D.side<0?"left":"right"} of your line on average. Aim that far ${D.side<0?"right":"left"} of the basket.`]);
  return out;
}
function caddyPick(R){
  const t=+$("cddist").value,box=$("cdpick");$("cddistv").textContent=t+"′";
  const inBag=new Set(bag()),S=R.filter(r=>r.flights>=3&&(!inBag.size||inBag.has(r.name))),row=(d,h,sm)=>`<div class="pk"><span>${discSVG(d,{small:true})}</span><span><b>${h}</b><small>${sm}</small></span></div>`;
  if(t<=C2){const P=discs().filter(d=>d.bag&&d.type==="putter");box.innerHTML=P.length?P.slice(0,2).map(d=>row(d,esc(d.name),t<=C1?"Inside circle 1 (33 ft): putt it.":"Circle 2 (33 to 66 ft): a putt you can lay up or run.")).join(""):`<p class="note">Inside ${C2} feet it is a putt. Add a putter to your bag and it shows here.</p>`;return}
  if(!S.length){box.innerHTML=`<p class="note">Once a disc has 3 measured throws, the Caddy can tell you which one usually lands closest from here.</p>`;return}
  const best=S.slice().sort((a,b)=>Math.abs(a.avg-t)-Math.abs(b.avg-t)).slice(0,2),far=Math.max(...S.map(r=>r.avg));
  box.innerHTML=best.map((r,i)=>{const leave=Math.round(Math.abs(r.avg-t)),lo=Math.round(r.avg-(r.sd||0)),hi=Math.round(r.avg+(r.sd||0));
    return row(r.disc,`${i?"Or ":""}${esc(r.name)}`,`Averages ${Math.round(r.avg)}′${r.sd?`, usually ${lo}′ to ${hi}′`:""}. ${leave<=C1?"That should leave a putt inside circle 1.":leave<=C2?`Leaves about ${leave}′: a circle 2 putt.`:r.avg<t?`Leaves about ${leave}′ to go.`:`About ${leave}′ more disc than you need: ease off or throw it on a hyzer.`}`)}).join("")+
    (t>far+C2?`<p class="note">That is longer than any of your averages. Plan on two throws: a full one, then about ${Math.round(t-far)}′.</p>`:"");
}
// ---------- Customize your Caddy: every extra stat is a switch, with a plain explanation of what it does and what it needs ----------
// [key, on by default, group, icon, title, one line, how it works, what it uses]
const CUST=[
  ["ovals",1,0,"⭕","Landing ovals","An oval around where each disc usually lands.","For every disc with three or more field throws, the app finds the middle of its landing spots and draws an oval that holds about two throws in three. A small round oval is a disc you can trust. A long thin oval means your distance varies. A wide oval means your left and right varies.","Field practice throws you already marked. Shown on the field chart and the training dashboard."],
  ["grade",1,0,"💯","Consistency grade","A 0 to 100 grade for how repeatable each disc is.","The grade compares how much a disc's distance varies with how far it flies. Throws that land within about 5% of the disc's average earn a grade in the 80s; a spread of 20% is around 30. It needs three measured throws with a disc.","Every measured throw, from rounds and from field practice."],
  ["aim",1,0,"↪","Aim advice","\"Aim 15 feet right with your Destroyer.\"","Every measured throw records how far left or right of your line it finished. When a disc finishes 10 feet or more to one side on average, the Caddy tells you to aim that far the other way: in the tips, on the Play screen next to the suggested disc, and out loud when Caddy talk is on.","Throws marked on holes with a tee and a basket, and field throws."],
  ["bylen",1,0,"📏","Scoring by hole length","Your average score on short, medium and long holes.","Holes are sorted into short (under 250 feet), medium (250 to 400) and long (over 400), using the GPS distance when the hole is mapped and the posted distance when it is not. It shows where your strokes leak.","Your saved rounds. Nothing extra to tap."],
  ["bounce",1,0,"🪃","Bounce-back rate","How often you make par or better right after a bogey.","Touring pros track this as a mental toughness number. Every time you score over par, the next hole is a chance; par or better on it is a bounce-back.","Your saved rounds."],
  ["putts",1,0,"🎯","Putting by distance","Made putts from each distance, in rounds and practice.","Putts are grouped by how far out you were: inside 15 feet, 15 to 25, 25 to 33 (the edge of circle 1), 33 to 50 and 50 to 66 (circle 2). The distance comes from GPS when the basket is mapped.","The ✅ Made and ✗ Missed buttons on the Play screen, and Putting practice."],
  ["forecast",1,0,"🔮","Trend forecast","\"At this pace your drives gain 20 feet by spring.\"","In Compare sessions, the app fits a straight line through your sessions and extends it 90 days. It is a simple projection, not a promise: it needs at least three sessions a few days apart, and a few more make it steadier.","Finished field practice sessions."],
  ["weight",1,0,"⚖","Weight and plastic","Compares two copies of the same disc, such as 175 g against 170 g.","Add the weight and the plastic to each disc (Edit discs). When two discs share a brand and the same four flight numbers, the app treats them as the same mold and compares how far each one really flies for you.","The discs in your list and their measured throws."],
  ["lie",0,1,"🌾","Where it landed","One tap after a throw: fairway, rough, OB or water.","After you mark a throw, four small buttons appear under it. Tap where the disc ended up. You get a fairway hit rate for your drives, and a list of which discs end up in trouble most.","One extra tap per throw on the Play screen. Tap the same button again to clear it."],
  ["shape",0,1,"↗","Shot shape","One tap after a throw: hyzer, flat, anhyzer or roller.","Tag the shape of each throw and the app works out which shape flies farthest for you and which one finishes closest to your line. In field practice the shape is picked once at the top, next to backhand and forehand.","One extra tap per throw."],
  ["feel",0,1,"🙂","How you felt","One tap at the end of a round, from 1 to 5.","When you finish a round, the summary asks how you felt. After a few rounds the app shows your scores on good days against rough days.","One tap per round."],
  ["weather",0,2,"🌬","Live weather and wind","Temperature and wind for where you are, saved with every throw.","The app asks the free Open-Meteo weather service for the current temperature, wind speed, gusts and wind direction. Each throw you mark is saved with the wind and whether it was a headwind, tailwind or crosswind, so later you see things like \"your drives drop 40 feet into a headwind\". The Caddy also tells you the wind on each hole.","Your location, rounded to about half a mile, is sent to open-meteo.com about every 15 minutes while you play or practice. Nothing else is sent. Off until you turn it on."],
  ["listen",0,2,"🎙","Voice commands","Say \"Caddy, landed here\" instead of tapping.","While the Play screen is open, the phone listens for the word \"Caddy\" followed by what you want, in your own words. It looks for key words anywhere in the sentence, so \"Caddy, my drive landed here with my Destroyer\" and \"Caddy, mark my throw\" both work. Nothing happens without the word Caddy, so chatting with your group does not set it off. The Caddy answers every command out loud, and \"Caddy, undo\" takes the last one back. The screen stays awake while the Play screen is open.","The microphone, only while the Play screen is open and the screen is on (a web app cannot listen from a locked phone). The phone's own speech service turns your voice into words; in Chrome that happens on Google's servers. Works best in Chrome on Android."]];
const CUST_GROUPS=["From what you already record","One more tap","From outside the app"];
// Every switch is off until the player picks a setup, so a casual player sees a plain scorecard and a numbers person turns it all on with one tap.
// The second value of each CUST row says whether the switch belongs to the "Stats" setup (numbers that cost no extra taps).
const copt=()=>{const o=ls.get("cg-caddyopt",{});return Object.fromEntries(CUST.map(c=>[c[0],!!o[c[0]]]))};
const CUST_SETS=[["simple","🙂","Keep it simple","Just the scorecard and the Caddy you know"],["stats","📊","Stats","Every number that costs no extra taps"],["all","🤓","Everything","Stats, plus the one-tap extras after a throw and a round"]];
const custWant=(set,c)=>c[2]<2&&(set==="all"||(set==="stats"&&!!c[1]));
function custSet(set){const o={...ls.get("cg-caddyopt",{})};for(const c of CUST)if(c[2]<2)o[c[0]]=custWant(set,c);ls.set("cg-caddyopt",o)}
const custIs=()=>{const o=copt();return (CUST_SETS.find(([k])=>CUST.every(c=>c[2]>=2||o[c[0]]===custWant(k,c)))||[""])[0]};
const custPicked=()=>ls.get("cg-caddyopt",null)!=null;
const custSetsHTML=()=>{const now=custPicked()?custIs():null;return `<div class="custsets" role="group" aria-label="Pick a setup">${CUST_SETS.map(([k,ic,t,line])=>`<button type="button" data-custset="${k}" aria-pressed="${now===k}"><span aria-hidden="true">${ic}</span><b>${t}</b><small>${line}</small></button>`).join("")}</div>`};
const con=k=>copt()[k];
function renderCust(){
  const o=copt();
  $("custbody").innerHTML=`<p class="note">Pick what your Caddy tracks and shows. Everything stays on this phone unless a line says otherwise. Turn something off and its numbers are hidden, not deleted.</p><h3>Quick setup</h3>${custSetsHTML()}<p class="small-note">A setup flips the switches in the first two groups. Weather and voice have their own switches, because they use your location or the microphone.</p>`+
    CUST_GROUPS.map((gn,gi)=>`<h3>${gn}</h3>`+CUST.filter(c=>c[2]===gi).map(([k,,,ic,t,line,how,uses])=>`<div class="cust${o[k]?" on":""}"><label class="custsw"><span class="custic" aria-hidden="true">${ic}</span><span class="custt"><b>${t}</b><small>${line}</small></span><input type="checkbox" role="switch" data-cust="${k}"${o[k]?" checked":""} aria-label="${t}"></label>`+
      `<details><summary>How it works</summary><p>${how}</p>${k==="listen"?`<ul class="vhelp">${VOICE_HELP.map(([a,b])=>`<li><b>${a}</b><small>${b}</small></li>`).join("")}</ul>`:""}<p class="small-note"><b>Uses:</b> ${uses}</p></details></div>`).join("")).join("")+
    `<div class="row fdacts"><button type="button" id="custcard" class="primary">🪪 Make my Player Card</button></div>`;
}
function openCust(){renderCust();if(!$("custd").open)$("custd").showModal()}
$("custd").addEventListener("change",e=>{const k=e.target.dataset.cust;if(!k)return;ls.set("cg-caddyopt",{...ls.get("cg-caddyopt",{}),[k]:e.target.checked});
  e.target.closest(".cust").classList.toggle("on",e.target.checked);
  {const now=custIs();$("custd").querySelectorAll("[data-custset]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.custset===now))}
  if(k==="weather"&&e.target.checked&&lastFix)wxSoon(lastFix.pt);if(k==="listen")listenSync()});
$("custd").addEventListener("click",e=>{if(e.target.closest("#custcard")){e.preventDefault();openPlayerCard()}
  const b=e.target.closest("[data-custset]");if(b){e.preventDefault();custSet(b.dataset.custset);renderCust()}});
$("cdgame").addEventListener("click",e=>{const b=e.target.closest("[data-custset]");if(b){custSet(b.dataset.custset);renderCaddy();renderHist()}});
$("custd").addEventListener("close",()=>{renderCaddy();renderHist();if($("play").open)renderPlay()});
$("cdcust").onclick=openCust;

// ---- one more tap: where a throw landed, and its shape ----
const LIES={fairway:["🟢","Fairway"],rough:["🌾","Rough"],ob:["🚧","OB"],water:["💧","Water"]},SHAPES={hyzer:["↙","Hyzer"],flat:["⬆","Flat"],anhyzer:["↘","Anhyzer"],roller:["🛞","Roller"]};
function tagRows(L){const t=L[L.length-1],o=copt();if(!t||t.made||t.kind==="putt"||!(o.lie||o.shape))return "";
  const row=(k,lab,M)=>`<div class="tags" role="group" aria-label="${lab}"><span>${lab}</span>${Object.entries(M).map(([v,[ic,l]])=>`<button type="button" data-tag="${k}:${v}" aria-pressed="${t[k]===v}">${ic} ${l}</button>`).join("")}</div>`;
  return (o.lie?row("lie",`Throw ${t.n} landed in:`,LIES):"")+(o.shape?row("shape",`Throw ${t.n} was a:`,SHAPES):"")}

// ---- live weather (only when switched on): Open-Meteo, asked with the location rounded to about half a mile ----
let wx=ls.get("cg-wx",null),wxBusy=false;
const wxFresh=()=>wx&&Date.now()-wx.t<45*60e3?wx:null;
async function wxSoon(pt){
  if(!con("weather")||wxBusy||!pt||!navigator.onLine)return;if(wx&&Date.now()-wx.t<15*60e3&&feet(wx.at,pt)<16000)return;
  wxBusy=true;
  try{const j=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${pt[0].toFixed(2)}&longitude=${pt[1].toFixed(2)}&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`,9000),c=j&&j.current;
    if(c&&Number.isFinite(c.wind_speed_10m)){wx={t:Date.now(),at:[+pt[0].toFixed(2),+pt[1].toFixed(2)],temp:Math.round(c.temperature_2m),wind:Math.round(c.wind_speed_10m),gust:Math.round(c.wind_gusts_10m||0),dir:Math.round(c.wind_direction_10m||0)};ls.set("cg-wx",wx);
      if($("play").open)renderPlay();if($("fieldd").open)fieldLive()}}catch{}
  wxBusy=false}
const bearing=(a,b)=>{const v=toXY(b,a);return(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360};
// How the wind meets a throw that travels on this bearing: head, tail, cross from the left ("l2r") or from the right ("r2l"), or calm
function windRel(W,brg){if(!W||W.wind<4)return "calm";const d=((W.dir-brg)%360+540)%360-180; // 0 = straight into your face
  return Math.abs(d)<=45?"head":Math.abs(d)>=135?"tail":d>0?"r2l":"l2r"}
const WIND_WORD={calm:"calm",head:"a headwind",tail:"a tailwind",l2r:"a crosswind from the left",r2l:"a crosswind from the right"};
const windOf=(from,to)=>{const W=con("weather")&&wxFresh();return W&&from&&to?{wind:{s:W.wind,d:W.dir,r:windRel(W,bearing(from,to)),f:W.temp}}:{}};
function wxLine(brg){const W=con("weather")&&wxFresh();if(!W)return "";const r=brg==null?null:windRel(W,brg);
  return `🌬 ${W.wind<4?"Calm":`${W.wind} mph from the ${COMPASS[Math.round(W.dir/45)%8]}`}${W.gust>=W.wind+8?`, gusts ${W.gust}`:""}${r&&r!=="calm"?` · ${WIND_WORD[r]} here`:""} · ${W.temp}°F`}

// ---- stats for "Your game" ----
const gradeOf=r=>r&&r.flights>=3&&r.sd!=null&&r.avg>0?Math.max(0,Math.min(100,Math.round(100-r.sd/r.avg*350))):null;
function holeLenOf(key,i){const c=COURSES[key];if(!c)return 0;const g=(c.gps||{})[i+1]||{},P=(c.pos||{})[i+1],bk=g.basket||(P&&(P.find(q=>q.basket)||{}).basket);return g.tee&&bk?feet(g.tee,bk):(c.ft||[])[i]||0}
function gameStats(me){
  const R=chrono(rounds).filter(r=>r.players.some(p=>p.name===me)),bands={short:[],medium:[],long:[]};let chances=0,backs=0;const feel={};
  for(const r of R){const p=r.players.find(q=>q.name===me),P=parsOf(r);let prevOver=false;
    p.scores.forEach((s,i)=>{if(!s||!P[i]){return}const d=s-P[i],L=holeLenOf(r.course,i);if(L>0)bands[L<250?"short":L<=400?"medium":"long"].push(d);
      if(prevOver){chances++;if(d<=0)backs++}prevOver=d>0});
    if(r.feel){const n=p.scores.filter(Boolean).length;if(n)(feel[r.feel]=feel[r.feel]||[]).push(relOf(r,p)/n*18)}}
  const T=allThrows().filter(t=>t.p===me),putts=T.filter(t=>t.kind==="putt"&&t.before>0).map(t=>({d:t.before,m:!!t.made})).concat(practice().filter(x=>x.p===me).map(x=>({d:x.d,m:!!x.m})));
  return{R,bands,chances,backs,feel,T,putts}}
const PUTT_BANDS=[[0,15,"inside 15′"],[15,25,"15 to 25′"],[25,33,"25 to 33′"],[33,50,"33 to 50′"],[50,66.01,"50 to 66′"]];
function myGameHTML(me,ST){
  const o=copt(),G=gameStats(me),out=[],avg=a=>sum(a)/a.length,card=(ic,t,body,key)=>`<div class="gcard" data-g="${key}"><h4><span aria-hidden="true">${ic}</span> ${t}</h4>${body}</div>`,none=t=>`<p class="note">${t}</p>`;
  const bar=(pct,lab,val,col)=>`<div class="gbar"><span>${lab}</span><i><b style="width:${Math.max(2,Math.min(100,pct))}%${col?`;background:${col}`:""}"></b></i><em class="num">${val}</em></div>`;
  if(o.grade){const L=ST.map(r=>({r,g:gradeOf(r)})).filter(x=>x.g!=null&&x.r.disc).sort((a,b)=>b.g-a.g);
    out.push(card("💯","Consistency grade",L.length?L.slice(0,8).map(x=>bar(x.g,esc(x.r.name),x.g)).join("")+`<p class="small-note">100 = lands in the same place every time. ${esc(L[0].r.name)} is your most repeatable disc (±${Math.round(L[0].r.sd)}′ around ${Math.round(L[0].r.avg)}′).</p>`:none("Needs three measured throws with a disc. A field practice session gets you there fastest."),"grade"))}
  if(o.bylen){const B=G.bands,have=Object.values(B).some(a=>a.length),worst=Object.entries(B).filter(([,a])=>a.length>=3).sort((a,b)=>avg(b[1])-avg(a[1]))[0];
    out.push(card("📏","Scoring by hole length",have?`<div class="tst e3">${[["short","Short","under 250′"],["medium","Medium","250 to 400′"],["long","Long","over 400′"]].map(([k,l,s])=>`<div class="stat"><b class="num ${B[k].length?cls(Math.round(avg(B[k])*10)):""}">${B[k].length?fmt(Math.round(avg(B[k])*100)/100):"–"}</b><span>${l}<br>${s}<br>${B[k].length} hole${B[k].length===1?"":"s"}</span></div>`).join("")}</div>`+
      (worst&&avg(worst[1])>0?`<p class="small-note">Average score against par, per hole. Your strokes leak most on ${worst[0]} holes (${fmt(Math.round(avg(worst[1])*100)/100)} a hole).</p>`:`<p class="small-note">Average score against par, per hole.</p>`):none("Shows up after a saved round on a course with hole distances."),"bylen"))}
  if(o.bounce)out.push(card("🪃","Bounce-back rate",G.chances?`<div class="gbig"><b class="num">${Math.round(G.backs/G.chances*100)}%</b><span>${G.backs} of ${G.chances} times you made par or better right after going over par</span></div>`:none("Shows up once a saved round has a hole over par followed by another hole."),"bounce"));
  if(o.putts){const rows=PUTT_BANDS.map(([a,b,l])=>{const L=G.putts.filter(x=>x.d>=a&&x.d<b);return{l,n:L.length,m:L.filter(x=>x.m).length}}).filter(x=>x.n),c1=G.putts.filter(x=>x.d<=C1),c2=G.putts.filter(x=>x.d>C1&&x.d<=C2),pc=L=>L.length?Math.round(L.filter(x=>x.m).length/L.length*100)+"%":"–";
    out.push(card("🎯","Putting by distance",rows.length?`<div class="tst e3" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b class="num">${pc(c1)}</b><span>circle 1 · ${c1.length} putts</span></div><div class="stat"><b class="num">${pc(c2)}</b><span>circle 2 · ${c2.length} putts</span></div></div>`+rows.map(x=>bar(x.m/x.n*100,x.l,`${Math.round(x.m/x.n*100)}% <small>${x.m}/${x.n}</small>`)).join(""):none("Tap ✅ Made or ✗ Missed when you putt on the Play screen, or use Putting practice."),"putts"))}
  if(o.lie){const L=G.T.filter(t=>t.lie),D=L.filter(t=>t.kind==="drive"),by={};for(const t of L)if(t.disc)(by[t.disc]=by[t.disc]||[]).push(t);
    const bad=Object.entries(by).filter(([,a])=>a.length>=3).map(([n,a])=>({n,p:a.filter(t=>t.lie==="ob"||t.lie==="water").length/a.length*100,c:a.length})).filter(x=>x.p>0).sort((a,b)=>b.p-a.p);
    out.push(card("🌾","Where your throws land",L.length?(D.length?`<div class="gbig"><b class="num">${Math.round(D.filter(t=>t.lie==="fairway").length/D.length*100)}%</b><span>of your drives hit the fairway (${D.filter(t=>t.lie==="fairway").length} of ${D.length})</span></div>`:"")+Object.entries(LIES).map(([k,[ic,l]])=>{const n=L.filter(t=>t.lie===k).length;return bar(n/L.length*100,`${ic} ${l}`,n)}).join("")+
      (bad.length?`<p class="small-note">Most often in trouble (OB or water): ${bad.slice(0,3).map(x=>`${esc(x.n)} ${Math.round(x.p)}%`).join(", ")}.</p>`:""):none("After you mark a throw on the Play screen, tap Fairway, Rough, OB or Water under it."),"lie"))}
  if(o.shape){const L=G.T.concat(fieldRows().filter(t=>t.p===me)).filter(t=>t.shape&&t.ft>0&&t.kind!=="putt"),rows=Object.entries(SHAPES).map(([k,[ic,l]])=>{const a=L.filter(t=>t.shape===k),s=a.filter(t=>t.side!=null);return{k,ic,l,n:a.length,ft:a.length?avg(a.map(t=>t.ft)):0,off:s.length?avg(s.map(t=>Math.abs(t.side))):null}}).filter(x=>x.n),mx=Math.max(1,...rows.map(x=>x.ft)),far=rows.filter(x=>x.n>=3).sort((a,b)=>b.ft-a.ft)[0],str=rows.filter(x=>x.n>=3&&x.off!=null).sort((a,b)=>a.off-b.off)[0];
    out.push(card("↗","Shot shape",rows.length?rows.map(x=>bar(x.ft/mx*100,`${x.ic} ${x.l}`,`${Math.round(x.ft)}′ <small>${x.n}</small>`)).join("")+`<p class="small-note">Average distance by shape.${far?` Your ${far.l.toLowerCase()} throws fly farthest.`:""}${str?` Your ${str.l.toLowerCase()} throws finish closest to your line (${Math.round(str.off)}′ off on average).`:""}</p>`:none("Tap Hyzer, Flat, Anhyzer or Roller under a throw on the Play screen, or pick the shape at the top of field practice."),"shape"))}
  if(o.weather){const L=G.T.concat(fieldRows().filter(t=>t.p===me)).filter(t=>t.wind&&t.ft>0&&(t.kind==="drive"||t.kind==="field")),g=k=>L.filter(t=>k.includes(t.wind.r)),rows=[["calm","Calm",["calm"]],["head","Headwind",["head"]],["tail","Tailwind",["tail"]],["cross","Crosswind",["l2r","r2l"]]].map(([k,l,ks])=>({k,l,a:g(ks)})).filter(x=>x.a.length),mx=Math.max(1,...rows.map(x=>avg(x.a.map(t=>t.ft)))),calm=rows.find(x=>x.k==="calm"),head=rows.find(x=>x.k==="head");
    out.push(card("🌬","Wind",(wxLine(null)?`<p class="gnow">${wxLine(null)}</p>`:"")+(rows.length?rows.map(x=>bar(avg(x.a.map(t=>t.ft))/mx*100,x.l,`${Math.round(avg(x.a.map(t=>t.ft)))}′ <small>${x.a.length}</small>`)).join("")+`<p class="small-note">Average drive by wind.${calm&&head&&calm.a.length>=3&&head.a.length>=3?` Your drives ${avg(head.a.map(t=>t.ft))<avg(calm.a.map(t=>t.ft))?"drop":"gain"} ${Math.abs(Math.round(avg(head.a.map(t=>t.ft))-avg(calm.a.map(t=>t.ft))))}′ into a headwind.`:""}</p>`:none("Every drive you mark from now on is saved with the wind. A few rounds in different weather fills this in.")),"weather"))}
  if(o.weight){const key=d=>d.brand&&[d.speed,d.glide,d.turn,d.fade].every(v=>v!=null&&v!=="")?[d.brand.toLowerCase().trim(),d.speed,d.glide,d.turn,d.fade].join("|"):null,grp={};
    for(const r of ST){if(!r.disc||r.flights<3)continue;const k=key(r.disc);if(k)(grp[k]=grp[k]||[]).push(r)}
    const sets=Object.values(grp).filter(a=>a.length>1&&new Set(a.map(r=>(r.disc.weight||"")+"|"+(r.disc.plastic||""))).size>1);
    out.push(card("⚖","Weight and plastic",sets.length?sets.map(a=>{const mx=Math.max(...a.map(r=>r.avg));return a.sort((x,y)=>y.avg-x.avg).map(r=>bar(r.avg/mx*100,`${esc(r.name)} <small>${[r.disc.weight?r.disc.weight+" g":"",esc(r.disc.plastic||"")].filter(Boolean).join(" ")}</small>`,`${Math.round(r.avg)}′`)).join("")+`<p class="small-note">Same mold: the ${esc(a[0].name)} flies ${Math.round(a[0].avg-a[a.length-1].avg)}′ farther for you.</p>`}).join(""):none("Give two copies of the same disc the same brand and flight numbers, plus their weight and plastic (Edit discs). After three throws each, they are compared here."),"weight"))}
  if(o.feel){const F=Object.entries(G.feel).map(([k,a])=>({k:+k,n:a.length,v:avg(a)})).sort((a,b)=>a.k-b.k),good=F.filter(x=>x.k>=4),bad=F.filter(x=>x.k<=2),w=L=>sum(L.map(x=>x.v*x.n))/sum(L.map(x=>x.n));
    out.push(card("🙂","How you felt",F.length?F.map(x=>bar(50+Math.max(-50,Math.min(50,-x.v*2.5)),FEEL[x.k-1],`${fmt(Math.round(x.v*10)/10)} <small>${x.n}</small>`)).join("")+`<p class="small-note">Score against par, scaled to 18 holes.${good.length&&bad.length?` On good days you score ${Math.abs(Math.round((w(bad)-w(good))*10)/10)} ${w(bad)>w(good)?"better":"worse"} than on rough days.`:""}</p>`:none("When you finish a round, the summary asks how you felt. One tap."),"feel"))}
  return out.join("")}
const FEEL=["😫 Rough","😕 Off","😐 OK","🙂 Good","🤩 Great"];
// ---- Voice commands on the Play screen (only when switched on in Customize your Caddy) ----
// The phone's speech recognition turns what you say into text; a few short phrases press the same buttons a thumb would.
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let ear=null,earWant=false,earAt=0,voiceTags=null;
// You say "Caddy" first, then what you want, in your own words: the app looks for key words anywhere in the sentence.
const WAKE=/\b(caddy|caddie|cady|caddi|kaddy|katie|catty|daddy)\b[\s,.!]*/;
const NUMW={one:1,two:2,to:2,too:2,three:3,four:4,for:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const VOICE_HELP=[["Caddy, landed here","marks your throw where you stand. Also: \"mark my drive\", \"my disc is here\""],["…with my Destroyer","add a disc name to any mark and it is picked for that throw"],["…in the rough","add fairway, rough, OB or water, and hyzer, flat, anhyzer or roller, to tag the throw"],
  ["Caddy, made the putt","finishes the hole. Also: \"in the basket\", \"made it\""],["Caddy, missed","records a missed putt"],["Caddy, I got a 3","sets your score. Also \"par\", \"birdie\", \"bogey\", or \"Sam got a 4\""],
  ["Caddy, undo","takes back the last throw or putt"],["Caddy, next hole","moves on"],["Caddy, how far","distance to the basket"],["Caddy, what should I throw","the disc that fits this distance"],
  ["Caddy, how am I doing","your score so far"],["Caddy, where is the next tee","direction and distance"],["Caddy, weather","wind and temperature, when live weather is on"],["Caddy, read the hole","par, distance, marks and notes"],["Caddy, mark the tee","saves the tee spot for this hole"]];
function voiceScore(j,n){const p=draft.players[j],i=sel,was=holeDone(i);if(!(n>=1&&n<=15))return null;p.scores[i]=n;stamp(p.name,i);saveDraft();renderCard();cheerSoon(j,i);
  if(!was&&holeDone(i)){startAuto();setTimeout(holeFinished,2600)}return `${draft.players.length>1?p.name+": ":""}${n}, ${relWord(n-hp(i).par)}.`}
function voiceDo(t){ // returns what the Caddy says back, or null when it did not understand
  const pl=draft.players[thrower()],X=hp(sel),has=re=>re.test(t),btn=q=>$("pthrow").querySelector(q);
  const lie=has(/\b(o\.?b\.?|out of bounds)\b/)?"ob":has(/\bwater\b/)?"water":has(/\brough\b/)?"rough":has(/\bfairway\b/)?"fairway":null,shape=has(/\banhyzer|\banny\b/)?"anhyzer":has(/\bhyzer\b/)?"hyzer":has(/\broller\b/)?"roller":has(/\bflat\b/)?"flat":null;
  const disc=bag().concat(discs().map(d=>d.name)).find(n=>t.includes(n.toLowerCase()));
  if(has(/\b(undo|take (that|it) back|scratch that|never ?mind)\b/)){const b=btn("[data-undo]");if(!b)return "There is nothing to undo on this hole.";b.click();return "Took it back."}
  if(has(/\btee\b/)&&has(/\b(mark|here|save)\b/)&&!has(/next/)){const b=$("play").querySelector("#pmark[data-tee]")||(!X.tee&&$("play").querySelector("[data-spot=tee]"));if(!b)return "The tee is already marked for this hole.";b.click();return "Marking the tee."}
  if(has(/\b(missed|miss)\b/)){const b=btn("[data-putt='0']");if(!b)return "You are not in putting range yet. Say landed here to mark your throw.";b.click();return "Missed putt marked."}
  if(has(/\b(made|in the basket|holed|chains|drained|sank|sunk)\b/)||(has(/\bputt\b/)&&has(/\b(good|in|landed)\b/))){const b=btn("[data-putt='1']")||btn("[data-holeout]");if(!b)return "This hole is already finished.";
    const first=b.hasAttribute("data-holeout")&&!myThrows(sel,pl.name).length;b.click();if(first)setTimeout(()=>{const c=btn("[data-holeout]");if(c)c.click()},250);return "In the basket."}
  if(has(/\b(landed|lands|mark|is here|it'?s here|right here)\b/)){const b=$("pmark");if(!b||b.hasAttribute("data-tee"))return b?"Mark the tee first. Say mark the tee.":"This hole is already finished.";
    if(disc){setDisc(disc);saveDraft()}voiceTags=lie||shape?{t:Date.now(),...(lie?{lie}:{}),...(shape?{shape}:{})}:null;b.click();return `Marking your throw${disc?" with the "+disc:""}.`}
  {const who=draft.players.findIndex(p=>t.includes(p.name.toLowerCase())),j=who>=0?who:thrower(),par=X.par,m=t.match(/\b(\d{1,2})\b/),w=Object.keys(NUMW).find(k=>new RegExp(`\\b(got|had|took|scored?|made|shot|a|an|put me down for)\\s+(a |an )?${k}\\b`).test(t));
    const n=has(/\bdouble bogey\b/)?par+2:has(/\btriple bogey\b/)?par+3:has(/\bbogey\b/)?par+1:has(/\bbirdie\b/)?par-1:has(/\beagle\b/)?par-2:has(/\bpar\b/)&&!has(/what|which/)?par:has(/\b(got|had|took|scored?|shot|put me down)\b/)&&m?+m[1]:w?NUMW[w]:null;
    if(n!=null){const r=voiceScore(j,n);if(r)return r}}
  if(lie||shape){const L=myThrows(sel,pl.name),x=L[L.length-1];if(!x||x.kind==="putt")return "Mark a throw first, then tell me where it landed.";if(lie)x.lie=lie;if(shape)x.shape=shape;saveDraft();renderThrows();return `Got it: ${[shape,lie==="ob"?"out of bounds":lie].filter(Boolean).join(", ")}.`}
  if(has(/\bnext\b/)&&has(/\btee\b/)||has(/\bwhich way\b/)){const N=nextTee();return N?`Head ${N.word} about ${N.ft} feet to the hole ${N.n+1} tee.`:"I do not have the next tee on the map yet."}
  if(has(/\bnext\b/)){$("pnext").click();return finOpen?"That was the last hole.":`Hole ${sel+1}.`}
  if(has(/\b(how far|distance|how long)\b/)){const d=$("pdist").textContent;return /\d/.test(d)?`${parseInt(d)} feet, ${$("pdistl").textContent}.`:"I do not have a distance yet."}
  if(has(/\b(what|which)\b.*\b(throw|disc|use)\b/)||has(/\bwhat should i\b/)){const lieP=lieOf(sel,pl.name),d=lieP&&X.basket?feet(lieP,X.basket):X.ft||null,SG=suggestDisc(pl.name,playsLike(d,elevAhead(sel,lieP))??d,throwsPlus());
    return SG?`Try the ${SG.name}. You average ${Math.round(SG.avg)} feet with it.${aimTip(SG,true)}`:d!=null&&d<=C2?"You are inside the circle. Putt it.":"I need three measured throws with a disc before I can pick one."}
  if(has(/\bhow('?s| am| is| are)\b.*\b(doing|round|score)\b/)||has(/\b(my|the) score\b/)){const O=new Set(playOrder()),P=curPars(),done=pl.scores.map((s,i)=>[s,P[i],i]).filter(x=>x[0]&&O.has(x[2])),rel=sum(done.map(x=>x[0]-x[1]));
    return done.length?`${draft.players.length>1?pl.name+" is":"You are"} ${rel===0?"even":Math.abs(rel)+(rel>0?" over":" under")} through ${done.length}.`:"No holes scored yet."}
  if(has(/\b(weather|wind|temperature)\b/)){const W=con("weather")&&wxFresh();return W?`${W.wind<4?"Calm":`Wind ${W.wind} miles an hour from the ${COMPASS[Math.round(W.dir/45)%8]}`}, ${W.temp} degrees.${X.tee&&X.basket&&W.wind>=4?` That is ${WIND_WORD[windRel(W,bearing(X.tee,X.basket))]} on this hole.`:""}`:"Live weather is off, or I have no reading yet. Turn it on in Customize your Caddy."}
  if(has(/\b(read|describe|tell me about|what('?s| is) (the|this) hole|hole)\b/)){speakHole(true);return ""}
  return null}
function heard(text){
  let t=String(text||"").toLowerCase().replace(/[.,!?]/g," ").replace(/\s+/g," ").trim();if(!t||!$("play").open||!$("pmores").hidden||finOpen)return false;
  const m=t.match(WAKE);if(!m)return false;t=t.slice(m.index+m[0].length).trim();if(!t){sayIt("Yes?");return true}
  const say=voiceDo(t);$("pear").classList.add("hit");setTimeout(()=>$("pear").classList.remove("hit"),900);
  if(say===null){playSay(`🎙 I heard "${t}" but did not understand. Tap the microphone to see what you can say.`);if("speechSynthesis" in window)sayIt("Sorry, I did not get that.");return true}
  if(say){playSay("🎙 "+say);if("speechSynthesis" in window)sayIt(say)}return true}
// "aim 15 feet right": only when the switch is on and the disc really does finish to one side
function aimTip(r,spokenForm){if(!con("aim")||!r||r.side==null||r.flights<5||Math.abs(r.side)<10)return "";const n=Math.round(Math.abs(r.side)/5)*5,way=r.side<0?"right":"left";return spokenForm?` Aim ${n} feet ${way}: it finishes ${r.side<0?"left":"right"} for you.`:` · aim ${n}′ ${way}`}
function listenSync(){ // listen exactly while the Play screen is open, the page is showing and the switch is on
  earWant=!!SR&&con("listen")&&$("play").open&&document.visibilityState==="visible"&&!talking;
  const b=$("pear");if(b){b.hidden=!(con("listen")&&$("play").open);b.classList.toggle("off",!earWant);b.textContent=!SR?"🎙 Voice commands need Chrome (tap for more)":earWant?'🎙 Listening: say "Caddy, landed here"':talking?"🔊 Caddy is talking…":"🎙 Voice is paused"}
  if(!earWant){if(ear){const e=ear;ear=null;try{e.onend=null;e.abort()}catch{}}return}
  if(ear)return;
  try{const r=new SR();r.continuous=true;r.interimResults=false;r.lang=navigator.language||"en-US";r.maxAlternatives=3;
    r.onresult=ev=>{for(let i=ev.resultIndex;i<ev.results.length;i++){if(!ev.results[i].isFinal)continue;const R=ev.results[i];for(let k=0;k<R.length;k++)if(heard(R[k].transcript))break}};
    r.onerror=ev=>{if(ev.error==="not-allowed"||ev.error==="service-not-allowed"){earWant=false;ear=null;playSay("🎙 The microphone is blocked. Allow it in the browser settings to use voice commands.",true);$("pear").classList.add("off")}};
    r.onend=()=>{ear=null;if(earWant)setTimeout(listenSync,Date.now()-earAt<1500?1500:250)}; // the browser stops listening after a pause: start again (not in a tight loop)
    earAt=Date.now();r.start();ear=r}catch{ear=null}}
document.addEventListener("visibilitychange",listenSync);

// ---- Field practice: ovals, tapping a landing spot, and the training dashboard ----
// The oval that holds about two throws in three: the middle of the points, stretched along the direction they spread most
function ovalOf(P){if(P.length<3)return null;const n=P.length,mx=sum(P.map(p=>p[0]))/n,my=sum(P.map(p=>p[1]))/n;
  const sxx=sum(P.map(p=>(p[0]-mx)**2))/(n-1),syy=sum(P.map(p=>(p[1]-my)**2))/(n-1),sxy=sum(P.map(p=>(p[0]-mx)*(p[1]-my)))/(n-1);
  const m=(sxx+syy)/2,d=Math.sqrt(((sxx-syy)/2)**2+sxy**2),K=1.5;
  return{cx:mx,cy:my,rx:Math.max(4,K*Math.sqrt(m+d)),ry:Math.max(4,K*Math.sqrt(Math.max(0,m-d))),deg:Math.atan2(2*sxy,sxx-syy)/2*180/Math.PI}}
// Every field throw of a player on one shared picture: x = feet right of the line, y = feet down the line from the tee
function fieldPoints(who,disc="*",last=0){let L=fdSessions(who);if(last)L=L.slice(-last);const out=[];
  for(const S of L){const ln=fieldLine(S);if(!ln)continue;for(const t of S.throws){if(disc!=="*"&&t.disc!==disc)continue;const b=toXY(t.to,S.tee);out.push({t,S,x:ln.sided?fieldSideOf(ln,b):0,y:ln.sided?fieldAlong(ln,b):t.ft,sided:ln.sided,tg:S.aim?feet(S.aim,t.to):null})}}
  return out}
// What the app knows about one field throw (shown when its dot is tapped)
function fieldThrowHTML(S,t,withDate){
  const ln=fieldLine(S),b=toXY(t.to,S.tee),side=ln&&ln.sided?Math.round(fieldSideOf(ln,b)):null,tg=S.aim?feet(S.aim,t.to):null,d=t.disc?discBy(t.disc):null;
  const same=S.throws.filter(x=>x.disc===t.disc).map(x=>x.ft),rank=S.throws.filter(x=>x.ft>t.ft).length+1,bits=[`Set ${t.set||1}`,FD_STYLE[t.style||"bh"],t.shape&&SHAPES[t.shape]?SHAPES[t.shape][1]:""].filter(Boolean);
  const rows=[side!=null?`${Math.abs(side)<6?"On":Math.abs(side)+"′ "+(side>0?"right of":"left of")} the ${ln.aimed?"target line":"middle of your throws"}`:"",
    tg!=null?`${tg}′ from the target${tg<=C1?", inside C1 🎯":tg<=C2?", inside C2":""}`:"",
    `${ordN(rank)} longest of ${S.throws.length} this session${same.length>1?` · this disc averaged ${Math.round(sum(same)/same.length)}′ here`:""}`,
    t.wind?`🌬 ${t.wind.s} mph, ${WIND_WORD[t.wind.r]||"wind"}${t.wind.f!=null?` · ${t.wind.f}°F`:""}`:"",
    `${withDate?fieldWhen(S.t)+" · ":""}${t.t?new Date(t.t).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):""}${t.acc?` · GPS within about ${t.acc}′`:""}`].filter(Boolean);
  return `<div class="fddetc"><span class="dmini">${d?discSVG(d,{small:true}):`<span class="fdq" style="display:grid;place-items:center;width:32px;height:32px;border-radius:50%;border:2px dashed var(--mute)">?</span>`}</span><div><b>${esc(t.disc||"Other disc")} <span class="num">${t.ft}′</span></b><small>${bits.map(esc).join(" · ")}</small>${rows.map(r=>`<div>${esc(r)}</div>`).join("")}</div>`+
    `<span class="fddx">${S.id===fdId?`<button type="button" data-fdundo="${t.id}" aria-label="Remove this throw">🗑</button>`:""}<button type="button" data-fd="nodet" aria-label="Close the throw details">✕</button></span></div>`}
// ---- the training dashboard: every field throw of one player, drawn five ways ----
let fdDash={disc:"*",last:0};
function dashScatterSVG(P){
  const W=360,far=Math.max(150,...P.map(p=>p.y)),step=far>450?100:50,top=Math.ceil(far*1.06/step)*step,wide=Math.max(top*.3,...P.map(p=>Math.abs(p.x)*1.2));
  const pad={t:14,b:26};let k=(W-16)/(2*wide),H=pad.t+pad.b+top*k;if(H>430){H=430;k=(H-pad.t-pad.b)/top}
  const X=v=>W/2+v*k,Y=v=>H-pad.b-v*k,f=v=>v.toFixed(1),by={};for(const p of P)(by[p.t.disc||""]=by[p.t.disc||""]||[]).push(p);
  const col=n=>fieldCol({name:n,disc:n?discBy(n):null});
  let g=`<defs><clipPath id="dsclip"><rect x="4" y="4" width="${W-8}" height="${f(H-pad.b)}" rx="10"/></clipPath></defs><rect x="4" y="4" width="${W-8}" height="${f(H-pad.b)}" rx="10" fill="#72AE5A" fill-opacity=".14"/><g clip-path="url(#dsclip)">`;
  for(let d=step;d<=top;d+=step)g+=`<circle cx="${X(0)}" cy="${Y(0)}" r="${f(d*k)}" fill="none" stroke="currentColor" opacity="${d%100?".1":".2"}"/>`;
  g+=`<line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="4" stroke="currentColor" opacity=".4" stroke-dasharray="3 5"/>`;
  if(con("ovals"))for(const [n,L] of Object.entries(by)){const o=ovalOf(L.filter(p=>p.sided).map(p=>[p.x,p.y]));if(o)g+=`<ellipse class="fdoval" cx="${f(X(o.cx))}" cy="${f(Y(o.cy))}" rx="${f(o.rx*k)}" ry="${f(o.ry*k)}" transform="rotate(${f(-o.deg)} ${f(X(o.cx))} ${f(Y(o.cy))})" fill="${col(n)}" fill-opacity=".16" stroke="${col(n)}" stroke-width="1.5"><title>${esc(n||"Other disc")}: about two throws in three land inside this oval</title></ellipse>`}
  g+=`</g>`;
  for(let d=step;d<=top;d+=step)if(!(d%100)||top<=300)g+=`<text x="${f(X(-d*.342))}" y="${f(Y(d*.94)+3)}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".7" paint-order="stroke" stroke="var(--card)" stroke-width="3">${d}′</text>`;
  for(const p of P)g+=`<circle class="fdpt" data-fdt="${p.t.id}" cx="${f(X(p.x))}" cy="${f(Y(p.y))}" r="5" fill="${col(p.t.disc||"")}" stroke="var(--card)" stroke-width="2"><title>${esc(p.t.disc||"Other disc")}: ${p.t.ft}′</title></circle>`;
  g+=`<text x="${X(0)}" y="${f(H-8)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">▲ tee</text><text x="10" y="${f(H-8)}" font-size="10" fill="currentColor" opacity=".6">◀ left</text><text x="${W-10}" y="${f(H-8)}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">right ▶</text>`;
  const leg=Object.keys(by).sort((a,b)=>by[b].length-by[a].length).map(n=>`<span><i style="background:${col(n)}"></i>${esc(n||"Other disc")} <small>${by[n].length}</small></span>`).join("");
  return `<svg viewBox="0 0 ${W} ${f(H)}" role="img" aria-label="Where every field throw landed, tee at the bottom, one colour per disc" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg><div class="fdleg">${leg}</div>`}
function dashHeatSVG(P){ // landing zones: the field cut into 25-foot squares, darker where more discs land
  const C=25,W=360,cell={};for(const p of P){const k=Math.floor(p.x/C)+"|"+Math.floor(p.y/C);cell[k]=(cell[k]||0)+1}
  const K=Object.keys(cell).map(k=>k.split("|").map(Number)),x0=Math.min(-2,...K.map(k=>k[0])),x1=Math.max(1,...K.map(k=>k[0])),y1=Math.max(4,...K.map(k=>k[1])),nx=x1-x0+1,ny=y1+1,s=Math.min((W-50)/nx,22),mx=Math.max(...Object.values(cell)),H=ny*s+26,ox=(W-nx*s)/2;
  let g="";for(const [k,n] of Object.entries(cell)){const [cx,cy]=k.split("|").map(Number);g+=`<rect x="${(ox+(cx-x0)*s+1).toFixed(1)}" y="${((y1-cy)*s+5).toFixed(1)}" width="${(s-2).toFixed(1)}" height="${(s-2).toFixed(1)}" rx="3" fill="#0B6FB8" fill-opacity="${(.18+.82*n/mx).toFixed(2)}"><title>${cy*C} to ${(cy+1)*C} ft out, ${cx<0?Math.abs(cx)*C+" to "+Math.abs(cx+1)*C+" ft left":cx*C+" to "+(cx+1)*C+" ft right"}: ${n} throw${n===1?"":"s"}</title></rect>`+(s>=16?`<text x="${(ox+(cx-x0)*s+s/2).toFixed(1)}" y="${((y1-cy)*s+s/2+8.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${n/mx>.45?"#fff":"currentColor"}">${n}</text>`:"")}
  for(let cy=0;cy<=y1;cy+=4)g+=`<text x="${(ox-6).toFixed(1)}" y="${((y1-cy)*s+s+3).toFixed(1)}" text-anchor="end" font-size="10" fill="currentColor" opacity=".7">${cy*C}′</text>`;
  const zx=ox+(0-x0)*s;g+=`<line x1="${zx.toFixed(1)}" x2="${zx.toFixed(1)}" y1="4" y2="${(ny*s+6).toFixed(1)}" stroke="currentColor" opacity=".45" stroke-dasharray="3 4"/><text x="${zx.toFixed(1)}" y="${(H-4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">▲ tee</text>`;
  return `<svg viewBox="0 0 ${W} ${H.toFixed(1)}" role="img" aria-label="Landing zones: 25-foot squares, darker where more throws land" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`}
function dashMissSVG(P){ // left and right of the line, in 10-foot steps
  const S=P.filter(p=>p.sided),B=10,W=360,H=150,lim=Math.min(100,Math.max(40,Math.ceil(Math.max(...S.map(p=>Math.abs(p.x)))/B)*B)),n=lim*2/B,bins=Array(n).fill(0);
  for(const p of S){const k=Math.max(0,Math.min(n-1,Math.floor((p.x+lim)/B)));bins[k]++}
  const mx=Math.max(...bins),bw=(W-24)/n;let g=`<line x1="12" x2="${W-12}" y1="${H-26}" y2="${H-26}" stroke="currentColor" opacity=".3"/>`;
  bins.forEach((c,i)=>{if(!c)return;const h=c/mx*(H-48),x=12+i*bw,lo=-lim+i*B;g+=`<rect x="${(x+1).toFixed(1)}" y="${(H-26-h).toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${lo<0?"#3FA7DD":"#F2A93B"}"><title>${lo<0?`${-lo-B} to ${-lo} ft left`:`${lo} to ${lo+B} ft right`}: ${c} throw${c===1?"":"s"}</title></rect><text x="${(x+bw/2).toFixed(1)}" y="${(H-30-h).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">${c}</text>`});
  g+=`<line x1="${W/2}" x2="${W/2}" y1="8" y2="${H-20}" stroke="currentColor" opacity=".5" stroke-dasharray="3 4"/><text x="12" y="${H-8}" font-size="10" fill="currentColor" opacity=".7">◀ ${lim}′ left</text><text x="${W/2}" y="${H-8}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">your line</text><text x="${W-12}" y="${H-8}" text-anchor="end" font-size="10" fill="currentColor" opacity=".7">${lim}′ right ▶</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="How many throws finished left and right of your line, in 10-foot steps" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`}
function fieldDashHTML(){
  const all=fdSessions(fdWho);if(!all.length)return `<p class="note">No field sessions yet for ${esc(fdWho)}. Throw one and the dashboard fills in.</p><div class="row fdacts"><button type="button" data-fd="back">◀ Back</button></div>`;
  const names=[...new Set(all.flatMap(S=>S.throws.map(t=>t.disc||"")))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b));if(fdDash.disc!=="*"&&!names.includes(fdDash.disc))fdDash.disc="*";
  const P=fieldPoints(fdWho,fdDash.disc,fdDash.last),S=P.filter(p=>p.sided),T=P.filter(p=>p.tg!=null),r=Math.round,d=P.map(p=>p.t.ft);
  if(!P.length)return `<p class="note">No throws match.</p><div class="row fdacts"><button type="button" data-fd="back">◀ Back</button></div>`;
  const tile=(v,l)=>`<div class="stat"><b class="num">${v}</b><span>${l}</span></div>`,nS=new Set(P.map(p=>p.S.id)).size,mean=sum(S.map(p=>p.x))/(S.length||1);
  const FR=fieldRows().filter(t=>t.p===fdWho&&(fdDash.disc==="*"||t.disc===fdDash.disc)&&(!fdDash.last||P.some(p=>p.t.id===t.id))),LD=discStats(FR).filter(x=>x.disc&&x.flights);
  const gauge=(pct,l,n)=>`<div class="fdgauge"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="12" stroke-linecap="round"/><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="#fa6e00" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100"/></svg><b class="num">${pct}%</b><span>${l}<small>${n}</small></span></div>`;
  return `<section class="fddash"><h3>🎯 Shot training dashboard</h3>
    <div class="fdfilt"><label>Disc <select id="fdddisc"><option value="*">All discs</option>${names.map(n=>`<option value="${esc(n)}"${n===fdDash.disc?" selected":""}>${n?esc(n):"Other disc"}</option>`).join("")}</select></label>
      <span class="seg" role="group" aria-label="Which sessions">${[[0,"All"],[5,"Last 5"],[1,"Last"]].map(([k,l])=>`<button type="button" data-fdlast="${k}" aria-pressed="${fdDash.last===k}">${l}</button>`).join("")}</span></div>
    <div class="stats fdtiles">${tile(d.length,d.length===1?"throw":"throws")+tile(r(sum(d)/d.length)+"′","average")+tile(Math.max(...d)+"′","longest")}</div>
    <p class="small-note">${plural(nS,"session")}. Each session is turned so its target line (or the middle of its throws) points straight up.</p>
    <h3>Where they land</h3><div class="fdchart" id="fddchart">${dashScatterSVG(P)}</div><div id="fddet" class="fddet"></div>
    <p class="small-note">Tap a dot for that throw.${con("ovals")?" The ovals hold about two throws in three for each disc: small and round is what you want.":""}</p>
    ${S.length>=3?`<h3>Left or right?</h3><div class="fdchart">${dashMissSVG(P)}</div><p class="fdhl">${Math.abs(mean)<6?"On average you finish right on your line.":`On average you finish ${r(Math.abs(mean))}′ ${mean>0?"right":"left"} of your line.`} ${r(S.filter(p=>Math.abs(p.x)<=FD_ONLINE).length/S.length*100)}% of throws finish within ${FD_ONLINE}′ of it.</p>`:""}
    ${T.length?`<h3>Hitting the target</h3><div class="fdgauges">${gauge(r(T.filter(p=>p.tg<=C1).length/T.length*100),"inside C1",`${T.filter(p=>p.tg<=C1).length} of ${T.length} within ${C1}′`)}${gauge(r(T.filter(p=>p.tg<=C2).length/T.length*100),"inside C2",`${T.filter(p=>p.tg<=C2).length} of ${T.length} within ${C2}′`)}</div><p class="small-note">Only sessions with a target marked. Average finish: ${r(sum(T.map(p=>p.tg))/T.length)}′ from the target.</p>`:`<p class="note">🎯 Mark a target in your next session and this dashboard also shows how often you land inside C1 and C2.</p>`}
    ${P.length>=4?`<h3>Landing zones</h3><div class="fdchart">${dashHeatSVG(P)}</div><p class="small-note">The field in 25-foot squares. Darker = more discs land there; the number is how many.</p>`:""}
    ${LD.length?`<h3>Distance ladder</h3><div class="fdchart" style="max-width:none">${ladderSVG(LD,360)}</div><p class="small-note">Field throws only. Dot = average, bar = where most throws land, tick = longest.</p>`:""}
    <div class="row fdacts"><button type="button" class="primary" data-fd="trend">📈 Compare sessions</button><button type="button" data-fd="back">◀ Back</button></div></section>`}
// ---- Trend forecast: a straight line through the sessions, carried 90 days ahead ----
function fieldForecast(R,k){
  if(!con("forecast"))return "";const M=FD_MET[k],P=R.map(x=>({d:x.S.t/864e5,v:M.f(x.s)})).filter(x=>x.v!=null);if(P.length<3)return "";
  const span=P[P.length-1].d-P[0].d;if(span<3)return `<p class="small-note">🔮 A forecast needs sessions at least a few days apart.</p>`;
  const n=P.length,mx=sum(P.map(p=>p.d))/n,my=sum(P.map(p=>p.v))/n,sl=sum(P.map(p=>(p.d-mx)*(p.v-my)))/sum(P.map(p=>(p.d-mx)**2)),now=my+sl*(P[n-1].d-mx);
  let then=now+sl*90;if(M.u==="%")then=Math.max(0,Math.min(100,then));then=Math.max(0,then);const dv=Math.round(then-now),when=new Date(Date.now()+90*864e5).toLocaleDateString(undefined,{month:"long"});
  if(Math.abs(dv)<(M.u==="%"?3:5))return `<p class="small-note">🔮 At this pace your ${M.l.toLowerCase()} stays about where it is through ${when}.</p>`;
  const good=(dv>0)===!!M.hi;
  return `<p class="fdfore ${good?"good":"bad"}">🔮 At this pace your ${M.l.toLowerCase()} ${dv>0?"gains":"drops"} about ${Math.abs(dv)}${M.u} by ${when} (${M.pre||""}${Math.round(then)}${M.u}). <small>A straight line through ${n} sessions${n<5?": a few more sessions make it steadier":""}.</small></p>`}
// ---- Player Card: your best numbers as a picture to share ----
async function playerCardCanvas(me){
  const W=1080,H=1350,MONT="Montserrat, system-ui, sans-serif",SYS="system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";
  await document.fonts.load("800 40px Montserrat").catch(()=>{});
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  const txt=(s,x,y,font,col,align="left",max)=>{g.font=font;g.fillStyle=col;g.textAlign=align;if(max)g.fillText(s,x,y,max);else g.fillText(s,x,y);g.textAlign="left"};
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#0F4F7C");bg.addColorStop(1,"#062a45");g.fillStyle=bg;g.fillRect(0,0,W,H);
  // a few faint flight lines across the card
  g.strokeStyle="rgba(114,174,90,.22)";g.lineWidth=6;g.setLineDash([18,16]);for(const [a,b,c] of [[-60,520,300],[-60,900,620],[200,1400,980]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(W*.55,c-260,W+60,c);g.stroke()}g.setLineDash([]);
  txt("CHAIN",70,110,`800 40px ${MONT}`,"#fff");const cw=(g.font=`800 40px ${MONT}`,g.measureText("CHAIN ").width);txt("GANG",70+cw,110,`800 40px ${MONT}`,"#72AE5A");
  txt("PLAYER CARD",W-70,110,`700 30px ${MONT}`,"rgba(255,255,255,.8)","right");
  let fs=120;g.font=`800 ${fs}px ${MONT}`;while(fs>56&&g.measureText(me).width>W-140){fs-=6;g.font=`800 ${fs}px ${MONT}`}
  txt(me,70,260,`800 ${fs}px ${MONT}`,"#fff");
  const G=gameStats(me),TP=throwsPlus().filter(t=>t.p===me),ST=discStats(TP),fl=TP.filter(t=>t.kind!=="putt"&&t.ft>0&&(t.acc==null||t.acc<=50)),long=fl.reduce((m,t)=>!m||t.ft>m.ft?t:m,null);
  const c1=G.putts.filter(x=>x.d<=C1),gr=ST.map(r=>({r,g:gradeOf(r)})).filter(x=>x.g!=null).sort((a,b)=>b.g-a.g)[0],full=G.R.filter(r=>layoutKey(r)==="all");
  let best=null;for(const r of full){const p=r.players.find(q=>q.name===me),v=relOf(r,p);if(!best||v<best.v)best={v,r}}
  const fav=ST.slice().sort((a,b)=>b.n-a.n)[0],holes=sum(G.R.map(r=>r.players.find(q=>q.name===me).scores.filter(Boolean).length));
  txt([plural(G.R.length,"round"),plural(holes,"hole"),fl.length?plural(fl.length,"measured throw"):""].filter(Boolean).join("   ·   "),70,320,`600 34px ${SYS}`,"rgba(255,255,255,.85)");
  const S=[[long?Math.round(long.ft)+"′":"–","LONGEST THROW",long&&long.disc?long.disc:""],[c1.length?Math.round(c1.filter(x=>x.m).length/c1.length*100)+"%":"–","CIRCLE 1 PUTTING",c1.length?`${c1.filter(x=>x.m).length} of ${c1.length}`:"putt on the Play screen"],
    [gr?String(gr.g):"–","CONSISTENCY GRADE",gr?gr.r.name:"3 throws with a disc"],[best?fmt(best.v):"–","BEST ROUND",best?(best.r.courseName||"").replace(/ \(\d+\)$/,""):"finish a full round"],
    [G.chances?Math.round(G.backs/G.chances*100)+"%":"–","BOUNCE-BACK",G.chances?`${G.backs} of ${G.chances}`:""],[fav?fav.name:"–","GO-TO DISC",fav?plural(fav.n,"throw"):""]];
  S.forEach(([v,l,sub],i)=>{const x=70+(i%2)*480,y=380+Math.floor(i/2)*250,w=460,h=226;g.fillStyle=i===0?"rgba(242,169,59,.2)":"rgba(255,255,255,.09)";g.beginPath();g.roundRect(x,y,w,h,28);g.fill();
    let f=v.length>7?64:96;g.font=`800 ${f}px ${MONT}`;while(f>40&&g.measureText(v).width>w-56){f-=4;g.font=`800 ${f}px ${MONT}`}
    txt(v,x+28,y+112,`800 ${f}px ${MONT}`,i===0?"#FFD76A":"#fff");txt(l,x+28,y+160,`700 26px ${MONT}`,"#9fd08a");if(sub)txt(sub,x+28,y+198,`500 26px ${SYS}`,"rgba(255,255,255,.75)","left",w-56)});
  // footer: where to get the app, with a code to scan
  const fy=1150;g.fillStyle="#72AE5A";g.fillRect(0,fy-20,W,8);
  let qr=false;try{await loadScript("lib/qrcode.js");const q=qrcode(0,"M");q.addData(APP_URL);q.make();const n=q.getModuleCount(),px=Math.floor(150/n),s=px*n,qx=70+Math.round((158-s)/2),qy=fy+16+Math.round((158-s)/2);
    g.fillStyle="#fff";g.beginPath();g.roundRect(70,fy+16,158,158,14);g.fill();g.fillStyle="#0B416B";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect(qx+c*px,qy+r*px,px,px);qr=true}catch{}
  const tx=qr?260:70;txt("Free disc golf scorecard and caddy",tx,fy+70,`700 36px ${MONT}`,"#fff");txt(APP_URL.replace(/^https?:\/\//,"").replace(/\/$/,""),tx,fy+120,`600 32px ${SYS}`,"#9fd08a");txt("No sign-up. No subscription. Your data stays on your phone.",tx,fy+162,`500 24px ${SYS}`,"rgba(255,255,255,.7)","left",W-tx-60);
  return cv}
let pcBlob=null;
async function openPlayerCard(){
  const me=caddyMe(),cv=await playerCardCanvas(me);pcBlob=await new Promise(ok=>cv.toBlob(ok,"image/png"));
  if($("pcimg").src)URL.revokeObjectURL($("pcimg").src);$("pcimg").src=URL.createObjectURL(pcBlob);$("pcimg").alt=`${me}'s Player Card: longest throw, circle 1 putting, consistency grade, best round, bounce-back and go-to disc`;
  $("pcmsg").textContent="";if(!$("pcardd").open)$("pcardd").showModal()}
$("pcshare").onclick=async()=>{if(!pcBlob)return;const how=await giveFile(pcBlob,`${caddyMe().replace(/[^\w-]+/g,"-").toLowerCase()||"player"}-chain-gang-card.png`,"My Chain Gang Player Card");if(how)$("pcmsg").textContent=`Player Card ${how}.`};
$("cdcard").onclick=openPlayerCard;
let caddyRows=[];
function renderCaddy(){
  const me=caddyMe(),ns=names(),L=discs(),T=throwsPlus().filter(t=>t.p===me),ST=discStats(T),by=Object.fromEntries(ST.map(r=>[r.name,r]));
  $("cdme").innerHTML=ns.map(n=>`<option${n===me?" selected":""}>${esc(n)}</option>`).join("");$("cdme").hidden=ns.length<2;
  const fl=T.filter(t=>t.kind!=="putt"&&t.ft>0&&(t.acc==null||t.acc<=50)),long=fl.reduce((m,t)=>!m||t.ft>m.ft?t:m,null),inBag=L.filter(d=>d.bag);
  $("cdsub").textContent=L.length?`${me}'s bag: what is in it, how far each disc really flies, and what to reach for.`:"Add the discs you carry and the Caddy starts learning how far you throw each one.";
  drawBag($("cdbag"),$("cdbagnote"));
  const tile=(v,l,win)=>`<div class="stat${win?" win":""}"><b class="num">${v}</b><span>${l}</span></div>`;
  $("cdtiles").innerHTML=tile(inBag.length,`disc${inBag.length===1?"":"s"} in the bag`)+tile(fl.length,"throws measured")+tile(long?Math.round(long.ft)+"′":"–",long?`longest${long.disc?", "+esc(long.disc):""}`:"longest throw",!!long);
  // the ladder: discs in the bag first (longest on top), then shelf discs that have throws
  const rows=L.map(d=>({...(by[d.name]||{flights:0}),disc:d,name:d.name})),fit=speedFit(rows);
  for(const r of rows)if(!r.flights&&fit&&r.disc.speed!=null&&r.disc.speed!==""&&r.disc.type!=="putter")r.est=Math.max(60,fit(+r.disc.speed));
  caddyRows=rows;
  const show=rows.filter(r=>r.disc.bag||r.flights).sort((a,b)=>(b.avg??b.est??-1)-(a.avg??a.est??-1));
  $("cdladh").textContent=`How far ${ns.length>1?me+" throws":"you throw"} each disc`;
  $("cdladder").innerHTML=show.length?ladderSVG(show,Math.max(300,Math.min(560,$("cdladder").clientWidth||340)))+`<p class="note" style="margin-top:2px">Dot = average. Bar = where most throws land. Tick = longest. ${show.some(r=>r.est&&!r.flights)?"A dashed circle is a guess from the disc's speed number and your other discs.":""}</p>`:`<div class="empty">No discs yet. Tap + Add a disc.</div>`;
  {const gh=myGameHTML(me,ST);$("cdgameh").hidden=false;
    $("cdgame").innerHTML=gh||(custPicked()?`<p class="note" id="cdgoff">Your Caddy is keeping it simple. Turn numbers on any time in 🎛 Customize your Caddy.</p>`
      :`<div class="gcard cdstart" id="cdstart"><h4><span aria-hidden="true">🎛</span> Train your Caddy</h4><p class="note">Your Caddy can learn a lot more from the throws you already mark. Pick how much you want to see. You can change it any time.</p>${custSetsHTML()}</div>`)}
  $("cdtips").innerHTML=L.length?caddyTips(rows,me).map(([i,t])=>`<li><span aria-hidden="true">${i}</span>${esc(t)}</li>`).join(""):"";
  caddyPick(rows);
  const item=d=>{const r=by[d.name];return `<div class="cdrow"><button type="button" class="dk" data-dcard="${d.id}" aria-label="${esc(d.name)} stats">${discSVG(d,{small:true})}</button><span><button type="button" class="nm" data-dcard="${d.id}">${esc(d.name)}</button><small>${[d.type,flNums(d),r&&r.flights?`${r.flights} throw${r.flights===1?"":"s"}, avg ${Math.round(r.avg)}′`:"no throws yet"].filter(Boolean).map(esc).join(" · ")}</small></span><button type="button" data-cdbag="${d.id}">${d.bag?"To shelf":"To bag"}</button></div>`};
  const off=L.filter(d=>!d.bag),ord=(a,b)=>TORDER[a.type||""]-TORDER[b.type||""]||a.name.localeCompare(b.name);
  $("cdlist").innerHTML=L.length?`<div class="cdgroup">In the bag (${inBag.length})</div>`+(inBag.sort(ord).map(item).join("")||`<div class="empty">Nothing in the bag.</div>`)+(off.length?`<div class="cdgroup">On the shelf (${off.length})</div>`+off.sort(ord).map(item).join(""):""):`<div class="empty">Your disc library is empty.</div>`;
  const home=ls.get("cg-home","");
  $("cdhome").innerHTML=`<option value="">No home course</option>`+Object.entries(COURSES).map(([k,c])=>`<option value="${esc(k)}"${k===home?" selected":""}>${esc(courseLabel(c))}</option>`).join("");
  $("cdleft").checked=!!popt().left;$("cdsnd").checked=ls.get("cg-sound",true)!==false;$("cdaer").checked=aerialOn();
  // A disc that just joined the bag flies in. Not while a dialog covers the page: then it waits until the dialog closes.
  if(!document.querySelector("dialog[open]")){
    const now=new Set(inBag.map(d=>d.id)),old=renderCaddy._bag,fresh=old?[...now].filter(id=>!old.has(id)):[];renderCaddy._bag=now;
    if(fresh.length&&fresh.length<=6){
      if(!bagFrom){const r=$("cdbag").getBoundingClientRect();if(r.top<56||r.bottom>innerHeight-64)$("cdbag").scrollIntoView({block:"center"})} // added in the disc editor: bring the bag into view
      fresh.forEach((id,k)=>flyToBag(id,k))}
    bagFrom=null}
}
let bagFrom=null; // where on the screen the tapped "To bag" disc was
function flyToBag(id,k=0){
  const el=[...document.querySelectorAll("#cdbag .slots .dk")].find(x=>x.dataset.dcard===id);if(!el)return;
  const to=el.getBoundingClientRect(),f=bagFrom;
  if(to.bottom<0||to.top>innerHeight){ // the bag is scrolled off the screen: throw the disc off the edge toward it
    if(!f||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const g=document.createElement("div");g.className="bagghost";g.innerHTML=el.innerHTML;
    g.style.cssText=`left:${f.left}px;top:${f.top}px;width:${f.width}px;height:${f.height}px;--dx:${((to.left+to.width/2-f.left-f.width/2)*.6).toFixed(0)}px;--dy:${(to.bottom<0?-(f.bottom+40):innerHeight-f.top+40).toFixed(0)}px`;
    document.body.appendChild(g);setTimeout(()=>g.remove(),640);return}
  // from the row that was tapped, or thrown in from past the right edge of the screen
  el.style.setProperty("--dx",(f?f.left+f.width/2-(to.left+to.width/2):innerWidth-to.left+40).toFixed(0)+"px");
  el.style.setProperty("--dy",(f?f.top+f.height/2-(to.top+to.height/2):-90).toFixed(0)+"px");
  el.style.setProperty("--s",f?(f.width/to.width).toFixed(2):".7");el.style.setProperty("--z",el.style.zIndex||"0");
  el.style.animationDelay=k*130+"ms";el.classList.add("fly");
  setTimeout(()=>{el.classList.remove("fly");el.style.animationDelay="";const B=$("cdbag");B.classList.add("thump");setTimeout(()=>B.classList.remove("thump"),340)},760+k*130);
}
// Aerial photos off: stop asking USGS and throw away the squares already saved on this phone
$("cdaer").onchange=()=>{const on=$("cdaer").checked;ls.set("cg-aerial",on);warmed.clear();
  if(!on){for(const t of TILES.values())if(t.st==="ok")URL.revokeObjectURL(t.url);TILES.clear();tileQ.length=0;tileQlow.length=0;try{caches.delete(TILE_CACHE)}catch{}}
  vb=null;renderMap();if(on)warmCourse();$("msg").textContent=on?"Aerial photos are on. The photos of a course you mapped download when you pick it.":"Aerial photos are off, and the saved pictures were removed from this phone."};
$("cdsnd").onchange=()=>{ls.set("cg-sound",$("cdsnd").checked);if($("cdsnd").checked)chains(9,.4,.3)};
$("cdme").onchange=()=>{ls.set("cg-me",$("cdme").value);renderCaddy()};
$("cddist").oninput=()=>caddyPick(caddyRows);
$("cdhome").onchange=()=>{ls.set("cg-home",$("cdhome").value);ls.set("cg-home-day","")};
$("cdleft").onchange=()=>setPopt("left",$("cdleft").checked);
$("cdadd").onclick=async()=>{await openDiscs("edit");$("dnew").focus()};
$("cdedit").onclick=()=>openDiscs("edit");
$("cdprac").onclick=()=>{pracWho=caddyMe();openPractice()};
$("cddata").onclick=openData;
$("cdbk").onclick=()=>{showTab("stats");$("bk").scrollIntoView({block:"center"})};
$("caddy").addEventListener("click",e=>{const c=e.target.closest("[data-dcard]"),t=e.target.closest("[data-cdbag]");
  if(t){const L=discs(),d=L.find(x=>x.id===t.dataset.cdbag);if(d){d.bag=!d.bag;const k=t.closest(".cdrow").querySelector(".dk");bagFrom=d.bag&&k?k.getBoundingClientRect():null;saveDiscs(L);renderThrows()}}
  else if(c)openCard(c.dataset.dcard)});
$("discd").addEventListener("close",caddySoon);$("dcard").addEventListener("close",caddySoon);$("pracd").addEventListener("close",caddySoon);
// Home course: the first time the app opens each day, an empty card starts there
{const h=ls.get("cg-home","");if(h&&COURSES[h]&&ls.get("cg-home-day","")!==today()){ls.set("cg-home-day",today());
  if(!busyRound()&&!draft.ghost&&draft.course!==h&&!location.hash){draft.course=h;draft.holes=null;draft.start=null;draft.pos={};sel=null;ls.set("cr-draft2",draft)}}}

if(DONATE_URL){$("donate").href=DONATE_URL;$("donate-wrap").hidden=false;$("info-donate-a").href=DONATE_URL;$("info-donate").hidden=false}
$("infob").onclick=()=>$("info").showModal();
// Privacy: say plainly whether this copy of the app counts anything, and let the player switch it off
$("privnone").hidden=!!COUNT_CODE;$("privcount").hidden=!COUNT_CODE;$("countok").checked=ls.get("cg-count",true)!==false;
$("countok").onchange=()=>{ls.set("cg-count",$("countok").checked);if(!$("countok").checked)ls.set("cg-countq",[])};
// First visit: a short welcome (name, course, go) instead of the long help page. A link (invite, challenge, sticker, course) has its own welcome.
function openFirst(){
  $("fcourse").innerHTML=Object.entries(COURSES).map(([k,c])=>`<option value="${esc(k)}"${k===draft.course?" selected":""}>${esc(courseLabel(c))}</option>`).join("")+`<option value="__new">My course is not here: build it</option>`;
  const note=()=>{$("fcnote").textContent=$("fcourse").value==="__new"?"You will add the holes and pars next. It takes about two minutes.":"This becomes your home course. You can change it on the Caddy page."};
  $("fcourse").onchange=note;note();$("first").showModal();
  $("firsth").tabIndex=-1;$("firsth").focus(); // not the name box: that would pop the keyboard over the welcome
}
function firstApply(){
  const nm=$("fname").value.trim().slice(0,20),k=$("fcourse").value;
  if(nm&&!rounds.length&&draft.players.length){draft.players[0].name=nm;ls.set("cg-me",nm)}
  if(k!=="__new"&&COURSES[k]){ls.set("cg-home",k);ls.set("cg-home-day",today());if(k!==draft.course)useCourse(k)}
  saveDraft();renderCard();renderHist();$("first").close();return k;
}
$("fgo").onclick=()=>{if(firstApply()==="__new")openEditor(null);else openPlay()};
$("flook").onclick=()=>{if(firstApply()==="__new")openEditor(null)};
$("fhow").onclick=()=>{firstApply();$("info").showModal()};
$("frestore").onclick=()=>{$("first").close();showTab("stats");$("restore").click()};
$("fname").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("fname").blur()}};
if(!ls.get("cg-seen-info",false)){ls.set("cg-seen-info",true);
  if(!/#(chal|join|tee|course)=/.test(location.hash))setTimeout(()=>{if(document.querySelector("dialog[open]"))return;if(rounds.length||busyRound())$("info").showModal();else openFirst()},400)}
// aces already on the card when the app opens were celebrated before
draft.aced=[...new Set([...(draft.aced||[]),...draft.players.flatMap(p=>p.scores.map((s,i)=>s===1?p.name+"|"+i:null).filter(Boolean))])];
document.body.dataset.tab=curTab;showTab(curTab);
// Usage counts for this opening: one visit, and once a week "week-N" = how many weeks since this phone first used Chain Gang.
// That is how we can tell whether players come back, with no id: GoatCounter just sees a count of "week-2", "week-3"...
{const first=[ls.get("cg-first",today()),...rounds.map(r=>r.date).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d||""))].sort()[0];ls.set("cg-first",first);
  const wk=Math.floor((Date.parse(today())-Date.parse(first))/(7*864e5))+1,lbl=wk>=10?"week-10-plus":"week-"+wk;
  count(installedNow()?"/installed":"/app",false);
  if(ls.get("cg-count-wk","")!==lbl){ls.set("cg-count-wk",lbl);count(lbl)}
  setTimeout(countFlush,4000)}
renderCard();renderHist();renderInstall();joinFromLink();challengeFromLink().then(()=>resumeChallenge());teeFromLink();courseFromLink();
// The phone reloaded the page in the middle of a round on the play screen: go straight back to it
if(ls.get("cg-play","")===(draft.gid||"1")&&!location.hash&&(draft.players.some(p=>p.scores.some(Boolean))||draft.throws.length))openPlay();
addEventListener("hashchange",()=>{joinFromLink();challengeFromLink();teeFromLink();courseFromLink()}); // a link opened while the app is already open
loadDiscPhotos().then(()=>{renderThrows();renderHist();caddySoon()});
if(navigator.onLine){setTimeout(retryElev,1500);setTimeout(flushIdeas,3000)}
$("store").textContent="Saving on this device. Download a backup now and then.";
// Ask the browser not to clear our saved rounds when the phone runs low on space
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
// A first safety copy a few seconds after opening, and warm up Google's sign-in script if Drive is connected
setTimeout(()=>{safetyCopy();if(GOOGLE_CLIENT_ID&&gd()&&navigator.onLine)loadScript("https://accounts.google.com/gsi/client").catch(()=>{})},2500);
// The service worker keeps a copy of the app so it opens with no signal
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
(async()=>{
  try{
    if(!window.claude||!claude.use)return;
    const db=await claude.use("db"),user=await claude.use("user");
    if(!db||!user)return;
    const id=await user.id();coll=db.collection("data/users/"+id+"/rounds");
    const local=rounds.slice();
    coll.onSnapshot(snap=>{
      const docs=(snap&&(snap.docs||snap))||[];
      rounds=Array.from(docs).map(d=>typeof d.data==="function"?d.data():d).map(norm).filter(Boolean);
      for(const r of local)if(!rounds.some(x=>x.id===r.id)){rounds.push(r);coll.doc(r.id).set(r).catch(()=>{})}
      local.length=0;ls.set("cr-rounds2",[]);ls.set("cr-rounds",[]);
      $("store").textContent="Rounds sync to your Claude account, private to you, on any device.";renderCard();renderHist();
    },()=>{$("store").textContent="Cloud sync unavailable; saving on this device."});
  }catch{$("store").textContent="Cloud sync unavailable; saving on this device."}
})();
// ---- The four numbers on a disc: a plain explainer, with one sketch that bends as you change the numbers ----
// The sketch is an illustration of what the words mean, not a prediction: it uses the same simple rule as the flight chart
// (turn = a drift early, while the disc is fast; fade = a hook late, as it slows), and its length only says "flies shorter / farther".
const FL_RANGE={speed:[1,14],glide:[1,7],turn:[-5,1],fade:[0,5]};
const FL_PRESETS=[["Putter",2,3,0,1],["Midrange",5,4,-1,1],["Fairway driver",7,5,-2,1],["Distance driver",12,5,-1,3],["Very understable",9,5,-4,1],["Very overstable",10,3,0,4]];
const FL_HANDS={rhbh:["Right-handed backhand",1],rhfh:["Right-handed forehand",-1],lhbh:["Left-handed backhand",-1],lhfh:["Left-handed forehand",1]};
// "Your throw" stays fixed while the disc changes: [label, the fastest disc speed this throw brings to life, how far it carries]
const FL_THROW={easy:["Easy",6,.7],avg:["Average",9,.85],hard:["Hard",12,1]};
let fl={speed:7,glide:5,turn:-2,fade:1,hand:ls.get("cg-flhand","rhbh"),thr:ls.get("cg-flthrow","avg"),name:""},flPin=null;
// What one fixed throw does to a disc: too slow for the disc = less turn, more fade, less carry; faster than it needs = more turn
function flEff(f){const T=FL_THROW[f.thr]||FL_THROW.avg,over=Math.max(0,f.speed-T[1]),r=T[1]/f.speed,c=(v,a,b)=>Math.max(a,Math.min(b,v)),boost=1+.25*c((r-1.3)/.7,0,1);
  return{over,boost,turn:f.turn<0?f.turn*c((r-.55)/.45,0,1)*boost:f.turn,fade:f.fade*(1+Math.max(0,1-r)),len:(110+20*f.speed+10*f.glide)/460*T[2]*Math.max(.6,1-.07*over)}}
const flNum=(v,signed)=>(signed&&v>0?"+":"")+String(v).replace("-","−"); // only turn is written with a plus sign
const flSide=(t,f)=>{const E=flEff(f),k=Math.min(1.6,E.len/.55);return t=>(-E.turn*9*Math.sin(Math.PI*.75*t)*.9-E.fade*11*t**3)*k*(FL_HANDS[f.hand]||FL_HANDS.rhbh)[1]};
function flightWords(f){
  const m=(FL_HANDS[f.hand]||FL_HANDS.rhbh)[1],x=flSide(0,f),turnSide=m>0?"right":"left",fadeSide=m>0?"left":"right";
  let peak=0;for(let i=0;i<=40;i++)peak=Math.max(peak,x(i/40)*m);const end=-x(1)*m; // peak: toward the turn side; end: toward the fade side
  const amt=v=>v<10?"a little":v<24?"clearly":"a lot",s=f.turn+f.fade;
  const stab=s<0?["Understable","It likes to drift the turn way and fades only a little. Easier for slower arms; in a headwind it can turn too far."]:s<2?["Stable","It mostly goes where you point it, with a gentle finish. The workhorse kind of disc."]:["Overstable","It resists turning and always finishes with a hook. Dependable in wind and around corners, but it costs distance."];
  const say=(peak>=4?`It drifts ${amt(peak)} to the ${turnSide} while it is flying fast`:`It holds a straight line while it is flying fast`)+
    (end>=4?`, then hooks ${amt(end)} to the ${fadeSide} as it slows down.`:end>-4?(peak>=4?`, then settles back close to your line.`:` and lands close to where you aimed.`):`, and never comes all the way back: it lands to the ${turnSide}.`);
  const sp=f.speed<=3?"Putter speed: anyone can throw it fast enough.":f.speed<=6?"Midrange speed: comfortable for most players.":f.speed<=9?"Fairway driver speed: it wants a solid, smooth throw.":"Distance driver speed: it needs a fast arm to fly the way its numbers say.";
  const gl=f.glide<=2?"Low glide: it comes down quickly, which helps on approaches and in wind.":f.glide<=4?"Medium glide: an ordinary amount of hang time.":"High glide: it stays in the air a long time, which adds distance.";
  const E=flEff(f),T=FL_THROW[f.thr]||FL_THROW.avg,thr=E.over>=2?`${T[0]} throw, speed ${flNum(f.speed)} disc: the throw is too slow for it, so it turns less, fades sooner and lands shorter than its numbers promise.`:E.over>0?`${T[0]} throw, speed ${flNum(f.speed)} disc: just short of the speed it wants, so it fades a touch early.`:E.boost>=1.1&&f.turn<=-2?`${T[0]} throw, speed ${flNum(f.speed)} disc: faster than it needs, so it turns more than its number says.`:`${T[0]} throw, speed ${flNum(f.speed)} disc: fast enough, so it flies the way its numbers say.`;
  return{stab,say,sp,gl,peak,end,thr}}
function flightSketch(f){
  const W=360,H=224,cx=W/2,y0=H-30,k=1.25,pts=q=>{const len=Math.min(1,flEff(q).len*1.15),top=y0-len*(y0-30),x=flSide(0,q),L=[];for(let i=0;i<=40;i++){const t=i/40;L.push([cx+x(t)*k,y0-(y0-top)*t])}return L},
    dOf=L=>L.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1)).join(""),P=pts(f),d=dOf(P),G=flPin?pts({...flPin,hand:f.hand,thr:f.thr}):null,
    m=(FL_HANDS[f.hand]||FL_HANDS.rhbh)[1],w=flightWords(f),end=P[40];
  let pk=P[0];for(const p of P)if((p[0]-cx)*m>(pk[0]-cx)*m)pk=p;
  const lab=(p,txt,side)=>`<text x="${(p[0]+side*12).toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="${side>0?"start":"end"}" font-size="12" font-weight="800" font-family="Montserrat,system-ui,sans-serif" fill="var(--jun)" paint-order="stroke" stroke="var(--card)" stroke-width="4">${txt}</text>`;
  let g=`<rect x="6" y="6" width="${W-12}" height="${H-34}" rx="12" fill="#72AE5A" fill-opacity=".13"/>`+
    `<line x1="${cx}" x2="${cx}" y1="14" y2="${y0}" stroke="currentColor" opacity=".4" stroke-dasharray="3 5"/><text x="${cx}" y="22" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".7" paint-order="stroke" stroke="var(--card)" stroke-width="3">where you aimed</text>`+
    (G?`<path id="flghost" d="${dOf(G)}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" opacity=".6"/><circle cx="${G[40][0].toFixed(1)}" cy="${G[40][1].toFixed(1)}" r="6" fill="var(--card)" stroke="currentColor" stroke-width="2" opacity=".75"/>`:"")+
    `<path id="flpath" d="${d}" fill="none" stroke="var(--jun)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`+
    (w.peak>=4?lab(pk,"TURN",m):"")+(w.end>=4?lab(P[35],"FADE",m):"")+
    `<circle cx="${end[0].toFixed(1)}" cy="${end[1].toFixed(1)}" r="9" fill="#3FA7DD" stroke="#fff" stroke-width="2.5"/><circle cx="${end[0].toFixed(1)}" cy="${end[1].toFixed(1)}" r="3.4" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/>`+
    (matchMedia("(prefers-reduced-motion: reduce)").matches?"":`<circle r="6" fill="#fff" stroke="#1F78B4" stroke-width="2.5"><animateMotion dur="2.4s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/></circle>`)+
    `<text x="${cx}" y="${H-10}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">▲ tee</text><text x="12" y="${H-10}" font-size="10.5" fill="currentColor" opacity=".65">◀ left</text><text x="${W-12}" y="${H-10}" text-anchor="end" font-size="10.5" fill="currentColor" opacity=".65">right ▶</text>`;
  return `<svg id="flsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sketch of the flight seen from above: ${esc(w.say)}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">${g}</svg>`}
function flightDraw(){
  const w=flightWords(fl);
  $("flnums").innerHTML=["speed","glide","turn","fade"].map(k=>`<span><b class="num">${flNum(fl[k],k==="turn")}</b>${k}</span>`).join("");
  $("flname").textContent=fl.name?fl.name:"";$("flname").hidden=!fl.name;
  $("flsk").innerHTML=flightSketch(fl);
  $("flstab").textContent=w.stab[0];$("flstab").dataset.s=w.stab[0].toLowerCase();$("flsay").textContent=w.say;
  $("flpinned").innerHTML=flPin?`<span><i aria-hidden="true"></i>Pinned: <b class="num">${["speed","glide","turn","fade"].map(k=>flNum(flPin[k],k==="turn")).join(" | ")}</b>${flPin.name?" "+esc(flPin.name):""}</span><button type="button" data-flunpin aria-label="Remove the pinned disc">✕</button>`:"";
  $("flpin").hidden=!!flPin&&["speed","glide","turn","fade"].every(k=>flPin[k]===fl[k]);
  $("flightd").querySelectorAll("[data-flthr]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.flthr===fl.thr));
  $("flmore").innerHTML=`<li>${w.thr}</li><li>${w.sp}</li><li>${w.gl}</li><li><b>${w.stab[0]}:</b> ${w.stab[1]}</li>`;
  for(const k of Object.keys(FL_RANGE)){const i=$("flightd").querySelector(`input[data-fl="${k}"]`);if(i){i.value=fl[k];i.setAttribute("aria-valuetext",flNum(fl[k],k==="turn"));$("flv"+k).textContent=flNum(fl[k],k==="turn")}}
  $("flightd").querySelectorAll("[data-flp]").forEach(b=>{const p=FL_PRESETS[+b.dataset.flp];b.setAttribute("aria-pressed",!fl.name&&p[1]===fl.speed&&p[2]===fl.glide&&p[3]===fl.turn&&p[4]===fl.fade)});
  $("flightd").querySelectorAll("[data-flmine]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.flmine===fl.name));
}
function renderFlight(){
  const mine=discs().filter(d=>["speed","glide","turn","fade"].every(k=>d[k]!=null&&d[k]!==""&&Number.isFinite(+d[k]))).slice(0,10);
  const sl=(k,label,line)=>`<label class="flsl"><span><b>${label}</b> <em class="num" id="flv${k}"></em><small>${line}</small></span><input type="range" data-fl="${k}" min="${FL_RANGE[k][0]}" max="${FL_RANGE[k][1]}" step="0.5" aria-label="${label}"></label>`;
  const see=(pairs)=>`<div class="flsee">${pairs.map(([txt,set])=>`<button type="button" data-flset="${set}">${txt}</button>`).join("")}</div>`;
  const card=(k,ic,t,range,head,body,extra)=>`<section class="flcard" data-flc="${k}"><h3><span class="flbadge num" aria-hidden="true">${ic}</span>${t} <small>${range}</small></h3><p class="flhead">${head}</p>${body}${extra||""}</section>`;
  $("flightbody").innerHTML=`
  <p class="note">Every disc has four numbers on it, always in the same order: <b>speed, glide, turn, fade</b>. They are the maker's short description of how the disc flies. Change them below and watch the sketch.</p>
  <div class="fllabbox"><div class="flstage"><div class="flnums" id="flnums" aria-label="The four numbers"></div><div class="flname" id="flname" hidden></div><div id="flsk"></div>
    <div class="flpinned" id="flpinned"></div>
    <p class="flread"><b id="flstab"></b> <span id="flsay"></span></p></div>
  <p class="small-note">A sketch seen from above, not a measurement. The throw stays exactly the same, so the only thing that changes the line is the disc.</p>
  <div class="row flrow"><span class="fllab">Your throw</span><span class="seg" role="group" aria-label="Your throw">${Object.entries(FL_THROW).map(([k,[l]])=>`<button type="button" data-flthr="${k}" aria-pressed="false">${l}</button>`).join("")}</span><span class="sp"></span><button type="button" id="flpin">📌 Pin to compare</button></div>
  <div class="flsliders">${sl("speed","Speed","how fast it must be thrown")}${sl("glide","Glide","how long it stays up")}${sl("turn","Turn","the drift early in the flight")}${sl("fade","Fade","the hook at the end")}</div>
  <label class="flhandl">Thrown as a <select id="flhand" aria-label="How the disc is thrown">${Object.entries(FL_HANDS).map(([k,[l]])=>`<option value="${k}"${fl.hand===k?" selected":""}>${l}</option>`).join("")}</select></label>
  <ul class="flmore" id="flmore"></ul>
  <h3>Try a typical disc</h3><div class="flchips">${FL_PRESETS.map((p,i)=>`<button type="button" data-flp="${i}" aria-pressed="false">${p[0]}<small class="num">${p.slice(1).map((v,i)=>flNum(v,i===2)).join(" | ")}</small></button>`).join("")}</div>
  ${mine.length?`<h3>Or one of yours</h3><div class="flchips">${mine.map(d=>`<button type="button" data-flmine="${esc(d.name)}" aria-pressed="false">${esc(d.name)}<small class="num">${[d.speed,d.glide,d.turn,d.fade].map((v,i)=>flNum(+v,i===2)).join(" | ")}</small></button>`).join("")}</div>`:""}
  </div><h2 class="flh2">What each number means</h2>
  ${card("speed","1","Speed","1 to 14","How fast the disc has to be thrown.",`<p>Speed is <b>not</b> how far the disc goes. It is how fast you must throw it before the other three numbers come true. Fast discs have a wide, sharp rim that cuts through the air. Thrown too slowly, a fast disc drops and hooks early, and often lands shorter than a slower disc would.</p>
    <ul class="fllist"><li><b>1 to 3</b> putters</li><li><b>4 to 5</b> midranges</li><li><b>6 to 8</b> fairway drivers</li><li><b>9 to 14</b> distance drivers</li></ul><p class="fltip">💡 New to the game? A disc of speed 9 or less will usually fly farther and straighter for you than a 12. Pin a 9, then slide speed to 12 with "Your throw" on Average, and watch the 12 land shorter.</p>`,see([["See a 3","speed:3"],["See a 9","speed:9"],["See a 12","speed:12"]]))}
  ${card("glide","2","Glide","1 to 7","How long the disc stays in the air.",`<p>More glide means more carry from the same throw, which helps distance and helps newer players. Less glide means the disc comes down sooner and gets pushed around less by the wind, which helps on approach shots and on windy days.</p><p class="fltip">💡 A high-glide putter can sail past the basket. Many players putt with glide 2 or 3.</p>`,see([["See a 2","glide:2"],["See a 6","glide:6"]]))}
  ${card("turn","3","Turn","+1 to −5","The drift early in the flight, while the disc is fast.",`<p>For a right-handed backhand, turn is how much the disc drifts to the <b>right</b> in the first part of its flight. The more negative the number, the more it drifts: −4 turns a lot, 0 does not turn, +1 fights it.</p><p>Turn only shows up when the disc is thrown fast enough, and a headwind makes every disc turn more. A disc with a lot of turn is called <b>understable</b>: easier for slower arms, and good for long, gentle curves and rollers.</p>`,see([["See 0","turn:0"],["See −4","turn:-4"]]))}
  ${card("fade","4","Fade","0 to 5","The hook at the end, as the disc slows down.",`<p>For a right-handed backhand, fade is how hard the disc hooks to the <b>left</b> at the end. 0 finishes almost straight; 5 hooks hard.</p><p>Fade is the most dependable of the four numbers, because every throw slows down. A disc with a lot of fade is called <b>overstable</b>: it holds up in wind and gets around corners, but it gives up distance.</p>`,see([["See 0","fade:0"],["See a 4","fade:4"]]))}
  <section class="flcard"><h3>Left-handed, or throwing forehand?</h3><p>Everything is mirrored. For a left-handed backhand or a right-handed forehand, turn drifts <b>left</b> and fade hooks <b>right</b>. Pick how you throw under the sliders and the sketch flips.</p></section>
  <section class="flcard"><h3>What else changes the flight</h3><ul class="fllist wide">
    <li><b>Your arm speed.</b> Slower than the disc wants: less turn, more fade. Faster: more turn. Switch "Your throw" above between Easy and Hard to see it.</li>
    <li><b>The angle you let go at.</b> Outside edge tilted down (hyzer) adds fade. Tilted up (anhyzer) adds turn.</li>
    <li><b>Wind.</b> A headwind makes a disc act less stable (more turn). A tailwind makes it act more stable and drop sooner.</li>
    <li><b>Wear.</b> A disc that has hit a lot of trees turns more than it did when new.</li>
    <li><b>Weight.</b> Lighter discs are easier to get up to speed. Heavier discs handle wind better.</li></ul></section>
  <section class="flcard"><h3>The numbers are a promise. Your throws are the truth.</h3><p>There is no shared standard: each company rates its own discs, so a 9 from one brand can fly like an 8 from another. That is why Chain Gang also measures where your own throws land. Open a disc in your bag to see the maker's promise next to your real landings.</p>
    <div class="row"><button type="button" id="flbag">🎒 Open my discs</button><button type="button" data-openbagmap>🗺 Bag map and what to buy next</button></div></section>`;
  flightDraw();
}
function openFlight(d){
  if(d&&["speed","glide","turn","fade"].every(k=>d[k]!=null&&d[k]!==""&&Number.isFinite(+d[k])))fl={...fl,speed:+d.speed,glide:+d.glide,turn:+d.turn,fade:+d.fade,name:d.name||""};
  renderFlight();if(!$("flightd").open)$("flightd").showModal();$("flightd").scrollTop=0}
$("flightd").addEventListener("input",e=>{const k=e.target.dataset.fl;if(!k)return;fl[k]=+e.target.value;fl.name="";flightDraw()});
$("flightd").addEventListener("change",e=>{if(e.target.id==="flhand"){fl.hand=e.target.value;ls.set("cg-flhand",fl.hand);flightDraw()}});
$("flightd").addEventListener("click",e=>{
  const p=e.target.closest("[data-flp]"),mn=e.target.closest("[data-flmine]"),st=e.target.closest("[data-flset]");
  if(p){const P=FL_PRESETS[+p.dataset.flp];fl={...fl,speed:P[1],glide:P[2],turn:P[3],fade:P[4],name:""};flightDraw();$("flightd").querySelector(".flstage").scrollIntoView({block:"start",behavior:"smooth"})}
  else if(mn){const d=discBy(mn.dataset.flmine);if(d){fl={...fl,speed:+d.speed,glide:+d.glide,turn:+d.turn,fade:+d.fade,name:d.name};flightDraw();$("flightd").querySelector(".flstage").scrollIntoView({block:"start",behavior:"smooth"})}}
  else if(st){const [k,v]=st.dataset.flset.split(":");fl[k]=+v;fl.name="";flightDraw();$("flightd").querySelector(".flstage").scrollIntoView({block:"start",behavior:"smooth"})}
  else if(e.target.closest("[data-flthr]")){fl.thr=e.target.closest("[data-flthr]").dataset.flthr;ls.set("cg-flthrow",fl.thr);flightDraw()}
  else if(e.target.closest("#flpin")){flPin={speed:fl.speed,glide:fl.glide,turn:fl.turn,fade:fl.fade,name:fl.name};flightDraw()}
  else if(e.target.closest("[data-flunpin]")){flPin=null;flightDraw()}
  else if(e.target.closest("#flbag")){e.preventDefault();$("flightd").close();openDiscs("bag")}});
document.addEventListener("click",e=>{if(e.target.closest("[data-openflight]")){e.preventDefault();openFlight()}});
$("cdflight").onclick=()=>openFlight();
$("dwhy").onclick=()=>openFlight();
$("dcwhy").onclick=()=>openFlight(discs().find(x=>x.id===cardDisc));
// ---- Bag map: every disc in the bag placed by speed (rows) and stability (columns), the empty spots that matter marked as gaps,
// and "What should I buy next?" built from those gaps, from how far this player really throws, and from the shelf. ----
const BM_ROWS=[["dist","Distance","speed 9+"],["fair","Fairway","speed 6–8"],["mid","Midrange","speed 4–5"],["putt","Putter","speed 1–3"]];
const BM_COLS=[["under","Understable","turns easily"],["stable","Stable","flies straight"],["over","Overstable","always fades"]];
// Well-known discs with the numbers their makers print (speed, glide, turn, fade). Examples only: nothing is sold or linked.
const BUY_CAT=[["Aviar","Innova",2,3,0,1],["Judge","Dynamic Discs",2,4,0,1],["P2","Discmania",2,3,0,1],["Luna","Discraft",3,3,0,3],["Envy","Axiom",3,3,-1,2],
  ["Buzzz","Discraft",5,4,-1,1],["Mako3","Innova",5,5,0,0],["Roc3","Innova",5,4,0,3],["Zone","Discraft",4,3,0,3],["Pig","Innova",4,1,0,3],["Stingray","Innova",4,5,-3,1],
  ["Leopard3","Innova",7,5,-2,1],["Diamond","Latitude 64",8,6,-3,1],["River","Latitude 64",7,7,-1,1],["FD","Discmania",7,6,0,1],["Teebird","Innova",7,5,0,2],["Eagle","Innova",7,4,-1,3],
  ["Sidewinder","Innova",9,5,-3,1],["Heat","Discraft",9,6,-3,1],["Roadrunner","Innova",9,5,-4,1],["Valkyrie","Innova",9,4,-2,2],["Escape","Dynamic Discs",9,5,-1,2],["Undertaker","Discraft",9,5,-1,2],
  ["Thunderbird","Innova",9,5,0,2],["Firebird","Innova",9,3,0,4],["Beast","Innova",10,5,-2,2],["Tern","Innova",12,6,-3,2],["Shryke","Innova",13,6,-2,2],["Wraith","Innova",11,5,-1,3],["Destroyer","Innova",12,5,-1,3]];
const bmNum=d=>["speed","glide","turn","fade"].every(k=>d[k]!=null&&d[k]!==""&&Number.isFinite(+d[k]));
const bmRow=d=>{const s=d.speed!=null&&d.speed!==""&&Number.isFinite(+d.speed)?+d.speed:null;return s!=null?(s<=3?"putt":s<=5?"mid":s<=8?"fair":"dist"):({putter:"putt",midrange:"mid",fairway:"fair",driver:"dist"})[d.type||""]||null};
const bmCol=d=>{if(!["turn","fade"].every(k=>d[k]!=null&&d[k]!==""&&Number.isFinite(+d[k])))return null;const s=+d.turn+ +d.fade;return s<0?"under":s<2?"stable":"over"};
// What each spot is for, the numbers to look for (by throw: easy, average, hard), and how much it matters (0 = never called a gap)
const BM_SPOT={
  "putt":{t:"A putter",why:"There is no putter in the bag. It is the one disc every bag needs: it flies straight at low speed and sits down near the basket.",num:[2,3,0,1],pri:[100,100,100]},
  "mid|stable":{t:"A straight midrange",why:"Nothing in the bag is a point-and-shoot midrange. It is the most used disc for shots of about 150 to 250 feet, and the best one to learn with.",num:[5,4,-1,1],pri:[90,90,90]},
  "fair|under":{t:"An understable fairway driver",why:"Nothing in the bag turns easily. This is the easy-distance disc: it stays in the air on a smooth throw, holds a turning line, and is the best first driver.",num:[7,5,-2,1],pri:[85,70,50]},
  "fair|stable":{t:"A straight fairway driver",why:"Nothing in the bag is a straight fairway driver. It is the disc for tight, wooded fairways where a midrange comes up short.",num:[7,6,0,1],pri:[75,75,75]},
  "mid|over":{t:"An overstable approach disc",why:"Nothing slow in the bag always fades. That is the safe choice in wind, for forehand approaches and for getting around a corner near the basket.",num:[4,3,0,3],pri:[60,60,60]},
  "fair|over":{t:"An overstable fairway driver",why:"No fairway driver in the bag fights the wind. This one holds its line into a headwind and finishes with a hook you can count on.",num:[7,5,0,2],pri:[40,62,65]},
  "dist|stable":{t:"A straight distance driver",why:"No distance driver in the bag flies straight for its speed. It is the workhorse for open holes.",num:[[9,5,-1,2],[9,5,-1,2],[13,6,-2,2]],pri:[0,55,72]},
  "dist|under":{t:"An understable distance driver",why:"No distance driver in the bag turns. This is the one for big turning shots, tailwinds and rollers.",num:[[9,5,-3,1],[9,5,-3,1],[12,6,-3,2]],pri:[0,45,55]},
  "dist|over":{t:"An overstable distance driver",why:"No distance driver in the bag handles a headwind. This one stays on its line when the wind would flip the others.",num:[[9,5,0,2],[9,5,0,2],[12,5,-1,3]],pri:[0,40,68]}};
const bmFmt=n=>n.map((v,i)=>flNum(v,i===2)).join(" | ");
function bagMapData(me){
  const L=discs(),inBag=L.filter(d=>d.bag),shelf=L.filter(d=>!d.bag),cells={},loose=[];
  for(const d of inBag){const r=bmRow(d),c=bmCol(d);if(r&&c)(cells[r+"|"+c]=cells[r+"|"+c]||[]).push(d);else loose.push(d)}
  const ST=discStats(throwsPlus().filter(t=>t.p===me)).filter(r=>r.flights>=3&&r.avg>0&&r.disc),drives=ST.filter(r=>bmRow(r.disc)!=="putt"),best=(drives.length?drives:ST).reduce((m,r)=>!m||r.avg>m.avg?r:m,null);
  const reach=best?(best.avg<230?"easy":best.avg<330?"avg":"hard"):null,ri=({easy:0,avg:1,hard:2})[reach||"avg"],has=k=>k==="putt"?BM_COLS.some(c=>cells["putt|"+c[0]])||loose.some(d=>bmRow(d)==="putt"):!!cells[k];
  const owned=new Set(L.map(d=>d.name.toLowerCase())),maxSp=[9,10,14][ri];
  const pick=(row,col,num)=>{const out=[],seen=new Set();
    for(const c of BUY_CAT.filter(c=>!owned.has(c[0].toLowerCase())&&c[2]<=maxSp&&bmRow({speed:c[2]})===row&&(row==="putt"||bmCol({turn:c[4],fade:c[5]})===col))
      .sort((a,b)=>(Math.abs(a[2]-num[0])+Math.abs(a[4]-num[2])+Math.abs(a[5]-num[3]))-(Math.abs(b[2]-num[0])+Math.abs(b[4]-num[2])+Math.abs(b[5]-num[3])))){
      if(seen.has(c[1])&&out.length<2)continue;seen.add(c[1]);out.push(c);if(out.length===3)break}
    return out};
  const ideas=[];
  if(inBag.length)for(const [k,S] of Object.entries(BM_SPOT)){const pri=S.pri[ri];if(!pri||has(k))continue;const [row,col]=k.split("|"),num=Array.isArray(S.num[0])?S.num[ri]:S.num;
    const mine=shelf.find(d=>bmRow(d)===row&&(row==="putt"||bmCol(d)===col));
    ideas.push({key:k,cell:k,pri,ic:"🧩",t:S.t,why:S.why,num,ex:pick(row,col||"stable",num),shelf:mine||null})}
  // a driver built for a faster throw than this player's measured drives
  if(reach&&reach!=="hard"){const cap=FL_THROW[reach][1],drv=inBag.filter(d=>bmNum(d)&&["fair","dist"].includes(bmRow(d))),fast=drv.slice().sort((a,b)=>b.speed-a.speed)[0];
    // only when every driver in the bag is too fast: with a slower one already there, there is nothing to buy
    if(fast&&drv.every(d=>+d.speed>=cap+3)){const r=ST.find(x=>x.name===fast.name),slow=ST.filter(x=>x.disc.bag&&bmNum(x.disc)&&bmRow(x.disc)==="mid").sort((a,b)=>b.avg-a.avg)[0],num=reach==="easy"?[7,5,-2,1]:[9,5,-2,2];
      const row=bmRow({speed:num[0]}),col=bmCol({turn:num[2],fade:num[3]}),cell=row+"|"+col,i=ideas.findIndex(x=>x.cell===cell),old=i>=0?ideas.splice(i,1)[0]:null;
      const proof=r&&slow&&r.avg<=slow.avg+15?` It averages ${Math.round(r.avg)}′ for you, about the same as your ${slow.name} (${Math.round(slow.avg)}′), a midrange.`:"";
      ideas.push({key:"fast",cell:old?cell:null,pri:88,ic:"🐢",t:`A slower driver than your ${fast.name}`,why:`Your ${fast.name} is a speed ${flNum(+fast.speed)} disc, built for a faster throw than your ${Math.round(best.avg)}′ drives.${proof} A speed ${num[0]} driver will likely fly as far for you, and straighter.`,num,ex:pick(row,col,num),shelf:old?old.shelf:shelf.find(d=>bmRow(d)===row&&bmCol(d)===col)||null})}}
  // the biggest hole in real distances (the same rule as the Caddy tip)
  {const S=ST.filter(r=>r.disc.bag).sort((a,b)=>a.avg-b.avg);let gap=null;for(let i=1;i<S.length;i++){const d=S[i].avg-S[i-1].avg;if(d>=60&&(!gap||d>gap[2]))gap=[S[i-1],S[i],d]}
    if(gap&&bmNum(gap[0].disc)&&bmNum(gap[1].disc)&&+gap[1].disc.speed-+gap[0].disc.speed>=2){const sp=Math.min(maxSp,Math.floor((+gap[0].disc.speed+ +gap[1].disc.speed)/2)),num=[sp,5,-1,sp<=5?1:2],row=bmRow({speed:sp});
      if(!ideas.some(x=>bmRow({speed:x.num[0]})===row))ideas.push({key:"gap",cell:null,pri:58,ic:"📏",t:`Something between your ${gap[0].name} and your ${gap[1].name}`,why:`Nothing in your bag lands between ${Math.round(gap[0].avg)}′ (${gap[0].name}) and ${Math.round(gap[1].avg)}′ (${gap[1].name}). A speed ${sp} disc should fill that ${Math.round(gap[2])}′ window.`,num,ex:pick(row,bmCol({turn:num[2],fade:num[3]}),num),shelf:null})}}
  ideas.sort((a,b)=>b.pri-a.pri);
  const gaps=new Set(ideas.filter(x=>x.cell).map(x=>x.cell));
  return{inBag,shelf,cells,loose,best,reach,ideas,gaps}}
let bmAll=false;
function renderBagMap(){
  const me=caddyMe(),D=bagMapData(me),chip=d=>`<button type="button" class="bmdisc" data-bmd="${d.id}" title="${esc(d.name)}${bmNum(d)?": "+bmFmt([+d.speed,+d.glide,+d.turn,+d.fade]):""}"><i style="background:${discColor(d)}"></i><span>${esc(d.name)}</span></button>`;
  const cell=(r,c)=>{const L=D.cells[r+"|"+c]||[],k=r==="putt"?"putt":r+"|"+c,gap=!L.length&&D.gaps.has(k)&&(r!=="putt"||c==="stable");
    return `<div class="bmcell${gap?" gap":""}${L.length?"":" none"}" data-bmc="${r}|${c}" role="cell">${L.sort((a,b)=>(+a.speed||0)-(+b.speed||0)).map(chip).join("")||(gap?`<button type="button" class="bmgap" data-bmgo="${k}">＋ gap</button>`:`<span aria-label="empty">·</span>`)}</div>`};
  const throwTxt={easy:"an easy throw",avg:"an average throw",hard:"a hard throw"},shown=bmAll?D.ideas:D.ideas.slice(0,3);
  const idea=x=>`<section class="bmidea" id="bmi-${x.key.replace("|","-")}" data-bmi="${x.key}"><h4><span aria-hidden="true">${x.ic}</span> ${esc(x.t)}</h4><p>${esc(x.why)}</p>
    ${x.shelf?`<p class="bmshelf">🎒 You already own one: <b>${esc(x.shelf.name)}</b> is on your shelf. <button type="button" data-bmbag="${x.shelf.id}">Put it in the bag</button></p>`:""}
    <p class="bmlook">Look for numbers near <b class="num">${bmFmt(x.num)}</b> <button type="button" class="linkb" data-bmsee="${x.num.join(",")}">See how it flies</button></p>
    ${x.ex.length?`<p class="bmex">For example: ${x.ex.map(c=>`<span><b>${esc(c[0])}</b> <small>${esc(c[1])} · <span class="num">${bmFmt(c.slice(2))}</span></small></span>`).join("")}</p>`:""}</section>`;
  $("bagmapbody").innerHTML=`
  <p class="note">${D.inBag.length?`${esc(me)}'s bag, sorted by the four numbers: faster discs higher up, and from discs that turn easily on the left to discs that always fade on the right. The empty spots that matter are marked.`:"Add your discs and tick the ones you carry. The map fills itself in from their four numbers."}</p>
  <div class="bmgrid" id="bmgrid" role="table" aria-label="Bag map: rows by speed, columns by stability">
    <div class="bmhead" role="row"><span></span>${BM_COLS.map(([k,l,s])=>`<span role="columnheader"><b>${l}</b><small>${s}</small></span>`).join("")}</div>
    ${BM_ROWS.map(([r,l,s])=>`<div class="bmrow" role="row"><span class="bmrh" role="rowheader"><b>${l}</b><small>${s}</small></span>${BM_COLS.map(([c])=>cell(r,c)).join("")}</div>`).join("")}
  </div>
  <p class="small-note">Tap a disc for its stats. Stability here is turn plus fade: below 0 is understable, 2 or more is overstable. <button type="button" class="linkb" data-openflight>What do the four numbers mean?</button></p>
  ${D.loose.length?`<p class="bmloose" id="bmloose">Not on the map yet: ${D.loose.map(d=>`<b>${esc(d.name)}</b>`).join(", ")}. Add ${D.loose.length===1?"its":"their"} four numbers and ${D.loose.length===1?"it":"they"} will find ${D.loose.length===1?"its":"their"} spot. <button type="button" id="bmedit">Add numbers</button></p>`:""}
  <h3 id="bmbuyh">🛒 What should I buy next?</h3>
  <p class="note" id="bmreach">${D.best?`Your longest average is ${Math.round(D.best.avg)}′ (${esc(D.best.name)}), so these suit ${throwTxt[D.reach]}.`:`No measured drives yet, so these suit an average throw. Mark a few drives with a disc picked and the suggestions get personal.`}</p>
  <div id="bmbuy">${!D.inBag.length?`<p class="note">Add the discs you carry first.</p>`:D.ideas.length?shown.map(idea).join("")+(D.ideas.length>3&&!bmAll?`<div class="row"><button type="button" id="bmmore">Show ${D.ideas.length-3} more</button></div>`:""):`<section class="bmidea" id="bmfull"><h4><span aria-hidden="true">✅</span> Nothing. Your bag covers the main shots.</h4><p>Every spot that matters for your throw has a disc in it. The best value now is practice: a field session with the discs you own will gain more than a new one.</p></section>`}</div>
  <p class="small-note">You may not need a new disc at all: one you throw well beats three you do not. Chain Gang earns nothing from these suggestions. The examples are well-known discs with the numbers their makers print, and makers sometimes change them, so check the disc itself.</p>`;
}
function openBagMap(){bmAll=false;renderBagMap();if(!$("bagmapd").open)$("bagmapd").showModal();$("bagmapd").scrollTop=0}
$("bagmapd").addEventListener("click",e=>{
  const d=e.target.closest("[data-bmd]"),go=e.target.closest("[data-bmgo]"),see=e.target.closest("[data-bmsee]"),bg=e.target.closest("[data-bmbag]");
  if(d){e.preventDefault();openCard(d.dataset.bmd)}
  else if(go){e.preventDefault();bmAll=true;renderBagMap();const x=bagMapData(caddyMe()).ideas.find(i=>i.cell===go.dataset.bmgo),el=x&&$("bmi-"+x.key.replace("|","-"));if(el){el.scrollIntoView({block:"center",behavior:"smooth"});el.classList.add("hit");setTimeout(()=>el.classList.remove("hit"),1600)}}
  else if(see){e.preventDefault();const [speed,glide,turn,fade]=see.dataset.bmsee.split(",").map(Number),D=bagMapData(caddyMe());if(D.reach){fl.thr=D.reach;ls.set("cg-flthrow",fl.thr)}openFlight({speed,glide,turn,fade,name:""})}
  else if(bg){e.preventDefault();const L=discs(),x=L.find(q=>q.id===bg.dataset.bmbag);if(x){x.bag=true;saveDiscs(L);renderBagMap()}}
  else if(e.target.closest("#bmmore")){e.preventDefault();bmAll=true;renderBagMap()}
  else if(e.target.closest("#bmedit")){e.preventDefault();$("bagmapd").close();openDiscs("edit")}});
$("bagmapd").addEventListener("close",()=>{if($("discd").open)discTab("bag");renderCaddy()});
$("dcard").addEventListener("close",()=>{if($("bagmapd").open)renderBagMap()});
$("cdbagmap").onclick=openBagMap;$("dbagmap").onclick=openBagMap;
document.addEventListener("click",e=>{if(e.target.closest("[data-openbagmap]")){e.preventDefault();if($("flightd").open)$("flightd").close();openBagMap()}});
}
