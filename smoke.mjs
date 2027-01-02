import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFileSync as read,mkdirSync,existsSync} from 'node:fs';
import {extname,resolve} from 'node:path';
import assert from 'node:assert/strict';
const cfg=JSON.parse(read('settings.json'));
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 const file=resolve('dist'+(path==='/'?'/index.html':path));
 if(!file.startsWith(resolve('dist')+'/')||!existsSync(file)){res.writeHead(404);return res.end()}
 const mime={'.css':'text/css','.js':'text/javascript','.html':'text/html','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.json':'application/json'};
 res.setHeader('Content-Type',mime[extname(file)]||'text/plain');res.end(read(file));
});
const live=process.argv.find(x=>x.startsWith('https://'));
if(!live)await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const base=live||'http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',headless:true});
mkdirSync('snapshots',{recursive:true});
try{
for(const width of [360,320,390,1366]){
 const ctx=await browser.newContext({viewport:{width,height:844},isMobile:width<600,hasTouch:width<600,locale:'vi-VN',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',err=>{errors.push(err.message);console.log('Page error',err.message,err.stack?.slice(0,290))});
 let count=0;
 const tap=async s=>{try{await p.locator(s).first().click();count++}catch(err){console.log('Không bấm được',s);throw err}};
 const visible=async s=>p.locator(s).first().waitFor({state:'visible'});
 const layout=async id=>{
  await p.evaluate(()=>document.fonts.ready);
  const state=await p.evaluate(()=>({w:document.documentElement.scrollWidth,n:innerWidth,nav:[...document.querySelectorAll('#nav a')].filter(a=>a.offsetHeight>0).length,small:[...document.querySelectorAll('button')].filter(b=>b.offsetHeight&&b.offsetHeight<44).map(b=>b.outerHTML.slice(0,72)).slice(0,4),spill:[...document.querySelectorAll('body *')].filter(e=>e.clientWidth>0&&e.getBoundingClientRect().right>innerWidth+2&&!e.closest('.rail,.tags,.quickline,.quickfilters,.toolrow,.chartnav,.songTabs')).slice(0,3).map(e=>e.className)}));
  if(state.w>state.n+1||state.small.length)console.log(width,id,state);
  assert(state.w<=state.n+1,'Tràn ngang '+width+' '+id);
  assert.equal(state.small.length,0,'Nút thấp '+id);
  if(width<600)assert(state.nav>=3&&state.nav<=5,'Điều hướng');
 };
 async function open(id){
  await tap('#openMenu');await tap('#allLinks a[href="#'+id+'"]');
  await p.waitForSelector('body[data-page="'+id+'"]',{state:'attached'});await layout(id);
 }
 try{
  for(let i=0;i<8;i++){
   await p.goto(base+(live?'?check='+Date.now():''),{waitUntil:'domcontentloaded',timeout:25000});
   if(await p.locator('#openMenu').count()&&(!live||await p.locator('#catalog').evaluate((el,config)=>JSON.stringify(JSON.parse(el.textContent).options)===JSON.stringify(config),cfg)))break;
   if(!live||i===7)throw Error('Chưa nhận bản mới');await new Promise(r=>setTimeout(r,6000));
  }
  await visible('#content .firstfold');await visible('#meo-saigon');
  await layout('home');await p.screenshot({path:'snapshots/'+width+'.png'});
  assert.equal(await p.locator('#meo-saigon').getAttribute('href'),'https://mew08398.github.io/');
  if(live&&width===360){
   const popup=ctx.waitForEvent('page');await tap('#meo-saigon');const tab=await popup;
   await tab.waitForLoadState('domcontentloaded',{timeout:20000});console.log('Đổi trang',tab.url());assert(tab.url().startsWith('https://mew08398.github.io/'));await tab.close();
  }
  await tap('#theme');await tap('#theme');await tap('#openMenu');await tap('#closeMenu');
  if(cfg.install&&await p.locator('#meo-install-btn').isVisible()){
    await tap('#meo-install-btn');if(await p.locator('#meo-install-help').isVisible())await tap('#meo-close');
  }
  await p.locator('#query').fill('son tung');await visible('#summary');await tap('#summary [data-clear]');
  await open('nghe-si');await tap('[data-tag="Rapper"]');await tap('#panel [data-clear]');
  await tap('[data-like]');await tap('[data-like]');await tap('.artist-main');await tap('#detail [data-close]');
  if(cfg.artistIndex&&await p.locator('[data-guest]').count()){await tap('[data-guest]');await tap('#detail [data-close]')}
  await open('bai-hat');await tap('.tuneLink');await tap('#detail [data-close]');
  await open('lich-dien');await tap('[data-filters]');await tap('[data-filters]');
  await tap('[data-fast="city"]');await tap('[data-nofilter]');
  if(cfg.sharedCalendar&&await p.locator('a.event[href*="sc-"]').count()){await tap('a.event[href*="sc-"]');await tap('#detail [data-close]')}
  if(await p.locator('#pending').count()){await tap('#pending summary');await tap('#pending summary')}
  await tap('[data-view="grid"]');await layout('month');await tap('[data-view="list"]');
  await open('bang-xep-hang');await tap('[data-chart="social"]');await tap('[data-compare]');await tap('[data-compare]');
  await open('hoi-fan');await tap('[data-tag="fc"]');await tap('#panel [data-clear]');
  await open('vinh-danh');await p.locator('#awardsearch').fill('congb');await tap('[data-awclear]');
  if(cfg.community){await open('phong-fan');await tap('[data-ask]')}
  await open('yeu-thich');await open('kham-pha');
  await tap('footer [data-info]');await tap('#detail [data-close]');await tap('footer [data-submit]');await tap('#detail [data-close]');
  if(width===360){
   await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(()=>true),new Promise((_,reject)=>setTimeout(()=>reject(Error('SW timeout')),18000))]));
   await ctx.setOffline(true);await p.goto(base,{waitUntil:'domcontentloaded'});await visible('#content .firstfold');await open('bai-hat');await ctx.setOffline(false);
  }
  assert.deepEqual(errors,[]);console.log(base,width,count,'thao tác OK');
 }catch(err){await p.screenshot({path:'snapshots/error-'+width+'.png'}).catch(()=>{});throw err}
 finally{await ctx.close()}
}
}finally{await browser.close();server.close()}
