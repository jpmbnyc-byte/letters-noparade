import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('public');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
let failures=[];
for(const file of walk(root).filter(p=>p.endsWith('.html'))){
 const html=fs.readFileSync(file,'utf8');
 for(const [,url] of html.matchAll(/\b(?:href|src)=["'](\/(?!\/)[^"'\s]+)["']/g)){
  const clean=url.split(/[?#]/)[0]; if(clean.startsWith('/api/')||clean.startsWith('/admin'))continue;
  const target=path.resolve(root,'.'+clean);
  if(!target.startsWith(root+path.sep)&&target!==root)continue;
  if(!fs.existsSync(target)|| (fs.statSync(target).isDirectory()&&!fs.existsSync(path.join(target,'index.html')))) failures.push(path.relative(root,file)+': '+url);
 }
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('Static HTML links and assets passed');
