// Quick checks on the files themselves, no browser needed.
import fs from 'fs';import path from 'path';
const root=path.join(import.meta.dirname,'..');let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  ✗ FAIL',m)}else console.log('  ✓',m)};
const html=fs.readFileSync(root+'/index.html','utf8'),sw=fs.readFileSync(root+'/sw.js','utf8');
const ver=(sw.match(/const VERSION = "v(\d+)"/)||[])[1],cv=(html.match(/app\.css\?v=(\d+)/)||[])[1],jv=(html.match(/app\.js\?v=(\d+)/)||[])[1];
ok(ver&&ver===cv&&ver===jv,`sw.js VERSION (v${ver}) matches app.css?v=${cv} and app.js?v=${jv} in index.html`);
ok(!/<style/.test(html)&&(html.match(/<script/g)||[]).length===1,'index.html has no inline style and exactly one script tag');
const list=JSON.parse('['+sw.match(/const FILES = \[(.*?)\];/s)[1].replace(/"app\.(css|js)\?v=" \+ V/g,'"app.$1"')+']');
const missing=list.filter(f=>f!=='./'&&!fs.existsSync(path.join(root,f)));
ok(!missing.length,'every file the service worker saves for offline exists'+(missing.length?': missing '+missing.join(', '):''));
const js=fs.readFileSync(root+'/app.js','utf8');
ok(/const GOOGLE_CLIENT_ID="[^"]*";/.test(js)&&/const LIBRARY_API="[^"]*";/.test(js),'the feature switches are present in app.js');
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]),dup=[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))];
ok(!dup.length,'no element id is used twice in index.html'+(dup.length?': '+dup.join(', '):''));
console.log(fails?`\n${fails} CHECK(S) FAILED`:'\nALL CHECKS PASSED');process.exit(fails?1:0);
