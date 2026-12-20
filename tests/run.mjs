// Runs every test against the app in the folder above this one.
//   cd tests && npm ci && node run.mjs            (all tests)
//   node run.mjs caddy welcome                    (only those)
// Each test drives a real Chrome like a player would: taps, types, reloads, goes offline.
import {spawn} from 'child_process';import fs from 'fs';import path from 'path';
import {serve} from './server.mjs';
const here=import.meta.dirname,PORT=+(process.env.PORT||8111),URL=`http://localhost:${PORT}/index.html`;
const ALL={files:['files.mjs'],round:['round.mjs',URL,'pony','shots/round'],caddy:['caddy.mjs',URL],welcome:['welcome.mjs',URL],ghost:['ghost.mjs',URL],swap:['swap.mjs',URL],share:['share.mjs',URL],cheers:['cheers.mjs',URL],install:['install.mjs',URL],holes:['holes.mjs',URL],recap:['recap.mjs',URL],field:['field.mjs',URL],par:['par.mjs',URL],guide:['guide.mjs',URL],photos:['photos.mjs',URL],library:['library.mjs',URL],wrapup:['wrapup.mjs',URL],marks:['marks.mjs',URL],custom:['custom.mjs',URL],counts:['counts.mjs',URL],flight:['flight.mjs',URL],bagmap:['bagmap.mjs',URL],v38:['v38.mjs',URL],stadium:['stadium.mjs',URL],offline:['offline.mjs']};
const want=process.argv.slice(2).length?process.argv.slice(2):Object.keys(ALL);
fs.mkdirSync(path.join(here,'shots'),{recursive:true});
const srv=await serve(path.join(here,'..'),PORT);let bad=[];
for(const name of want){
  if(!ALL[name]){console.log('No test called',name,'· choose from',Object.keys(ALL).join(', '));bad.push(name);continue}
  // spawn, not spawnSync: this same program is the web server, so it must stay free to answer while the test runs
  const t0=Date.now(),r=await new Promise(done=>{let out='';const c=spawn(process.execPath,ALL[name],{cwd:here});
    c.stdout.on('data',d=>out+=d);c.stderr.on('data',d=>out+=d);const kill=setTimeout(()=>c.kill(),240000);c.on('close',status=>{clearTimeout(kill);done({status,out})})});
  const out=r.out,passed=r.status===0,checks=(out.match(/^\s*✓/gm)||[]).length;
  console.log(`${passed?'✓ PASS':'✗ FAIL'}  ${name}  (${checks} checks, ${Math.round((Date.now()-t0)/1000)} s)`);
  if(!passed){bad.push(name);console.log(out.split('\n').filter(l=>!/^\s*✓/.test(l)).join('\n'))}
}
srv.close();
console.log(bad.length?`\n${bad.length} test file(s) failed: ${bad.join(', ')}`:'\nAll tests passed.');process.exit(bad.length?1:0);
