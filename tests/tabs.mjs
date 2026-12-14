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
