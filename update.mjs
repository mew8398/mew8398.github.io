import {existsSync,writeFileSync,readFileSync} from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
import {createRequire} from 'node:module';
export const json=p=>JSON.parse(readFileSync(p,'utf8'));
const ua='MeoSieuQuay/1.0 (https://github.com/mew8398/mew8398.github.io)';
const get=(url,method='GET')=>fetch(url,{method,signal:AbortSignal.timeout(8500),headers:{'User-Agent':ua},redirect:'manual'});
const rules=new Map();
async function allowed(address){
  const {origin}=new URL(address),url=origin+'/robots.txt';
  if(!rules.has(origin)){
    const r=await get(url);
    if(!r.ok&&r.status!==404)throw Error('robots.txt HTTP '+r.status);
    const raw=r.ok?await r.text():'';
    if(r.ok&&/<html/i.test(raw))throw Error('robots.txt không hợp lệ');
    rules.set(origin,createRequire(import.meta.url)('robots-parser')(url,raw));
  }
  const rule=rules.get(origin);
  if(rule.isAllowed(address,ua)===false)throw Error('robots.txt từ chối');
  const delay=Math.max(1.1,rule.getCrawlDelay(ua)||0);
  if(delay>10)throw Error('Tạm hoãn theo thời gian chờ robots.txt');
  await wait(delay*1000);
}
export const vn=(date=Date.now())=>new Date(date+7*3600000).toISOString().slice(0,10);
const measurement=(daysAgo)=>new Date(Date.now()-daysAgo*86400000).toISOString().slice(0,10).replaceAll('-','');
export async function refresh(options,artists,shared){
 const file='data/readership.json';
 const cache=new Map((existsSync(file)?json(file):[]).map(r=>[r.id,r]));
 const stats=['# Tình trạng Mèo Siêu Quậy','','Lần chạy dữ liệu gần nhất (giờ Việt Nam) '+new Date().toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}),'',
 'Kết quả kiểm tra và triển khai tại [GitHub Actions](https://github.com/mew8398/mew8398.github.io/actions/workflows/pages.yml).','',
 '## Lịch diễn','',options.sharedCalendar?'Bản nhập thủ công '+shared.snapshot+' · '+shared.events.length+' khung giờ · '+shared.pending.length+' mục cần xác nhận. Không quét Meta AI.':'Đã tắt bản nhập.','',
 '## Wikimedia Analytics API · CC0',''];
 const profiles=artists.filter(a=>a.wiki.startsWith('https://vi.wikipedia.org/wiki/'));
 const range='/daily/'+measurement(7)+'/'+measurement(1);
 let ok=0,stop=false;
 if(options.wikipedia)for(const a of profiles){
  const article=encodeURIComponent(decodeURIComponent(new URL(a.wiki).pathname.slice(6)));
  const source='https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/vi.wikipedia.org/all-access/user/'+article+range;
  try{
   if(stop)throw Error('Tạm ngừng theo phản hồi máy chủ');
   await allowed(source);
   const r=await get(source);
   if([403,429,503].includes(r.status)||r.headers.has('retry-after'))stop=true;
   if(!r.ok)throw Error('HTTP '+r.status);
   const data=await r.json();
   const item=data.items.filter(x=>Number.isSafeInteger(x.views)&&x.views>=0&&/^\d{10}$/.test(x.timestamp)&&x.timestamp.slice(0,8)<=measurement(1)&&x.timestamp.slice(0,8)>=measurement(7)).sort((a,b)=>b.timestamp.localeCompare(a.timestamp))[0];
   if(!item)throw Error('Chưa có ngày đầy đủ');
   const date=item.timestamp.replace(/^(....)(..)(..)../,'$1-$2-$3');
   if(cache.get(a.id)?.date>date)throw Error('Dữ liệu trả về cũ hơn bản lưu');
   cache.set(a.id,{id:a.id,date,views:item.views,source,fetched:vn()});ok++;
   stats.push('- '+a.name+' · OK · ngày đo '+date+' · [nguồn]('+source+')');
  }catch(err){
   if(err.message.includes('robots.txt')||err.name==='TimeoutError')stop=true;
   stats.push('- '+a.name+' · Lỗi '+err.message+' · '+(cache.has(a.id)?'giữ bản lấy ngày '+cache.get(a.id).fetched:'chưa có bản lưu'));
  }
 }
 stats.push('',options.wikipedia?'Thành công '+ok+'/'+profiles.length+' hồ sơ.':'Đã tắt.','','## Kiểm tra liên kết','');
 if(options.checkLinks){
  const urls=['https://mew08398.github.io/',...profiles.map(a=>a.wiki)];
  for(const link of new Set(urls)){
   try{
    await allowed(link);const r=await get(link,'HEAD');
    stats.push('- '+(r.ok?'OK':[404,410].includes(r.status)?'Hỏng':r.status>=300&&r.status<400?'Chuyển hướng':'Chưa xác minh')+' · HTTP '+r.status+' · '+link);
    if([403,429,503].includes(r.status)&&link.includes('vi.wikipedia.org'))break;
   }catch(err){stats.push('- Chưa xác minh · '+link+' · '+err.message);if(link.includes('vi.wikipedia.org'))break}
  }
  stats.push('','Các tên miền khác chỉ kiểm tra cú pháp URL. Không quét trang vé và mạng xã hội.');
 }else stats.push('Đã tắt kiểm tra bên ngoài.');
 writeFileSync(file,JSON.stringify([...cache.values()],null,2)+'\n');
 writeFileSync('TINH-TRANG.md',stats.join('\n')+'\n');
 console.log('Wikimedia',ok,'/',profiles.length);
}
