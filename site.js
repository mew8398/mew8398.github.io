'use strict';
const drawer=$('#siteMenu');
const routes=[...pages,['yeu-thich','Yêu thích','heart'],['vinh-danh','Vinh danh','medal']];
if(options.community)routes.push(['phong-fan','Phòng fan','chat']);
function linkTo([slug,label,icon]){
  const active=location.hash.slice(1).split('/')[0]||'kham-pha';
  return '<a href="#'+slug+'"'+(slug===active?' aria-current="page"':'')+'>'+ico(icon)+esc(label)+'</a>';
}
$('#openMenu').addEventListener('click',()=>{
  $('#allLinks').innerHTML=routes.map(linkTo).join('')+
  '<a href="https://mew08398.github.io/" target="_blank" rel="noopener noreferrer">'+ico('external')+'Sài Gòn Đẹp Lắm</a>';
  drawer.showModal();
});
$('#closeMenu').onclick=()=>drawer.close();
drawer.addEventListener('click',e=>{
  if(e.target.closest('a,button')||e.target===drawer)drawer.close();
});
window.addEventListener('hashchange',()=>drawer.close());
function awardTally(n){
  return '<div class="tally" role="status">'+n+' kết quả'+(awardName||awardType?'<button class="textlink" data-awclear>Xóa lọc</button>':'')+'</div>';
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-awclear]')){awardName=awardType='';render();$('#awardsearch').focus()}
});
function quickPicks(){
  const concert=upcoming().find(e=>!e.festival);
  const hour=Number(clock().slice(11,13));
  const next=sortedBirthdays(artists)[0];
  const picks=[
    concert?['lich-dien/'+concert.id,ongoing(concert)?'Đang diễn':asDay(concert)===today()?'Show hôm nay':'Show sắp tới','cal']:['nghe-si/'+next.id,'Sắp sinh nhật','cake'],
    liked.size?['yeu-thich','Đã thích','heart']:hour>=18?['bai-hat/tuan','Nhạc tuần','music']:['bai-hat/moi','MV mới','music'],
    hour>=18?['hoi-fan','Hội fan','people']:['nghe-si/'+next.id,'Sinh nhật','cake']
  ];
  if(picks[0][0]===picks[2][0])picks[2]=['hoi-fan','Hội fan','people'];
  return picks.map(linkTo).join('');
}
function wikiPanel(){
  const el=$('.firstfold .trends');
  if(!el||!options.wikipedia)return;
  const data=readership.filter(x=>byId(x.id)).sort((a,b)=>b.date.localeCompare(a.date)||b.views-a.views);
  if(!data.length)return;
  const batch=data.filter(x=>x.date===data[0].date);
  const rows=batch.slice(0,4).map(({id,views,source},i)=>{
    const a=byId(id);
    return '<div class="wikiRow"><a class="wikiName" href="#nghe-si/'+id+'"><em>'+ (i+1)+'</em><img width="44" height="44" loading="lazy" decoding="async" src="'+img(a)+'" alt=""><b>'+esc(a.name)+'</b></a>'+
      '<a class="wikiNumber" href="'+esc(source)+'" target="_blank" rel="noopener noreferrer" aria-label="Nguồn '+numbers(views)+' lượt đọc bài '+esc(a.name)+'">'+numbers(views)+ico('external')+'</a></div>';
  }).join('');
  el.innerHTML=title('trend','Lượt đọc Wikipedia')+'<div class="hot wiki"><div class="trendtime">Tiếng Việt · '+batch.length+' hồ sơ<span>'+dateLabel(batch[0].date)+'</span></div>'+rows+
  '<div class="hotfoot">'+url('https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/','Wikimedia · CC0')+'<small>Lấy '+dateLabel(batch[0].fetched)+'</small></div></div>';
}
function enhancePage(){
  if(page==='kham-pha'&&options.suggestions)$('#quick').innerHTML=quickPicks();
  if(!options.community)document.querySelectorAll('#room,[href="#phong-fan"],[data-talk],[data-converse]').forEach(el=>el.remove());
  if(['hoi-fan','nghe-si'].includes(page)&&(tag||query.value.trim())&&!panel.querySelector('[data-nofilter]')){
    panel.querySelector('.tally')?.insertAdjacentHTML('beforeend','<button class="textlink" data-clear>Xóa lọc</button>');
  }
  wikiPanel();
  extraCalendar();
  document.querySelectorAll('.rail img').forEach(el=>el.loading='lazy');
  document.querySelectorAll('button.datecell[disabled]').forEach(el=>el.title='Ngày đã qua');
}
function refreshPicks(){
  if(page==='kham-pha'&&options.suggestions)$('#quick').innerHTML=quickPicks();
}
setInterval(refreshPicks,60000);
route();
let checking=false;
async function checkVersion(){
  if(checking||!navigator.onLine||document.hidden)return;
  try{
    checking=true;
    const res=await fetch('/version.json',{cache:'no-store'});
    if(res.ok&&(await res.json()).version!==document.querySelector('meta[name=release]').content){
      const notice=document.createElement('button');
      if($('#updateSite'))return;
      notice.id='updateSite';notice.className='primary';notice.textContent='Mở bản mới';
      notice.onclick=()=>location.reload();
      if(!document.querySelector('dialog[open],input:focus,textarea:focus')&&!query.value&&!draft)location.reload();
      else document.body.append(notice);
    }
  }catch{}finally{checking=false}
}
window.addEventListener('online',checkVersion);
document.addEventListener('visibilitychange',checkVersion);

