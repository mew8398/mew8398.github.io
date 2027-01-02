import { readFileSync as read, writeFileSync as write, existsSync, cpSync, mkdirSync, rmSync,readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {migrate} from './migrate.mjs';
import {json,refresh,vn} from './update.mjs';
migrate();
const options=json('settings.json'), shared=json('calendar.json');
assert(Object.values(options).every(v=>typeof v==='boolean'));
const catalog=json('data/catalog.json');
for(const k of ['artists','events','librarySongs','artistImages','charts','wins'])catalog[k]=json('data/'+k+'.json');
const clean=x=>x.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]/g,'');
function unique(rows,key){
 const ids=new Set(),seen=new Set();
 return rows.filter(row=>{
  assert(/^[a-zA-Z0-9_-]+$/.test(row.id),row.id);
  if(ids.has(row.id)||seen.has(key(row)))return false;
  ids.add(row.id);seen.add(key(row));return true;
 });
}
const checked=d=>d.split('-').reverse().join('/');
if(options.sharedCalendar)for(const x of shared.events){
 const src=x.url||shared.url;
 catalog.events.push({id:'sc-'+x.id,title:x.title,artists:x.artists||'Chưa công bố nghệ sĩ',place:x.place,city:x.city||'TP.HCM',address:x.address,
 start:x.day+'T'+x.time,end:x.until?(x.endDay||x.day)+'T'+x.until:null,url:src,publisher:x.publisher||'Lịch chia sẻ',note:(x.note||'')+' Lịch tham khảo ngày '+checked(shared.snapshot)+'. Đối chiếu thông báo của ban tổ chức trước khi đi.',price:x.price??null,genders:'',type:x.type||'live',shared:true,asof:checked(shared.snapshot)});
}
catalog.options=options;
catalog.shared={date:shared.snapshot,url:shared.url,pending:options.pending&&options.sharedCalendar?shared.pending.filter(([d])=>d>=vn()):[]};
catalog.events=unique(catalog.events,e=>e.start.slice(0,10)+clean(e.title)+clean(e.place)+e.start.slice(11)).sort((a,b)=>a.start.localeCompare(b.start));
catalog.artists=unique(catalog.artists,a=>clean(a.name));
catalog.librarySongs=unique(catalog.librarySongs,t=>clean(t.title)+'-'+clean(t.act));
for(const e of catalog.events){
 for(const d of [e.start,e.end].filter(Boolean)){
  assert(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d)&&new Date(d+'Z').toISOString().startsWith(d),d);
 }
 assert(!e.end||e.end>e.start,e.id);assert(e.url.startsWith('https://'));
 assert(!/[<>]/.test(e.title+e.place+e.artists));
}
for(const a of catalog.artists)assert(catalog.artistImages[a.id],a.id);
for(const t of catalog.librarySongs){assert(catalog.artistImages[t.cover],t.cover);assert(!t.views||t.asof);for(const id of t.people)assert(catalog.artists.some(a=>a.id===id),id)}
for(const path of Object.values(catalog.artistImages))assert(existsSync(path.replace(/^\//,'')),path);
function validate(x){
 if(x&&typeof x==='object')Object.values(x).forEach(validate);
 if(typeof x==='string'){
  assert(!/^(?:javascript:|data:|vbscript:|http:)|<script|onerror\s*=|[\w.-]+@[\w.-]+\.[a-z]{2,}/i.test(x),'Dữ liệu không an toàn');
  if(x.startsWith('https:')){const u=new URL(x);assert(!u.password&&!u.username&&u.hostname.includes('.'))}
 }
}
validate(catalog);
if(process.argv.includes('--update'))await refresh(options,catalog.artists,shared);
catalog.readership=options.wikipedia&&existsSync('data/readership.json')?json('data/readership.json'):[];
for(const x of catalog.readership)assert(x.source.startsWith('https://wikimedia.org/api/')&&Number.isSafeInteger(x.views)&&x.date&&x.fetched);
const files=['base.css','site.css','base.js','guard.js','site.js','pwa.js','sw.js','index.html','manifest.webmanifest'];
const fingerprint=createHash('sha256').update(JSON.stringify(catalog));
for(const name of files)fingerprint.update(read(name));
const version=fingerprint.digest('hex').slice(0,14);
const dist='dist/';
rmSync(dist,{recursive:true,force:true});mkdirSync(dist);
for(const file of files){
 let src=read(file,'utf8').replaceAll('__V__',version).replaceAll('__YEAR__',vn().slice(0,4));
 if(file==='index.html'){
  src=src.replace('__DATA__',()=>JSON.stringify(catalog).replace(/</g,'\\u003c'));
  for(const s of ['Content-Security-Policy','og:image','id="openMenu"','id="meo-install-btn"','id="catalog"'])assert(src.includes(s),s);
  assert(!src.includes('__DATA__')&&!src.includes('data:image/'));
 }
 if(file.endsWith('.js'))new Script(src,{filename:file});
 assert(!/(?:ghp_|github_pat_|AKIA)[\w]{16,}|[\w.-]+@[\w.-]+\.[a-z]{2,}/.test(src),file);
 write(dist+file,src);
}
new Script(['base.js','site.js'].map(x=>read(dist+x,'utf8')).join('\n;\n'));
for(const p of ['assets','pwa-icon-192.png','pwa-icon-512.png'])cpSync(p,dist+p,{recursive:true});
write(dist+'version.json',JSON.stringify({version}));
write(dist+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://mew8398.github.io/</loc></url></urlset>');
write(dist+'robots.txt','User-agent: *\nAllow: /\nSitemap: https://mew8398.github.io/sitemap.xml\n');
if(existsSync('TINH-TRANG.md'))cpSync('TINH-TRANG.md',dist+'TINH-TRANG.md');
console.log({version,artists:catalog.artists.length,songs:catalog.librarySongs.length,events:catalog.events.length,pending:catalog.shared.pending.length});
if(process.argv.includes('--browser'))await import('./smoke.mjs');
