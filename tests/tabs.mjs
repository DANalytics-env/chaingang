// Test helper: before touching an element, tap the tab its page lives on (as a player would).
export function tabAware(p){
  const go=async sel=>{if(typeof sel!=='string')return;try{const t=await p.evaluate(sel=>{let e;try{e=document.querySelector(sel)}catch{return null}
      if(e&&e.closest('#setup')&&document.body.classList.contains('inround')&&!document.body.classList.contains('setupopen')){document.querySelector('#setupsum').click();return 'setup'}
      const s=e&&e.closest('main>[data-tab]');if(!s||s.getClientRects().length)return null;
      const b=document.querySelector('#tabs [data-tab="'+s.dataset.tab+'"]');if(!b)return null;b.click();return s.dataset.tab},sel);if(t)await p.waitForTimeout(60)}catch{}};
  for(const m of ['click','tap','selectOption','fill','check','uncheck','setInputFiles','press','type','focus','dblclick','hover']){
    const f=p[m].bind(p);p[m]=async(sel,...a)=>{await go(sel);return f(sel,...a)}}
  const loc=p.locator.bind(p);p.locator=(sel,...a)=>{const l=loc(sel,...a);for(const m of ['click','scrollIntoViewIfNeeded','screenshot','fill','selectOption']){const f=l[m].bind(l);l[m]=async(...x)=>{await go(sel);return f(...x)}}return l};
  p.showTabOf=go;return p;
}

// Some tests play on Carson Ridge: Stadium as it was before it was walked again in Dec 2026, when holes 1 and 2 still had
// spots left to mark (the hole 1 basket, the hole 2 tee and basket). oldStadium(ctx) gives a test phone the app with that
// older course built in (stadium-v38.json), so those tests keep their own holes to map whatever the real course gains.
import fs from 'fs';
export async function oldStadium(ctx){
  const old=fs.readFileSync(new URL('./stadium-v38.json',import.meta.url),'utf8').trim(),mark='const $=id=>document.getElementById(id);';
  await ctx.route(u=>/\/app\.js(\?|$)/.test(u.href),async r=>{const res=await r.fetch(),js=await res.text();
    if(!js.includes(mark)){console.log('  ✗ FAIL oldStadium: the marker line is gone from app.js');process.exit(1)}
    await r.fulfill({response:res,body:js.replace(mark,'BUILTIN.stadium='+old+';'+mark)})});
}