function extraCalendar(){
 if(!['kham-pha','lich-dien','nghe-si'].includes(page))return;
 const q=query.value.trim();
 if(page==='kham-pha'&&!q)return;
 const candidates=shared.pending.filter(row=>row[0]>=today());
 const names=new Map();
 function note(name,event,row){
  if(!name||name==='Chưa công bố nghệ sĩ'||artists.some(a=>norm(a.name)===norm(name)))return;
  const key=norm(name);
  if(!names.has(key))names.set(key,{name,items:[],pending:[]});
  if(event)names.get(key).items.push(event);
  if(row)names.get(key).pending.push(row);
 }
 for(const e of upcoming())for(const n of showNames(e))note(n,e);
 for(const row of candidates)for(const n of row[3].split(', '))note(n,null,row);
 if(page==='nghe-si'&&options.artistIndex&&(!tag||tag==='az')&&!filterCount()){
  const list=[...names.values()].filter(a=>match(a.name,q)).sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  if(!list.length)return;
  if(!content.querySelector('.artist'))content.replaceChildren();
  panel.querySelector('.tally')?.insertAdjacentHTML('afterbegin','<span>'+list.length+' tên trong lịch</span>');
  const cards=list.map(({name,items,pending})=>'<button data-guest="'+esc(name)+'"><b>'+esc(name)+'</b><small>'+(items.length?displayDate(items[0].start)+' · '+esc(items[0].city):'Chờ xác nhận')+'</small>'+ico('right')+'</button>').join('');
  const section='<section id="guests">'+title('mic','Nghệ sĩ trong lịch')+'<p class="meta">Chọn tên để xem sự kiện. Những nghệ sĩ này chưa có tiểu sử riêng.</p><div class="guestList">'+cards+'</div></section>';
  content.insertAdjacentHTML('beforeend',section);
  if(content.querySelector('.artist'))panel.insertAdjacentHTML('beforeend','<button class="textlink" data-guests>Xem '+list.length+' tên trong lịch '+ico('down')+'</button>');
  return;
 }
 if(page==='nghe-si'||(page==='lich-dien'&&grid)||!options.sharedCalendar)return;
 if(page==='lich-dien')panel.insertAdjacentHTML('beforeend','<div class="calendarNote">Lịch bổ sung · '+dateLabel(shared.date)+' · '+url(shared.url,'Mở bản gốc '+ico('external'))+'</div>');
 if(!options.pending||sex||fee||kind||onlyFav||city&&city!=='TP.HCM')return;
 const list=candidates.filter(r=>(!q||match(r.join(' '),q))&&(!month||r[0].startsWith(month))&&(!todayOnly||r[0]===today())&&(!artist||match(r[3],byId(artist).name)));
 if(!list.length)return;
 const block='<details id="pending" '+(q?'open':'')+'><summary>'+list.length+' lịch chờ xác nhận</summary><p>Chưa chốt giờ, nghệ sĩ hoặc điều kiện tham dự. Không dùng các mục này để đặt vé.</p>'+list.map(([d,t,p,n,reason])=>'<article><time>'+dateLabel(d)+'</time><div><b>'+esc(t)+'</b><span>'+esc(p)+'</span>'+(n?'<span>'+esc(n)+'</span>':'')+'<small>'+esc(reason)+'</small></div></article>').join('')+url(shared.url,'Xem lịch chia sẻ · '+dateLabel(shared.date),'textlink')+'</details>';
 if(!content.querySelector('.event,.artist,.tune'))content.querySelector('.nothing')?.remove();
 panel.insertAdjacentHTML('beforeend',block);
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-guest],[data-guests]');
 if(!target)return;
 if(target.hasAttribute('data-guests')){$('#guests button')?.focus();$('#guests').scrollIntoView({block:'start'});return}
 const name=target.dataset.guest;
 const shows=upcoming().filter(ev=>hasArtist(ev,{name}));
 const pending=shared.pending.filter(row=>row[0]>=today()&&row[3].split(', ').some(n=>norm(n)===norm(name)));
 showDialog('<div class="dialog-text"><h2 id="dialogTitle">'+esc(name)+'</h2>'+(shows.length?showList(shows):'')+
 (pending.length?'<h3>Chờ xác nhận</h3>'+pending.map(([d,t,p])=>'<p>'+dateLabel(d)+' · '+esc(t)+' · '+esc(p)+'</p>').join('')+url(shared.url,'Mở bản lịch gốc','textlink'):'')+'</div>');
});
