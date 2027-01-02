
'use strict';
const {artists,lastUpdate,events,charts,librarySongs,artistImages,hits,winSources,wins,songDates,pages,options,readership,shared}=JSON.parse(document.querySelector('#catalog').textContent);
'use strict';
const $=s=>document.querySelector(s);
const icons={
 views:'<path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/>',
 spark:'<path d="M10 4c1 7 2 8 9 9-7 1-8 2-9 9-1-7-2-8-8-9 6-1 7-2 8-9ZM19 2v6m-3-3h6"/>',
 spotify:'<circle cx="12" cy="12" r="11" fill="#20c864" stroke="none"/><path d="M5 9q7-2.5 14 1m-13 3q6-2.2 12 1m-11 2.5q5-1.5 10 1" stroke="#101915" stroke-width="1.7"/>',
 moon:'<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
 postcard:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m3 17 5-3 3 2 5-5 5 5"/>',
 cup:'<path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5M12 15v4m-4 2h8m-6-2h4"/><path d="m12 6 .8 1.4 1.6.3-1.2 1.2.3 1.6-1.5-.8-1.5.8.3-1.6L9.6 7.7l1.6-.3Z" fill="currentColor" stroke-width=".7"/>',
 medal:'<circle cx="12" cy="9" r="6.75"/><path d="m7.5 14-2 8 6.5-3 6.5 3-2-8"/><path d="m12 5 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="currentColor" stroke-width=".8"/>',
 sliders:'<path d="M3 6h3m4 0h11M3 18h10m4 0h4M3 12h11m4 0h3"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
 ticket:'<path d="M3 5h18v5a2 2 0 1 0 0 4v5H3v-5a2 2 0 1 0 0-4Z"/><path d="M14 6v2m0 3v2m0 3v2"/>',
 chat:'<path d="M19 4H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2v3l5-3h7a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"/><path d="M8 10h8m-8 4h5"/>',
 send:'<path d="m3 3 18 9-18 9 2-9Zm2 9h16"/>',
 external:'<path d="M14 4h6v6m0-6L9 15m2-10H5a1.5 1.5 0 0 0-1.5 1.5V19A1.5 1.5 0 0 0 5 20.5h12.5A1.5 1.5 0 0 0 19 19v-7"/>',
 music:'<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/>',
 tv:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3zM8 22h8"/>',

 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 home:'<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
 mic:'<g transform="rotate(35 12 12)"><rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4"/></g>',
 people:'<circle cx="9" cy="7.5" r="3.5"/><path d="M2 20v-1.4a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20m-1-16a3.6 3.6 0 0 1 0 7m3 3a5 5 0 0 1 4 5v1"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h1m4 0h1m3 0h1M7 17h1m4 0h1"/>',
 heart:'<path class="heart" d="M20.6 5.5a5.45 5.45 0 0 0-7.75 0L12 6.4l-.85-.9a5.45 5.45 0 1 0-7.75 7.7l8.6 8.1 8.6-8.1a5.4 5.4 0 0 0 0-7.7Z"/>',
 trend:'<path d="m2 17 7-7 4 4 8-9m-7 0h7v7"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6v6l4 2"/>',
 share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.6 1.6m.6 14.8L10.5 21a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0"/>',
 addcal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5.5h6m-3-3v6"/>',
 star:'<g transform="rotate(-12 12 12)"><path d="M11 2.8Q12 .45 13.2 3l2.7 5 5.6 1q2.4.4.4 2.4l-4 4.1.8 5.3q.25 2.5-1.9 1.2L12 19.4l-5.2 2.5q-2.2 1.2-1.7-1.5l1-5.1-4-4Q.3 9.5 2.8 9l5.5-1z"/><path d="M9.4 11.5v1M14.6 11.5v1m-3.9 1.7q1.3 1.6 2.7 0" fill="none" stroke-width="1.2"/></g>',
 dates:'<g transform="rotate(-6 12 12)"><rect fill="#fff5d9" x="2" y="4.6" width="20" height="17" rx="3"/><path d="M2 10V7q0-2.5 3-2.5h14q3 0 3 2.5v3Z" fill="#fd6857"/><path d="M7 2v5m10-5v5"/><path d="M8 14q0-2.8 4-.6 4-2.2 4 .6 0 1.6-4 4.5Q8 15.6 8 14" fill="#ef5346" stroke="none"/></g>',
 cake:'<path fill="#fff1d8" d="M3 13q0-3 3-3h12q3 0 3 3v8H3z"/><path d="M3 13q0-3 3-3h12q3 0 3 3v2q-2 3-6 0-3 3-6 0-3 3-6 0z" fill="#ff9d92"/><path d="M1.5 21h21M8 7v3m8-3v3"/><path d="M8 1Q4 6 8 6q4 0 0-5m8 0q-4 5 0 5t0-5" fill="#ffe254"/>',
 fans:'<path d="M12 21S1 14.5 1.3 8.6Q2 1 9 4l3 2.3L15 4q7-3 7.6 4.6Q23 14.5 12 21Z" fill="#ff9182"/><path fill="none" d="M9 10v1m6-1v1m-4.3 1.5q1.3 1.8 2.6 0"/>',
 Facebook:'<path fill="#1768df" stroke="none" d="M12 1A11 11 0 0 0 10.4 22.9v-7.7H7.6v-3.3h2.8V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.6.3 2.6.3v2.9H16c-1.5 0-2 .9-2 1.9v2.1h3.3l-.5 3.3H14v7.6A11 11 0 0 0 12 1"/>',
 Threads:'<path d="M21 8c-.7-4-4.2-6-8.7-6C6 2 3 6 3 12s3.2 10 9 10c4.6 0 8-2.5 8-6 0-3.7-3-5.2-7-5.2-3.5 0-5.1 1.6-4.5 3.8.6 2.1 5.7 3.1 6.8-.9 1.5-5.7-3-8.5-6.4-5.4"/>',
 Instagram:'<g stroke="#c32d72"><rect x="2.5" y="2.5" rx="5" width="19" height="19"/><circle cx="12" cy="12" r="4.5"/><path d="M17.7 6.4h.1" stroke-width="3"/></g>',
 YouTube:'<rect x="1" y="4" rx="5" width="22" height="16" fill="#dc201b" stroke="none"/><path stroke="none" fill="white" d="m10 8 6 4-6 4z"/>',
 TikTok:'<path stroke-width="3.6" d="M13 3v13a4.5 4.5 0 1 1-4.5-4.5m4.5-9A6.5 6.5 0 0 0 20 9"/>'
};
function ico(key,cls=''){return `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}">${icons[key]||icons.link}</svg>`}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]/g,'');
const match=(x,q)=>norm(x).includes(norm(q));


const img=a=>artistImages[a.id];
const url=(link,label,cl='')=>`<a class="${cl}" href="${esc(link)}" rel="noopener noreferrer" target="_blank">${label}</a>`;
const byId=id=>artists.find(a=>a.id===id);
const getShow=id=>events.find(e=>e.id===id&&!e.festival&&!ended(e));
const showNames=e=>e.artists.replace(/ và nhiều nghệ sĩ$/,'').split(/,\s*/);
const hasArtist=(e,a)=>!!a&&showNames(e).some(t=>norm(t)===norm(a.name));
const clock=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,16);
const ongoing=e=>e.start<=clock()&&!ended(e);
const ended=e=>!e||(e.end?e.end<=clock():e.start<clock());
const upcoming=()=>events.filter(e=>!e.festival&&!ended(e));
const dateLabel=d=>d.slice(0,10).split('-').reverse().join('/');
const bday=a=>{let d=a.birth.slice(0,5).split('/').reverse().join('-'),year=+clock().slice(0,4);return (d<clock().slice(5,10)?year+1:year)+'-'+d};
const sortedBirthdays=list=>[...list].sort((a,b)=>bday(a).localeCompare(bday(b)));
const content=$('#content'),query=$('#query'),panel=$('#panel'),topline=$('#topline'),modal=$('#detail'),body=$('#dialogBody');
let page='',tag='',city='',month='',artist='',previousFocus=null,noticeTimer,carouselX=0;
let liked=new Set();
try{liked=new Set(JSON.parse(localStorage.getItem('meo.favorites.v1')||'[]'))}catch{}
const saved=()=>artists.filter(a=>liked.has(a.id));
function say(t){
 const n=$('#notice');(modal.open?modal:document.body).append(n);n.textContent=t;n.classList.add('on');
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('on'),2600);
}
document.querySelectorAll('[data-symbol]').forEach(el=>el.innerHTML=ico(el.dataset.symbol));
$('#nav').innerHTML=pages.map(([id,label,icon])=>`<a href="#${id}" aria-label="${label}">${ico(icon)}<span class="fullnav">${label}</span><span class="mininav">${({'kham-pha':'Khám phá','bang-xep-hang':'BXH','lich-dien':'Lịch','hoi-fan':'Fan','vinh-danh':'Vinh danh'})[id]||label}</span></a>`).join('');
function updateFav(){for(const key of liked){if(!byId(key)&&!getShow(key)&&!(typeof key==='string'&&key.startsWith('song:')&&bySong(key.slice(5))))liked.delete(key)}
 $('#fav').setAttribute('aria-label','Yêu thích ('+liked.size+')');
 $('#fav').innerHTML=ico('heart',liked.size?'filled':'')+`<span>Yêu thích${liked.size?' ('+liked.size+')':''}</span>`;
 document.querySelectorAll('[data-like]').forEach(b=>{
 const a=byId(b.dataset.like),on=liked.has(a.id);
 b.setAttribute('aria-pressed',String(on));
 b.setAttribute('aria-label',(on?'Bỏ yêu thích ':'Yêu thích ')+a.name);
 if(b.classList.contains('pill'))b.innerHTML=ico('heart')+(on?'Đã thích':'Yêu thích');
 });
}
function title(icon,label,tools=''){return `<div class="titlebar"><h2>${ico(icon,'art')}${esc(label)}</h2>${tools?`<div class="actions">${tools}</div>`:''}</div>`}
const more=route=>`<a class="textlink" href="#${route}">Xem tất cả</a>`;
const heart=(a,cls='save circle')=>`<button class="${cls}" data-like="${a.id}" aria-pressed="${liked.has(a.id)}" aria-label="Yêu thích ${a.name}">${ico('heart')}</button>`;
function cards(list,rail=false){
 return `<div class="deck${rail?' rail':''}">${list.map((a,i)=>`<article class="artist">
 <a class="artist-main" href="#nghe-si/${a.id}" aria-label="Xem hồ sơ ${a.name}, ${a.fan}">
 <img decoding="async" width="96" height="96" alt="" src="${img(a)}" loading="lazy">
 ${nextDateLabel(a)}<span class="artist-text"><strong>${a.name}</strong><small>${ico('people')}${a.fan}</small></span></a>${heart(a)}</article>`).join('')}</div>`
}
function fanCards(list){return `<div class="fanlist">${list.map(a=>`<a class="fanbox" href="#hoi-fan/${a.id}"><span class="fanhead"><img decoding="async" width="96" height="96" loading="lazy" src="${img(a)}" alt=""><span><strong>${a.fan}</strong><span class="minor">${a.name}</span></span></span>${ico('right','chev')}</a>`).join('')}</div>`}
function birthdays(list){return `<div class="bday">${sortedBirthdays(list).map(a=>`<a href="#nghe-si/${a.id}" class="birthday"><img decoding="async" width="96" height="96" alt="" src="${img(a)}" loading="lazy"><span class="mainline"><strong>${a.name}</strong><span class="minor">${a.fan}</span></span><time datetime="${bday(a)}">${bday(a)===clock().slice(0,10)?'Hôm nay':a.birth.slice(0,5)}</time></a>`).join('')}</div>`}
function showList(list){
 if(!list.length)return `<div class="info-block">Chưa có lịch diễn phù hợp.</div>`;
 return `<div class="list">${list.map(e=>`<a class="event" href="#lich-dien/${e.id}">
 <time datetime="${e.start}+07:00"><b>${e.start.slice(8,10)}</b>THG ${+e.start.slice(5,7)}</time>
 <span class="mainline"><strong>${esc(e.title)}</strong>${e.shared?'<small class=snapshotTag>Lịch tham khảo</small>':''}${match(e.title,e.artists)?'':`<span class="acts">${esc(shortNames(e))}</span>`}
 <span class="minor">${priceTag(e)}<span>${ico('clock')}${e.start.slice(11)}${ongoing(e)?'<small class="live">Đang diễn</small>':''}${e.start.slice(0,4)!==clock().slice(0,4)?' · '+e.start.slice(0,4):''}</span><span>${ico('pin')}${esc(e.place)} · ${esc(e.city)}</span></span></span>${ico('right','chev')}</a>`).join('')}</div>`
}
function notice(){return `<div class="public-note"><div><h3>Bạn vừa thấy lịch diễn mới?</h3><p>Gửi Mèo bài đăng công khai của nghệ sĩ hoặc hội fan trên Facebook, Threads.</p></div><button class="primary" data-submit>${ico('plus')}Góp lịch diễn</button></div>`}
function empty(label,desc,action='Xóa bộ lọc',atr='data-clear'){
 return `<div class="nothing"><img decoding="async" loading="lazy" width="96" height="96" src="assets/049bbc6f5c3663d6.webp" alt=""><h3>${esc(label)}</h3><p>${esc(desc)}</p><button class="pill" ${atr}>${action}</button></div>`
}
function theme(dark){
 document.documentElement.dataset.mode=dark?'dark':'light';
 $('#theme').setAttribute('aria-label',dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');
 $('#theme').innerHTML=ico(dark?'sun':'moon');
 $('meta[name=theme-color]').setAttribute('content',dark?'#181518':'#fffefa')
}
try{theme(localStorage.getItem('meo.mode')==='dark')}catch{theme(false)}
function priority(list){
 const score=a=>(isYoung(a)?8:0)+(nextShow(a)?4:0)+(charts.music.some(x=>x.key===a.id)?1:0)+(wins.some(x=>x.key===a.id)?2:0);
 return list.map(a=>[a,score(a)]).sort((x,y)=>y[1]-x[1]).map(x=>x[0])
}
function quickFilters(includeToday=true){
 const opts=[['city','TP.HCM','TP.HCM'],['city','Hà Nội','Hà Nội'],['fee','free','Miễn phí']];
 if(includeToday)opts.push(['day','now','Hôm nay']);
 return `<div class="quickfilters">${opts.map(([k,v,l])=>`<button class="qchip ${k}" data-fast="${k}" data-value="${v}" aria-pressed="${k==='city'?city===v:k==='fee'?fee===v:todayOnly}">${l}</button>`).join('')}</div>`
}
const profileView=a=>`<a class="fanbox" href="#nghe-si/${a.id}"><span class="fanhead"><img decoding="async" width="96" height="96" loading="lazy" alt="" src="${img(a)}"><span><strong>${esc(a.name)}</strong><span class="minor">${esc(a.fan)}</span></span></span>${ico('right','chev')}</a>`;
function home(){
 const all=agenda(),onDay=all.filter(e=>ongoing(e)||asDay(e)===today()),soon=onDay.length?onDay:all;
 const tools=more('nghe-si')+`<button title="Đã ở đầu danh sách khi nút bị mờ" data-slide="-1" class="circle" aria-label="Nghệ sĩ trước">${ico('left')}</button><button title="Đã ở cuối danh sách khi nút bị mờ" data-slide="1" class="circle" aria-label="Nghệ sĩ tiếp theo">${ico('right')}</button>`;
 const special=sortedBirthdays(artists).slice(0,4);
 const trend=ranked('game','buzz').slice(0,4);
 return `<div class="split firstfold"><section class="near">
 ${title('dates','Hôm nay idol đi đâu?',more('lich-dien'))}
 <div class="quickline">${quickFilters(false)}<a class="textlink" href="#lich-dien" data-grid>${ico('cal')}Lịch tháng</a></div>
 ${soon.length?`<div class="nearest">${onDay.length?'Hôm nay, '+displayDate(today()):'Hôm nay chưa có lịch · Sắp tới'} <span>${onDay.length||all.length} sự kiện</span></div>`+showList(soon.slice(0,3)):noShows()}
 </section><section class="trends">${title('trend','BXH gameshow',`<a class="textlink" href="#bang-xep-hang" data-tochart>Xem BXH</a>`)}
 <div class="hot"><div class="trendtime">Nhân vật gameshow <span>26/12/26 – 01/01/27</span></div>
 ${trend.map(r=>`<button class="hotperson" data-highlight="${r.key}"><em>${r.position}</em><img decoding="async" loading="lazy" width="96" height="96" src="${img({id:r.key})}" alt=""><b>${esc(r.name)}</b><span><strong>${numbers(r.buzz)}</strong><small>thảo luận</small></span></button>`).join('')}
 <div class="hotfoot">${url(groups.game.link,'Social Influence Index '+ico('external'))}<small>01/01/2027</small></div></div></section></div>
 <section>${title('star','Nghệ sĩ trẻ nổi bật',tools)}${cards(priority(artists.filter(isYoung)),true)}</section>
 <section class="songPreview">${title('music','Bài hát nổi bật',more('bai-hat'))}${albumTiles()}</section>
 <div class="split lower"><section>${title('cup','Vinh danh',more('vinh-danh'))}
 <a class="winner spotlight" href="#vinh-danh"><span class="wphoto"><img decoding="async" width="96" height="96" loading="lazy" src="${img(byId(wins[0].key))}" alt="">${ico('medal','ribbon')}</span><div><small>${wins[0].aw} · ${wins[0].date}</small><h3>${wins[0].name}</h3><p>${wins[0].win}</p></div></a>
 <div class="fanlist miniwins">${wins.slice(1,4).map(x=>profileView({...byId(x.key),fan:x.win})).join('')}</div></section>
 <section>${title('cake','Sinh nhật sắp tới')}${birthdays(special)}</section></div>
 <section>${title('fans','Cộng đồng fan',more('hoi-fan'))}${fanCards(artists.filter(a=>Object.keys(a.fc).length).concat(artists.filter(a=>!Object.keys(a.fc).length&&!a.fcMissing)).slice(0,6))}</section>${notice()}`
}

function choices(name,value,pairs,icon,label){
 return `<label class="field">${ico(icon)}<select name="${name}" aria-label="${label}">${pairs.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('')}</select>${ico('down','chev')}</label>`
}
const tabs=(labels,active)=>`<div class="tags">${labels.map(([id,label])=>`<button data-tag="${id}" aria-pressed="${id===active}">${label}</button>`).join('')}</div>`;

const exactArtist=q=>q&&artists.find(a=>[a.name,a.fan,a.fullname].some(t=>norm(t)===norm(q)));
const lookup=(a,v)=>[a.name,a.fullname,a.fan,a.job,...(hits[a.id]||[]),...a.hits,a.birth,a.id,...(a.id==='hoa-minzy'?['Đại gia đình Nhà Liều']:a.id==='hieuthuhai'?['Hiếu Thứ Hai']:a.id==='soobin'?['SOOBIN Hoàng Sơn']:a.id==='my-tam'?['Họa mi tóc nâu']:[])].some(x=>match(x,v));
const eventMatch=(e,v)=>[e.title,e.artists,e.address,e.city,e.place,dateLabel(e.start),e.city==='TP.HCM'?'Sài Gòn Hồ Chí Minh':''].some(x=>match(x,v))||artists.some(a=>hasArtist(e,a)&&lookup(a,v));
function schedule(v){
 const shows=agenda().filter(e=>!month||asDay(e).startsWith(month));
 panel.innerHTML=`<div class="viewmodes"><button data-view="list" aria-pressed="${!grid}">${ico('list')}Danh sách</button><button data-view="grid" aria-pressed="${grid}">${ico('cal')}Lịch tháng</button></div>`;
 if(grid)panel.innerHTML+=`<div id="planning">${filterTools('month')}${calendarView()}</div>`;
 else panel.innerHTML+=filterTools('agenda')+`<div class="tally" role="status">${shows.length} sự kiện · Giờ Việt Nam</div>`;
 return (grid?'':shows.length?showList(shows):noShows())+
 `<p class="meta">Lịch gốc ${lastUpdate} · Giờ Việt Nam (UTC+7). Xem lại thông báo của ban tổ chức trước khi đi.</p>${notice()}`;
}
function chooseSuitableDay(){
 const list=agenda().filter(e=>!month||e.start.startsWith(month));
 if(!list.some(e=>asDay(e)===chosen))chosen=list.length?pickDate(list):(month&&month>today().slice(0,7)?month+'-01':today());
}
function handleEnhancements(b,d){
 if(b.id==='theme'){const dark=document.documentElement.dataset.mode!=='dark';theme(dark);try{localStorage.setItem('meo.mode',dark?'dark':'light')}catch{}}
 if('tochart' in d){chartJump=true;rankSex='';pickChart('game')}
 if('grid' in d)goGrid=true;
 if(d.highlight){pickChart('game');explainRank(d.highlight)}
 if(d.view){grid=d.view==='grid';if(grid&&!chosen)chooseSuitableDay();render()}
 if('filters' in d){showFilters=!showFilters;render();$('[data-filters]')?.focus({preventScroll:true})}
 if(d.fast){
  if(d.fast==='city')city=city===d.value?'':d.value;
  if(d.fast==='fee')fee=fee===d.value?'':d.value;
  if(d.fast==='day'){todayOnly=!todayOnly;if(todayOnly){chosen=today();month=''}}
  refilter()
 }
 if(d.card)makeCard(byId(d.card),b);
 if('compare' in d){pairOpen=!pairOpen;$('#comparison').innerHTML=compareView(ranked());$('#comparison [data-compare]')?.focus({preventScroll:true})}
}

function render(){
 const v=query.value.trim(),exact=exactArtist(v),matches=exact?[exact]:artists.filter(a=>lookup(a,v));
 panel.innerHTML='';let html='';
 if(page==='kham-pha'&&!v)html=home();
 else if(page==='kham-pha'){
 const shows=upcoming().filter(e=>exact?hasArtist(e,exact):eventMatch(e,v)),tracks=librarySongs.filter(t=>songFit(t,v));
 panel.innerHTML=`<div id="summary"><span role="status">${matches.length} nghệ sĩ · ${tracks.length} bài hát · ${shows.length} lịch diễn cho “${esc(v)}”</span><button class="textlink" data-clear>Xóa tìm kiếm</button></div>`;
 if(matches.length)html=`<section>${title('star','Nghệ sĩ & hội fan')}${cards(matches)}</section><section>${title('fans','Hội fan liên quan')}${fanCards(matches)}</section>`;
 if(tracks.length){
 const excerpt=`<section>${title('music','Bài hát & ý nghĩa',tracks.length>4?'<a class="textlink" href="#bai-hat" data-tracksearch>Xem '+tracks.length+' bài</a>':'')}${songList(tracks.slice(0,4))}</section>`;
 html=exact?html+excerpt:excerpt+html
 }
 if(shows.length)html+=`<section>${title('dates','Lịch diễn sắp tới')}${showList(shows)}</section>`;
 if(!html)html=empty('Mèo chưa tìm thấy kết quả','Thử một nghệ danh, tên thật hoặc tên fan như Sky, Tổ Cò.','Xem tất cả nghệ sĩ','data-go="nghe-si"');
 }else if(page==='bai-hat')html=musicPage(v);
 else if(page==='bang-xep-hang')html=boardPage();
 else if(inRoom())html=honorPage();
 else if(page==='nghe-si'){
 panel.innerHTML=tabs([['','Tất cả'],['young','Đến 30 tuổi'],['Ca sĩ','Ca sĩ'],['Rapper','Rapper'],['Nhạc sĩ','Nhạc sĩ'],['birth','Theo sinh nhật'],['az','A – Z']],tag);
 const filtered=matches.filter(profileFit);
 const list=tag==='birth'?sortedBirthdays(filtered):tag==='az'?[...filtered].sort((a,b)=>a.name.localeCompare(b.name,'vi')):priority(filtered.filter(a=>tag==='young'?isYoung(a):match(a.job,tag)));
 panel.innerHTML+=filterTools('people')+'<div class="tally" role="status">'+list.length+' nghệ sĩ'+((city||fee)?' có lịch phù hợp sắp tới':'')+'</div>';
 html=!list.length?empty(fee==='free'?'Chưa có nghệ sĩ có lịch miễn phí':'Chưa tìm thấy nghệ sĩ',city||fee?'Thử bỏ giới hạn khu vực hoặc giá vé.':'Thử tên thật hoặc một tên hội fan khác.'):tag==='birth'?birthdays(list):cards(list);
 }else if(page==='hoi-fan'){
 panel.innerHTML=tabs([['','Tất cả'],['fc','Có kênh liên hệ FC'],['az','A – Z']],tag);
 const list=tag==='fc'?matches.filter(a=>Object.keys(a.fc).length):tag==='az'?[...matches].sort((a,b)=>a.fan.localeCompare(b.fan,'vi')):matches;
 panel.innerHTML+='<div class="tally" role="status">'+list.length+' hội fan</div>';html=list.length?fanCards(list):empty('Chưa tìm thấy hội fan','Thử tìm theo tên nghệ sĩ hoặc bỏ bộ lọc.');
 html+=notice();
 }else if(page==='lich-dien')html=schedule(v);
 else{
 const favSongs=librarySongs.filter(t=>liked.has(songFavId(t))),mine=saved(),shows=upcoming().filter(e=>mine.some(a=>hasArtist(e,a))||liked.has(e.id));
 panel.innerHTML='<p>Những nghệ sĩ, bài hát và buổi diễn bạn thả tim được lưu trên trình duyệt này.</p>';
 if(!mine.length&&!shows.length&&!favSongs.length)html=empty('Bạn đang mê nghệ sĩ nào?','Chạm tim trên ảnh nghệ sĩ để theo dõi lịch diễn và sinh nhật tại đây.','Khám phá nghệ sĩ','data-go="nghe-si"');
 else{

 html=`<section>${title('dates','Lịch của tôi')}${shows.length?showList(shows):empty('Chưa có buổi diễn sắp tới','Chạm tim tại trang chi tiết buổi diễn để thêm vào đây.','Khám phá lịch diễn','data-go="lich-dien"')}</section>`;
 if(favSongs.length)html=(mine.length||shows.length?html:'')+`<section>${title('music','Bài hát đã thích',more('bai-hat'))}${songList(favSongs)}</section>`;
 if(mine.length)html+=`<section>${title('star','Nghệ sĩ đã thích')}${cards(mine)}</section><section>${title('cake','Sinh nhật sắp tới')}${birthdays(mine)}</section>`;

 }
 }
 content.innerHTML=html;updateFav();enhancePage();
 if(inRoom())connectRoom();
 const rail=$('.rail');
 if(rail){
 rail.scrollTo({left:carouselX,behavior:'instant'});
 const check=()=>{carouselX=rail.scrollLeft;$('[data-slide="-1"]').disabled=carouselX<4;$('[data-slide="1"]').disabled=carouselX>rail.scrollWidth-rail.clientWidth-5};
 check();rail.addEventListener('scroll',()=>{if(rail.isConnected)check()},{passive:true});
 }
}

function showDialog(html){
 if(!modal.open){previousFocus=document.activeElement;modal.showModal()}
 body.innerHTML=html;body.scrollTop=0;$('.close').focus({preventScroll:true});
}
function social(links){return `<div class="links">${Object.entries(links).map(([network,href])=>url(href,ico(network)+network,'social')).join('')}</div>`}
function findSocial(q){return social({'Facebook':'https://www.facebook.com/search/top/?q='+encodeURIComponent(q),'Threads':'https://www.threads.com/search?q='+encodeURIComponent(q)})}
const little=a=>`<a href="#nghe-si/${a.id}" class="little"><img decoding="async" loading="lazy" width="96" height="96" src="${img(a)}" alt="">${a.name}</a>`;
const share=label=>`<button class="circle" aria-label="Chia sẻ ${esc(label)}" data-share="${esc(label)}">${ico('share')}</button>`;
function profile(a,community){
 const shows=upcoming().filter(e=>hasArtist(e,a));
 const fanInfo=`<div class="info-block"><h3>${community?'Về hội fan':'Hội fan · '+a.fan}</h3><p>${a.desc}</p>
 ${Object.keys(a.fc).length?social(a.fc):''}
 <div class="links">${url(a.src,a.fcMissing?'Kênh nghệ sĩ':'Nguồn thông tin FC','textlink')}${community?'':`<a class="textlink" href="#hoi-fan/${a.id}">Xem hội fan</a>`}</div></div>`;
 const stats=`<div class="stats"><div><small>Họ và tên</small><b>${a.fullname}</b></div><div><small>Ngày sinh</small><b>${a.birth}</b></div></div>`;
 const cal=`<h3>${shows.some(ongoing)?'Lịch diễn gần nhất':'Lịch diễn sắp tới'}</h3>${shows.length?showList(shows):`<p>Chưa có lịch mới được xác nhận. Bạn có thể xem thông báo của ${a.name} trên các kênh bên dưới.</p>`}`;
 const channels=`<h3>Kênh của ${a.name}</h3>${social(a.links)}`;
 const fanSearch=`<h3>Tìm bài đăng của fan</h3><p class="meta">Kết quả tìm kiếm công khai trên mạng xã hội có thể bao gồm các trang do fan tự lập.</p>${findSocial(a.fcMissing?'FC '+a.name:a.fan+' '+a.name)}`;
 const tracks=(hits[a.id]||[]).filter(song=>!['Anh Hai','A2','Chị Bảy','GERDNANG'].includes(song));
 const rest=tracks.filter(x=>!songsOf(a.id).some(t=>norm(t.title)===norm(x)));
 const songs=rest.length?`<h3>Tìm thêm trên YouTube</h3><div class="tracks">${rest.map(song=>url('https://www.youtube.com/results?search_query='+encodeURIComponent(a.name+' '+song),ico('YouTube')+esc(song))).join('')}</div>`:'';
 const sources=`<div class="source">Tham khảo ${url(a.wiki,'Tiểu sử')}${url(a.photo,'Ảnh nghệ sĩ')}<button class="textlink" data-submit>Góp lịch diễn</button></div>`;
 showDialog(`<div class="bio"><img decoding="async" loading="lazy" width="96" height="96" src="${img(a)}" alt="${a.name}"><div><h2 id="dialogTitle">${community?a.fan:a.name}</h2>
 <div class="job">${community?'Cộng đồng fan của '+a.name:a.job}</div>
 <div class="row">${heart(a,'pill')}${share(community?a.fan:a.name)}</div></div></div>
 <div class="dialog-text">${community?`${little(a)}${fanInfo}${fanSearch}${cal}${channels}`:`${stats}<button class="pill cardbtn" data-card="${a.id}">${ico("postcard")}Chia sẻ thẻ nghệ sĩ</button>${channels}${albumSummary(a)}<h3>Dấu ấn sự nghiệp</h3><ul>${a.hits.map(t=>'<li>'+t+'</li>').join('')}</ul>${fanInfo}${cal}${songs}`}
 ${sources}</div>`);
 updateFav();
}
function showEvent(e){
 const people=artists.filter(a=>hasArtist(e,a));
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.place+', '+e.address);
 const origin=e.note|| (e.id==='26898'?'Tuổi Trẻ dẫn thông báo từ Facebook của Quang Hùng MasterD.':e.id==='26900'?'Lịch FC SUNDAYs ghi nhận HIEUTHUHAI tham dự tối 09/01. Giờ hiển thị là giờ chương trình, không phải giờ lên sân khấu riêng.':e.id==='26645'?'Giờ theo trang vé. Ban tổ chức có thể cập nhật thời gian chi tiết.':'Đối chiếu thời gian và địa điểm với trang vé trước khi đi.');
 const date=new Intl.DateTimeFormat('vi-VN',{weekday:'long',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(e.start+'+07:00'));
 showDialog(`<div class="eventTitle"><div class="row">${ico('cal')}${date} · ${dateLabel(e.start)}</div>
 <h2 id="dialogTitle">${esc(e.title)}</h2>${priceTag(e)} <span class="countdown" data-count="${e.id}">${timeUntil(e)}</span><p>${esc(e.artists)}</p></div>
 <div class="dialog-text">
 <p class="detail-line">${ico('clock')}<span><b>${e.start.slice(11)}${e.end?' – '+e.end.slice(11):' · Chưa công bố giờ kết thúc'}</b> · Giờ Việt Nam</span></p>
 <p class="detail-line">${ico('pin')}<span><b>${esc(e.place)} · ${esc(e.city)}</b><small>${esc(e.address)}</small></span></p>
 <div class="row eventTools">${url(e.url,ico('ticket')+(e.shared?'Xem nguồn lịch':e.price>0?'Xem vé':'Thông tin vào cửa'),'primary')}${url(maps,ico('pin')+'Chỉ đường','pill')}<button class="pill" data-ics="${e.id}">${ico("addcal")}Thêm vào lịch</button>
 <button class="pill datesave" data-like-show="${e.id}" aria-pressed="${liked.has(e.id)}">${ico('heart')}${liked.has(e.id)?'Đã lưu':'Lưu'}</button>${share(e.title)}</div>
 <p class="meta">${reminderText(e)}</p>
 ${sideNote(e)}
 ${people.length?`<div class="links">${people.map(little).join('')}</div>`:''}
 <div class="info-block"><h3>Nguồn lịch diễn</h3><p>${esc(origin)}${e.price>0?" Giá tham khảo là mức thấp nhất trên trang vé khi kiểm tra. Hãy xem lại tình trạng vé và điều kiện vào cửa.":""}</p><div class="links">${url(e.url,e.publisher||'Ticketbox','contact')}${e.source?url(e.source[1],e.source[0],'contact'):''}${e.extra?.length?url(e.extra[1],esc(e.extra[0]),'contact'):''}${e.id==='26898'?url(byId('quang-hung-masterd').links.Facebook,ico('Facebook')+'Facebook nghệ sĩ','contact'):''}${e.id==='26900'?url(byId('hieuthuhai').fc.Threads,ico('Threads')+'Threads của FC','contact'):''}</div></div>
 <h3>Tìm thảo luận về sự kiện</h3>${findSocial(e.title+' '+e.start.slice(0,4))}
 <div class="source">Nguồn ngày ${e.asof||lastUpdate}<button class="textlink" data-submit>Gửi thông tin thay đổi</button></div></div>`)
}
function about(){
 showDialog(`<div class="dialog-text"><h2 id="dialogTitle">Mèo Siêu Quậy</h2><p>Danh bạ dành cho người yêu nhạc Việt. Bạn có thể tra nghệ danh, tên thật, bài hát trong hồ sơ hoặc tên hội fan. Gõ có dấu hay không dấu đều được.</p>
 <h3>Nguồn thông tin</h3><p>Hồ sơ có liên kết tiểu sử, ảnh từ NhacCuaTui hoặc TicketStars và bài viết về hội fan. Chỉ thông tin cộng đồng công khai được giới thiệu. Các nút tìm kiếm trên mạng xã hội mở kết quả của nền tảng.</p>
 <h3>Bài hát</h3><p>Phần ý nghĩa là cách diễn giải của Mèo. Ảnh bìa và liên kết nghe nhạc đến từ Spotify, YouTube và các kênh phát hành. Lượt xem lấy từ trang từng video YouTube. Một số bài có thêm liên kết lịch sử lượt xem trên Kworb. BXH tuần và tháng sử dụng điểm tổng hợp Top50Türkiye từ Top 50 Spotify Việt Nam. Các kỳ đo và nguồn có thể xem trong trang bài hát.</p>
 <h3>Lịch diễn</h3><p>Cập nhật ngày ${lastUpdate} từ trang vé, thông báo nghệ sĩ được báo chí dẫn lại và lịch của FC. Mỗi buổi diễn có đường dẫn đối chiếu. Mèo không tự động đọc Facebook hoặc Threads. Khi thiếu giờ kết thúc, sự kiện được ẩn sau giờ bắt đầu để hạn chế báo nhầm đang diễn.</p>
 <h3>Xếp hạng và vinh danh</h3><p>Các bảng ghi rõ kỳ đo, cách tính và nguồn. Số liệu và giải thưởng được tổng hợp theo từng đợt. Ảnh bổ sung từ Social Influence Index và NhacCuaTui. Chỉ đưa vào mục Vinh danh những kết quả đã công bố.</p><h3>Phòng fan</h3><p>Fan xác nhận đăng bình luận công khai bằng tài khoản GitHub. Tên người dùng và nội dung sẽ hiện trên GitHub và tại đây. Mèo Bot trả lời theo dữ liệu của trang trên thiết bị của bạn. Câu hỏi riêng không gửi tới GitHub.</p>
 <h3>Quyền riêng tư</h3><p>Danh sách yêu thích lưu trên trình duyệt của bạn. Xóa dữ liệu trang hoặc đổi thiết bị có thể làm mất danh sách.</p>
 <div class="source">${url('https://mew08398.github.io/','Sài Gòn Đẹp Lắm')}${url('https://www.facebook.com/mew8398','Facebook')}${url('https://www.threads.com/@mew08398','Threads')}<button class="textlink" data-submit>Góp lịch diễn</button></div></div>`)
}
function suggestion(){
 showDialog(`<div class="dialog-text"><h2 id="dialogTitle">Góp lịch diễn</h2>
 <p>Gửi bài đăng công khai để Mèo đối chiếu thời gian, địa điểm và nghệ sĩ. Vui lòng bỏ qua thông tin riêng tư của fan.</p>
 <form id="tipform">
 <label for="eventName">Nghệ sĩ hoặc tên sự kiện</label><input maxlength="110" id="eventName" required placeholder="Ví dụ, Bản Tâm – Quang Hùng MasterD">
 <label for="sourceUrl">Link bài đăng Facebook hoặc Threads</label><input id="sourceUrl" type="url" maxlength="1500" required placeholder="https://www.threads.com/@.../post/..." autocomplete="off">
 <label for="when">Thời gian, địa điểm hoặc thông tin thay đổi</label><textarea id="when" maxlength="500" required placeholder="Ngày, giờ, tên sân khấu, thành phố..."></textarea>
 <p class="meta">Mèo sẽ soạn sẵn tin nhắn. Bạn chọn kênh rồi tự gửi ở bước tiếp theo.</p>
 <button class="primary" type="submit">Soạn tin nhắn</button></form><div id="message"></div></div>`);
 $('#tipform').addEventListener('submit',draftMessage);
 $('#sourceUrl').addEventListener('input',e=>e.target.setCustomValidity(''));
}
function draftMessage(ev){
 ev.preventDefault();const el=$('#sourceUrl');let u;
 try{u=new URL(el.value)}catch{}
 if(!u||u.protocol!=='https:'||u.username||u.password||!/(^|\.)(facebook\.com|fb\.watch|fb\.com|threads\.com|threads\.net)$/.test(u.hostname)||u.pathname.length<2){
 el.setCustomValidity('Hãy nhập liên kết https tới bài đăng trên Facebook hoặc Threads.');el.reportValidity();return;
 }
 const text=`Mèo ơi, mình muốn góp lịch diễn cho ${$('#eventName').value.trim()}.\n${$('#when').value.trim()}\nNguồn công khai: ${u.href}`;
 $('#message').innerHTML=`<div class="info-block"><h3>Tin nhắn đã soạn</h3><textarea class="copyText" aria-label="Bản nháp tin nhắn" readonly rows="5">${esc(text)}</textarea>
 <p class="meta">Chưa gửi. Sao chép nội dung, mở trang của Mèo và dán vào tin nhắn.</p>
 <div class="links"><button class="primary" data-copy>Sao chép</button>${url('https://www.facebook.com/mew8398',ico('Facebook')+'Facebook','contact')}${url('https://www.threads.com/@mew08398',ico('Threads')+'Threads','contact')}</div></div>`;
 $('#message').scrollIntoView({block:'nearest'});
}
function calendar(e){if(ended(e)){say('Lịch này đã kết thúc.');return}
 const utc=s=>new Date(s).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
 const safe=x=>x.replace(/\\/g,'\\\\').replace(/[,;]/g,'\\$&').replace(/\r?\n/g,'\\n');
 const fold=line=>{let count=0,out='';for(const ch of line){const bytes=new TextEncoder().encode(ch).length;if(count+bytes>74){out+='\r\n ';count=1}out+=ch;count+=bytes}return out};
 const file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Meo Sieu Quay//Fan Viet//VI','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+e.id+'@mew8398.github.io','DTSTAMP:'+utc(Date.now()),'DTSTART:'+utc(e.start+':00+07:00'),...(e.end?['DTEND:'+utc(e.end+':00+07:00')]:[]),'SUMMARY:'+safe(e.title),'DESCRIPTION:'+safe(e.artists+'\n'+e.url),'LOCATION:'+safe(e.place+', '+e.address),'URL:'+e.url,...alarm(e,safe),'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
 const obj=URL.createObjectURL(new Blob([file],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');a.href=obj;a.download='meo-'+e.id+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(obj),30000);
 say('Mở tệp .ics vừa tải để thêm vào lịch của bạn.');
}
async function copy(t){
 try{await navigator.clipboard.writeText(t);say('Đã sao chép.')}
 catch{const area=document.createElement('textarea');area.value=t;area.className='copyText';body.append(area);area.select();if(document.execCommand('copy')){area.remove();say('Đã sao chép.')}else say('Chọn và sao chép nội dung bên dưới.')}
}
async function sharePage(name){
 const link=location.origin+location.pathname+location.hash;
 if(location.protocol==='file:'){say('Mở bản trực tuyến để chia sẻ đường dẫn.');return}
 if(navigator.share){try{await navigator.share({title:name+' · Mèo Siêu Quậy',url:link});return}catch(err){if(err.name==='AbortError')return}}
 await copy(link);
}
function toggle(id){
 const on=!liked.has(id);if(on)liked.add(id);else liked.delete(id);
 let ok=true;try{localStorage.setItem('meo.favorites.v1',JSON.stringify([...liked]))}catch{ok=false}
 if(page==='yeu-thich'||(isSchedule(page)&&onlyFav))render();else updateFav();
 const b=$('[data-like-show]');if(b){b.setAttribute('aria-pressed',String(liked.has(b.dataset.likeShow)));b.innerHTML=ico('heart')+(liked.has(b.dataset.likeShow)?'Đã lưu':'Lưu')}
 say(ok?(on?'Đã thêm vào Yêu thích':'Đã bỏ khỏi Yêu thích'):'Chỉ lưu tạm trong lần mở này.');
}
let carrySearch='';
const inRoom=()=>['phong-fan','vinh-danh'].includes(page);
const isSchedule=p=>['lich-dien','bang-xep-hang'].includes(p);
function reset(){query.value='';tag=city=month=artist=sex=fee=kind=chosen='';onlyFav=todayOnly=showFilters=false}
function changePage(id){
 const old=page,carry=(isSchedule(old)||old==='kham-pha'&&!query.value.trim())&&isSchedule(id);
 page=id;if(!carry){reset();grid=false}
 if(page==='bai-hat'){
  singer=themeKey='';localOnly=older=false;songLimit=12;
  query.value=carrySearch;carrySearch='';
 }else musicTab='';
 if(goGrid){grid=true;goGrid=false}
 if(isSchedule(id)&&!chosen)chooseSuitableDay();
 carouselX=0;document.body.dataset.page=id;
 $('#community').innerHTML=inRoom()||page==='hoi-fan'?`<div class="communitytabs">${[['hoi-fan','Hội fan','people'],['vinh-danh','Vinh danh','medal'],['phong-fan','Phòng fan','chat']].map(([k,v,icon])=>`<a href="#${k}" ${page===k?'aria-current="page"':''}>${ico(icon)}${v}</a>`).join('')}</div>`:'';

 document.querySelectorAll('nav a,#fav').forEach(link=>{if(link.hash==='#'+(inRoom()?'hoi-fan':id))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
 const label=pages.find(p=>p[0]===id)?.[1]||({'vinh-danh':'Vinh danh','phong-fan':'Phòng fan'}[id]||'Yêu thích');
 const heads={'bai-hat':'Bài hát','nghe-si':'Tất cả nghệ sĩ','hoi-fan':'Cộng đồng fan','lich-dien':'Lịch diễn','yeu-thich':'Yêu thích','bang-xep-hang':'Bảng xếp hạng','vinh-danh':'Vinh danh','phong-fan':'Phòng fan'};
 topline.innerHTML=id==='kham-pha'?'':`<div><h1>${heads[id]}</h1>${id==='lich-dien'?'<button class="textlink" data-submit>'+ico('plus')+'Góp lịch</button>':id==='bang-xep-hang'?'<button class="textlink" data-jump>'+ico('trend')+'Xem BXH</button>':id==='vinh-danh'?'<button class="textlink" data-converse>'+ico('chat')+'Phòng fan</button>':''}</div>`;
 $('#hero').classList.toggle('compact',id!=='kham-pha');$('#hero').hidden=['yeu-thich','vinh-danh','phong-fan'].includes(id);
 query.placeholder=matchMedia('(max-width: 670px)').matches?(isSchedule(id)?'Tìm lịch diễn…':'Nghệ sĩ, hội fan...'):({'bang-xep-hang':'Tìm sự kiện trong lịch tháng…','hoi-fan':'Tên hội fan hoặc nghệ sĩ...','lich-dien':'Sự kiện, nghệ sĩ, địa điểm...'})[id]||'Tên nghệ sĩ, fandom, bài hát...';
 if(id==='bai-hat')query.placeholder=matchMedia('(max-width:670px)').matches?'Bài hát, ca sĩ…':'Tìm bài hát, nghệ sĩ hoặc tên hội fan…';
 document.title=(id==='kham-pha'?'Nghệ sĩ & Fan Việt':id==='bang-xep-hang'?'Bảng xếp hạng & lịch tháng':label)+' · Mèo Siêu Quậy';
 render();window.scrollTo(0,0);if(chartJump){chartJump=false;$('#charts')?.scrollIntoView({block:'start'})}
}
function route(){
 const [target,id]=location.hash.slice(1).split('/');
 if(!options.community&&target==='phong-fan'){location.replace('#hoi-fan');return}
 if(target==='bai-hat'){
  const t=bySong(id);
  if(t){if(!page)changePage('bai-hat');songDetail(t);return}
  if(modal.open)modal.close();
  musicTab=songTabs.some(([m])=>m===id)?id:'';
  if(page!=='bai-hat')changePage('bai-hat');
  else{songLimit=12;singer=themeKey='';render();window.scrollTo(0,0)}
  return
 }
 if(id&&(target==='lich-dien'?getShow(id):['nghe-si','hoi-fan'].includes(target)&&byId(id))){
 if(!page)changePage(target);
 if(target==='lich-dien')showEvent(getShow(id));else profile(byId(id),target==='hoi-fan');
 return
 }
 if(modal.open)modal.close();
 const name=pages.some(p=>p[0]===target)||['yeu-thich','vinh-danh','phong-fan'].includes(target)?target:'kham-pha';
 if(page!==name)changePage(name)
}
function dismiss(){
 if(location.hash.includes('/')&&!(page==='bai-hat'&&location.hash==='#'+musicPath()))history.replaceState(null,'','#'+(page==='bai-hat'?musicPath():page));
 modal.close()
}
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
modal.addEventListener('close',()=>{if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});previousFocus=null;body.innerHTML=''});
modal.addEventListener('click',e=>{if(e.target===modal)dismiss()});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('a,button');if(!b)return;
 const d=b.dataset;
 if('tracksearch' in d)carrySearch=query.value.trim();
 if(b.tagName==='A'&&b.hash==='#bai-hat'&&page==='bai-hat'&&!ev.metaKey&&!ev.ctrlKey){musicTab='';query.value=''}
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('#')&&!b.hash.includes('/')&&!ev.metaKey&&!ev.ctrlKey){
 if(location.hash===b.hash||(!location.hash&&b.hash==='#kham-pha')){ev.preventDefault();changePage(b.hash.slice(1))}
 }
 if('close' in d)dismiss();
 if(d.like||d.likeShow)toggle(d.like||d.likeShow);
 if(d.slide){const rail=$('.rail');rail.scrollBy({left:+d.slide*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:'smooth'})}
 if(d.query){query.value=d.query;render();query.blur()}
 if('tag' in d){tag=d.tag;render();const curr=$('.tags [aria-pressed=true]');curr?.focus({preventScroll:true});curr?.scrollIntoView({block:'nearest',inline:'nearest'})}
 if('clear' in d){reset();render();if(!$('#hero').hidden)query.focus({preventScroll:true})}
 if(d.go)location.hash=d.go;
 if('submit' in d)suggestion();
 if('info' in d)about();
 changeSongAction(b,d);handleEnhancements(b,d);moreActions(b,d);
 if(d.ics)calendar(getShow(d.ics));
 if(d.share)sharePage(d.share);
 if('copy' in d)copy($('.copyText').value);
});
query.addEventListener('input',()=>{if(page==='bai-hat')songLimit=12;if(isSchedule(page))chooseSuitableDay();render()});
$('#search').addEventListener('submit',ev=>{
 ev.preventDefault();if(!query.value.trim()&&page==='kham-pha'){location.hash='nghe-si';return}
 render();query.blur();(page==='kham-pha'?panel:content).scrollIntoView({block:'start',behavior:'smooth'});
});
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&e.target!==query&&!$('#hero').hidden){e.preventDefault();query.focus()}});

// Filters are scoped to the section where they appear.
let sex='',fee='',onlyFav=false,chosen='',rankSex='',chartKey='game',metric='buzz',showAllRanks=false;
const today=()=>clock().slice(0,10);
const monthName=m=>'Tháng '+Number(m.slice(5,7))+' · '+m.slice(0,4);
const asDay=e=>e.start.slice(0,10);
const numbers=n=>Number(n).toLocaleString('vi-VN');
const displayDate=d=>dateLabel(d).slice(0,5);
const dayName=d=>['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(d+'T12:00Z').getUTCDay()];
const isYoung=a=>+today().slice(0,4)-Number(a.birth.slice(-4))-(a.birth.slice(0,5).split('/').reverse().join('-')>today().slice(5)?1:0)<=30;
const nextShow=a=>upcoming().find(e=>hasArtist(e,a));
const nextDateLabel=a=>{const e=nextShow(a);return e?`<span class="nextBadge">${ico('cal')}${ongoing(e)?'Đang diễn':displayDate(e.start)}</span>`:''};
const shortNames=e=>{const list=e.artists.split(', ');return list.length>4?list.slice(0,3).join(', ')+' và '+(list.length-3)+' nghệ sĩ khác':e.artists};
const priceTag=e=>`<span class="cost${e.price===0?' free':''}">${e.price===0?'Miễn phí':e.price?'Từ '+numbers(e.price)+'đ':e.shared?'Kiểm tra vé':'Xem giá vé'}</span>`;
const isLikedShow=e=>liked.has(e.id)||saved().some(a=>hasArtist(e,a));
const matchPlace=e=>(!city||city===e.city)&&(!fee||(fee==='free'?e.price===0:e.price>0));
const profileFit=a=>(!sex||a.gender===sex)&&(!(city||fee)||upcoming().some(e=>matchPlace(e)&&hasArtist(e,a)));
const eligible=e=>matchPlace(e)&&(!sex||(artist?byId(artist)?.gender===sex:e.genders.includes(sex)))&&(!artist||hasArtist(e,byId(artist)))&&(!onlyFav||isLikedShow(e));
let showFilters=false,kind='',todayOnly=false,grid=false,chartJump=false,goGrid=false;
const typeOfEvent=e=>e.type||({'26898':'fan','26900':'award','26895':'festival','26871':'festival','26645':'festival'}[e.id]||'live');
const kinds=[['','Loại sự kiện'],['live','Đêm nhạc'],['festival','Đại nhạc hội'],['fan','Fancon / Fanmeeting'],['award','Lễ trao giải']];
const filterCount=()=>[sex,fee,city,artist,month,kind,onlyFav,todayOnly].filter(Boolean).length;
const hasFilter=()=>!!filterCount()||!!query.value.trim();
const agenda=()=>{
 const q=query.value.trim(),exact=exactArtist(q);
 return upcoming().filter(e=>eligible(e)&&(!kind||typeOfEvent(e)===kind)&&(!todayOnly||asDay(e)===today()||ongoing(e))&&(!q||(exact?hasArtist(e,exact):eventMatch(e,q))))
};
function noShows(){
 const what=fee==='free'?'buổi diễn miễn phí':onlyFav?'lịch đã thích':'lịch diễn';
 const where=city?' tại '+city:'';
 if(!hasFilter())return empty('Đang chờ lịch mới','Gửi Mèo bài đăng công khai của nghệ sĩ hoặc hội fan.','Góp lịch diễn','data-submit');
 return empty('Chưa có '+what+where+(todayOnly?' hôm nay':''),fee==='free'?'Mèo chỉ ghi miễn phí khi có thông báo xác nhận cho buổi diễn của nghệ sĩ.':onlyFav?'Thả tim nghệ sĩ hoặc lưu sự kiện để theo dõi tại đây.':'Thử đổi ngày, khu vực hoặc nghệ sĩ để xem lịch khác.','Xem tất cả lịch diễn','data-nofilter')
}
function filterTools(mode){
 const list=upcoming(),places=[...new Set(['TP.HCM','Hà Nội',...list.map(e=>e.city)])],months=[...new Set(list.map(e=>e.start.slice(0,7)))];
 const menu=(k,v,options,icon,text)=>choices(k,v,options,icon,text).replace('class="field"',`class="field${v?' set':''}"`);
 const names=artists.filter(a=>(!sex||sex===a.gender)&&list.some(e=>hasArtist(e,a)));
 const people=mode==='people',n=filterCount(),isGrid=mode==='month';
 const extra=[sex==='f'?'Nữ':sex?'Nam':'',city&&!['TP.HCM','Hà Nội'].includes(city)?city:'',fee==='paid'?'Có phí':'',artist?byId(artist).name:'',month?monthName(month):'',kind?kinds.find(x=>x[0]===kind)[1]:'',onlyFav?'Đã thích':'',todayOnly?'Hôm nay':''].filter(Boolean);
 return `<div class="toolrow">
 <button class="toolbtn" aria-controls="adv" aria-expanded="${showFilters}" data-filters>${ico('sliders')}Bộ lọc${n?' <b>'+n+'</b>':''}</button>
 ${quickFilters(!people&&!isGrid)}${n||query.value.trim()?'<button class="textlink clearall" data-nofilter>Bỏ lọc</button>':''}</div>
 ${!showFilters&&extra.length?'<div class="applied">'+esc(extra.join(' · '))+'</div>':''}
 <div id="adv" class="filterbox filter-${mode}" ${showFilters?'':'hidden'}>
 ${menu('sex',sex,[['','Nam / Nữ'],['m','Nam'],['f','Nữ']],'people','Giới tính nghệ sĩ')}
 ${menu('city',city,[['','Khu vực'],...places.map(x=>[x,x])],'pin','Khu vực diễn')}
 ${menu('fee',fee,[['','Giá vé'],['free','Miễn phí'],['paid','Có phí']],'ticket','Giá vé')}
 ${!people?menu('artist',artist,[['','Nghệ sĩ'],...names.map(a=>[a.id,a.name])],'mic','Nghệ sĩ biểu diễn')+menu('kind',kind,kinds,'music','Loại sự kiện'):''}
 ${!people?menu('month',month,[['','Mọi tháng'],...months.map(m=>[m,monthName(m)])],'cal','Tháng diễn'):''}
 ${!people?`<button class="followshows" aria-pressed="${onlyFav}" data-only aria-label="Chỉ xem lịch yêu thích">${ico('heart')}<span>Đã thích</span></button>${!isGrid?`<button data-fast="day" aria-pressed="${todayOnly}" class="quicktoday followshows">${ico("cal")}Hôm nay</button>`:""}`:''}</div>`
}

function pickDate(list=agenda(),start=today()){return asDay(list.find(e=>asDay(e)>=start)||list[0]||{start})}
function shiftMonth(m,delta){
 const d=new Date(m+'-01T12:00Z');d.setUTCMonth(d.getUTCMonth()+delta);return d.toISOString().slice(0,7)
}
function calendarView(){
 const list=agenda(),now=today();
 if(!chosen||chosen<now)chooseSuitableDay();
 const m=chosen.slice(0,7),first=m+'-01',offset=(new Date(first+'T12:00Z').getUTCDay()+6)%7;
 const length=new Date(Date.parse(shiftMonth(m,1)+'-01T12:00Z')-86400000).getUTCDate();
 const rows=list.filter(e=>e.start.startsWith(m)),daily=rows.filter(e=>asDay(e)===chosen);
 const next=list.find(e=>asDay(e)>chosen)||(list.length&&!daily.length?list[0]:null);
 const dayCells=Array.from({length:offset+length},(_,j)=>{
  if(j<offset)return '<span></span>';
  const n=j-offset+1,d=m+'-'+String(n).padStart(2,'0'),items=rows.filter(e=>asDay(e)===d),free=items.some(e=>e.price===0);
  return `<button type="button" data-day="${d}" ${d<now?'disabled':''} class="datecell${d===now?' today':''}${items.length?' has-date':''}" aria-pressed="${chosen===d}" ${d===now?'aria-current="date"':''} aria-label="${dayName(d)} ${dateLabel(d)}, ${items.length} sự kiện${free?', có hoạt động miễn phí':''}">${n}<span class="marks">${items.some(e=>e.price!==0)?'<i></i>':''}${free?'<i class="green"></i>':''}</span></button>`
 }).join('');
 const cards=daily.map(e=>`<a class="gig" href="#lich-dien/${e.id}">
  <time datetime="${e.start}+07:00">${e.start.slice(11)}<small>${ongoing(e)?'Đang diễn':esc(e.city)}</small></time>
  <span class="gig-copy"><strong>${esc(e.title)}</strong><span>${esc(shortNames(e))}</span><small>${ico('pin')}${esc(e.place)}</small></span>
  ${priceTag(e)}${ico('right','chev')}</a>`).join('');
 const later=next?`<button class="textlink" data-pickday="${asDay(next)}">${daily.length?'Lịch tiếp theo':'Xem lịch gần nhất'} · ${displayDate(next.start)} ${ico('right')}</button>`:'';
 return `<section class="planner" aria-label="Lịch hoạt động nghệ sĩ">
 <div class="monthsheet"><div class="monthhead">
 <button class="circle" aria-label="Tháng trước" data-move="-1" ${m<=now.slice(0,7)?'disabled':''}>${ico('left')}</button>
 <h2>${monthName(m)}</h2><button class="circle" data-move="1" aria-label="Tháng sau">${ico('right')}</button></div>
 <div class="month-grid">${['T2','T3','T4','T5','T6','T7','CN'].map(w=>' <b>'+w+'</b>').join('')}${dayCells}</div>
 <div class="legend"><span><i></i>Có vé</span><span><i class="green"></i>Miễn phí</span><button class="textlink" data-pickday="${now}">Hôm nay</button></div></div>
 <div class="dayplan"><div class="planhead"><h2 aria-live="polite">${chosen===now?'Hôm nay':dayName(chosen)}, ${displayDate(chosen)}</h2><span>${daily.length} sự kiện</span></div>
 <div class="dayevents">${cards||`<div class="blankday"><img decoding="async" loading="lazy" height="62" src="assets/049bbc6f5c3663d6.webp" width="62" alt=""><b>${onlyFav?'Chưa có lịch yêu thích':fee==='free'?'Chưa có buổi diễn miễn phí':hasFilter()?'Chưa có lịch phù hợp':'Chưa có lịch vào ngày này'}</b><span>${next?'Chọn ngày có dấu chấm trên lịch.':hasFilter()?'Thử bỏ bộ lọc để xem các lịch khác.':'Bạn có thể gửi thông báo mới cho Mèo.'}</span>${!next?(hasFilter()?'<button class="pill" data-nofilter>Bỏ bộ lọc</button>':'<button class="pill" data-submit>Góp lịch diễn</button>'):''}</div>`}</div>
 <div class="planfoot"><span>Giờ Việt Nam</span>${later||'<a class="textlink" href="#lich-dien">Lịch diễn</a>'}</div></div></section>`
}
function boardPage(){
 return `<div id="planning">${filterTools('month')}${calendarView()}</div><section id="charts" aria-label="Thứ hạng nghệ sĩ">${chartView()}</section>${notice()}`
}
function refreshCalendar(focus=''){
 const el=$('#planning');if(!el)return;
 el.innerHTML=filterTools('month')+calendarView();
 if(focus)el.querySelector(focus)?.focus({preventScroll:true});
}
function refilter(name=''){
 if(sex&&artist&&byId(artist)?.gender!==sex)artist='';
 if(isSchedule(page))chooseSuitableDay();
 if(page==='bang-xep-hang'){
  refreshCalendar();
 }else render();
 if(name)document.querySelector('select[name="'+name+'"]')?.focus({preventScroll:true});
}
document.addEventListener('change',e=>{
 const t=e.target;if(!t.closest('.filterbox'))return;
 if(t.name==='month'){month=t.value;todayOnly=false}if(t.name==='kind')kind=t.value;
 if(t.name==='city')city=t.value;
 if(t.name==='artist')artist=t.value;
 if(t.name==='fee')fee=t.value;
 if(t.name==='sex')sex=t.value;
 refilter(t.name)
});

const bsiLink='https://www.buzzmetrics.com/bai-viet-bsi/bsi-top10-11-2026',siiLink='https://socialinfluence.vn/bang-xep-hang/';
const formatSii='26/12/2026 – 01/01/2027 · 21:08';
const groups={
 social:{label:'Mạng xã hội',icon:'trend',sorts:{buzz:'Lượt thảo luận',bsi:'Điểm BSI'},origin:'Buzzmetrics',link:bsiLink,period:'01 – 30/11/2026',note:'So sánh 10 gương mặt trong BSI Top10 Influencers trên mạng xã hội và báo điện tử. Chọn điểm BSI để xem mức thay đổi thứ hạng so với tháng 10.'},
 game:{label:'Gameshow',icon:'mic',sorts:{buzz:'Lượt thảo luận',engagement:'Tương tác',sii:'Điểm SII'},period:formatSii,origin:'Social Influence Index',link:siiLink+'nhan-vat',note:'10 gương mặt dẫn đầu theo chỉ số đã chọn trong bảng Nhân vật của các chương trình giải trí. Giữ tên nhân vật sân khấu theo nguồn.'},
 tv:{label:'Chương trình',icon:'tv',sorts:{sii:'Điểm SII',buzz:'Lượt thảo luận',engagement:'Tương tác'},period:formatSii,origin:'Social Influence Index',link:siiLink+'chuong-trinh',note:'10 chương trình đứng đầu theo điểm SII. Điểm SII trên thang 100 phản ánh độ lan truyền, nguồn đăng, bài viết, bình luận và cảm xúc.'},
 music:{label:'Nhạc số',icon:'music',sorts:{plays:'Lượt nghe'},period:'30/12/2026',origin:'Spotify Việt Nam · Kworb',link:'https://kworb.net/spotify/country/vn_daily.html',note:'Trong danh bạ của Mèo, cộng lượt nghe các bài có tên từng nghệ sĩ trong Top 200 Spotify Việt Nam. Mỗi người góp giọng được tính đủ lượt của bài chung.'},
 stage:{label:'Sân khấu',icon:'ticket',sorts:{count:'Sự kiện'},origin:'Lịch của Mèo',note:'Đếm từng sự kiện công khai đang diễn ra và sắp tới có tên nghệ sĩ trong danh bạ. Số lượng thay đổi theo lịch, các nghệ sĩ bằng số sự kiện cùng hạng.'}
};
function pickChart(k){chartKey=k;metric=Object.keys(groups[k].sorts)[0];showAllRanks=false}
function ranked(k=chartKey,sort=metric){
 let list;
 if(k==='social')list=charts.bsi.map(([key,bsi,buzz,last],i)=>({key,bsi,buzz,last,index:i+1,...(byId(key)||{name:i===4?'Trấn Thành':'Ninh Dương Lan Ngọc',gender:i===4?'m':'f'})}));
 if(k==='music')list=charts.music.map(x=>({...byId(x.key),...x}));
 if(k==='game'||k==='tv')list=[...charts[k]];
 if(k==='stage')list=artists.map(a=>({...a,key:a.id,count:upcoming().filter(e=>hasArtist(e,a)).length})).filter(x=>x.count);
 list.sort((a,b)=>b[sort]-a[sort]);
 let pos=1;
 return list.slice(0,10).concat(k==='stage'||k==='music'?list.slice(10):[]).map((a,i)=>{
  if(i&&a[sort]!==list[i-1][sort])pos=i+1;
  return {...a,position:pos}
 })
}
function rankDesc(r){
 if(chartKey==='stage'){let e=nextShow(r);return e?displayDate(e.start)+' · '+e.city:''}
 if(chartKey==='music')return r.songs.length+' bài · '+r.songs[0][1];
 if(chartKey==='social')return metric==='bsi'?(!r.last?'Vào Top 10':r.last===r.index?'Giữ hạng':(r.last>r.index?'↑ Tăng ':'↓ Giảm ')+Math.abs(r.last-r.index)+' hạng'):(r.fan||'Top 10 BSI');
 return metric==='buzz'?numbers(r.engagement)+' tương tác':numbers(r.buzz)+' thảo luận'
}
function chartView(){
 const g=groups[chartKey],all=ranked(),list=all.filter(r=>chartKey==='tv'||!rankSex||r.gender===rankSex);
 const tabs=Object.entries(groups).map(([k,x])=>`<button data-chart="${k}" aria-pressed="${k===chartKey}">${ico(x.icon)}${x.label}</button>`).join('');
 const best=list.filter(r=>r.position<=3).slice(0,3),start=best.length===3?3:0;
 const items=list.slice(start,showAllRanks?100:5).map(r=>`<button class="rankrow r${r.position}" data-rank="${r.key}">
 <span class="rankno">${r.position}</span><img decoding="async" loading="lazy" width="96" height="96" src="${img({id:r.key})}" alt="">
 <span class="rankabout"><b>${esc(r.name)}</b><small>${esc(rankDesc(r))}</small></span>
 <span class="rbar"><i style="width:${100*r[metric]/all[0][metric]}%"></i></span>
 <span class="rvalue"><b>${numbers(r[metric])}</b><small>${g.sorts[metric]}</small></span>${ico('right','chev')}</button>`).join('');
 return `<div class="boardhead"><h2>${ico('cup','art')}Xu hướng nổi bật</h2><small>${g.period||'Từ '+dateLabel(today())}</small></div>
 <div class="chartnav">${tabs}<a class="textlink songRoute" href="#bai-hat/tuan">BXH bài hát ${ico('right')}</a></div>
 <div class="creditbar">${g.link?url(g.link,g.origin+ico('external'),'textlink'):'<a href="#lich-dien">Lịch của Mèo</a>'}<span>${g.sorts[metric]} · ${g.label}</span></div>
 <div class="chartframe">
 <div class="ranktools"><div class="metric">${Object.entries(g.sorts).map(([k,v])=>`<button data-metric="${k}" aria-pressed="${k===metric}">${v}</button>`).join('')}</div>
 ${chartKey==='tv'?'':`<div class="bysex">${[['','Tất cả'],['m','Nam'],['f','Nữ']].map(([k,v])=>`<button data-rsex="${k}" aria-pressed="${k===rankSex}">${v}</button>`).join('')}</div>`}</div>
 <div class="rankbody" aria-live="polite">${(start?podium(best):"")+items||'<p class="nodata">Chưa có nghệ sĩ phù hợp với bộ lọc này.</p>'}</div>
 ${list.length>5?`<button data-allranks class="textlink expand">${showAllRanks?'Thu gọn':'Xem đủ '+list.length+' hạng'}${ico('down')}</button>`:''}
 <div id="comparison">${compareView(all)}</div></div><div class="citation"><p>${g.note} ${g.link?url(g.link,g.origin+' '+ico('external'),'textlink'):'<a href="#lich-dien" class="textlink">Xem lịch diễn</a>'} ${metric==='bsi'?url(bsiLink.replace('10-11-','10-10-'),'Kỳ trước','textlink'):''}</p></div>`
}
function explainRank(key){
 const r=ranked().find(x=>x.key===key);if(!r)return;
 const g=groups[chartKey],dates=upcoming().filter(e=>!['tv','game'].includes(chartKey)?hasArtist(e,r):chartKey==='game'&&['Duy Khánh','Bùi Công Nam'].includes(r.name)&&hasArtist(e,r));
 showDialog(`<div class="dialog-text"><div class="rankintro"><img decoding="async" loading="lazy" width="96" height="96" src="${img({id:key})}" alt=""><div><strong>#${r.position} · ${g.label}</strong><h2 id="dialogTitle">${esc(r.name)}</h2></div></div>
 <p>${g.period||'Từ '+dateLabel(today())}</p><div class="values">${Object.entries(g.sorts).map(([k,v])=>`<div><b>${numbers(r[k])}</b><small>${v}</small></div>`).join('')}</div>
 ${byId(key)?`<div class="links"><a class="pill" href="#nghe-si/${key}">Hồ sơ</a><a class="pill" href="#hoi-fan/${key}">${esc(byId(key).fan)}</a>${heart(byId(key),'pill')}</div>`:''}
 ${r.songs?'<h3>Bài trong Top 200</h3><div class="tracks">'+r.songs.map(([n,s,id])=>url('https://open.spotify.com/track/'+id,esc(s)+' · '+numbers(n))).join('')+'</div>':''}
 ${dates.length?'<h3>Gặp trên sân khấu</h3>'+showList(dates):''}
 <div class="info-block"><p>${g.note}</p>${g.link?url(g.link,g.origin+' '+ico('external'),'textlink'):''}</div>
 <h3>Tìm bài đăng</h3>${findSocial(r.name)}</div>`);updateFav()
}
function moreActions(b,d){
 if('jump' in d)$('#charts')?.scrollIntoView({block:'start'});
 if('only' in d){onlyFav=!onlyFav;refilter()}
 if('nofilter' in d){reset();refilter()}
 if(d.day||d.pickday||d.move){
  todayOnly=false;if(d.move){const m=shiftMonth(chosen.slice(0,7),Number(d.move));const list=agenda().filter(e=>e.start.startsWith(m));chosen=list.length?asDay(list[0]):m===today().slice(0,7)?today():m+'-01'}
  else chosen=d.day||d.pickday;
  if(month)month=chosen.slice(0,7);refreshCalendar(d.move?'[data-move="'+d.move+'"]':'[data-day="'+chosen+'"]');
  if(!d.move&&matchMedia('(max-width:760px)').matches&&$('.planhead').getBoundingClientRect().bottom>innerHeight-110)$('.dayplan').scrollIntoView({block:'start',behavior:'smooth'});
 }
 if(d.chart||d.metric||'rsex' in d||'allranks' in d){
  if(d.chart)pickChart(d.chart);
  if(d.metric)metric=d.metric;
  if('rsex' in d)rankSex=d.rsex;
  showAllRanks='allranks' in d?!showAllRanks:false;
  $('#charts').innerHTML=chartView();
  const s=d.chart?'[data-chart="'+chartKey+'"]':d.metric?'[data-metric="'+metric+'"]':'rsex' in d?'[data-rsex="'+rankSex+'"]':'[data-allranks]';
  $(s)?.focus({preventScroll:true});if('allranks' in d&&!showAllRanks)$('#charts').scrollIntoView({block:'start'});
 }
 if(d.rank)explainRank(d.rank);
 if(inRoom())honorAction(b,d);
}




let awardType='',awardName='',draft='',chatMode='bot',convo=[],messages=[],chatState='',lastFetch=0;
const thread='https://github.com/mew8398/mew8398.github.io/issues/1';
const botMark=()=>'<img decoding="async" loading="lazy" src="assets/049bbc6f5c3663d6.webp" alt="" width="36" height="36">';
function winning(){
 const filter=wins.filter(x=>(!awardType||x.aw===awardType)&&match(x.name+' '+x.aw+' '+x.win,awardName));
 return awardTally(filter.length)+(filter.map((x,i)=>{
  const ref=winSources[x.src],person=byId(x.key),pic=person||['hoang-thuy-linh','dan-truong'].includes(x.key);
  const name=person?`<a href="#${x.key==='soobin'?'hoi-fan':'nghe-si'}/${x.key}">${x.name} ${ico('right')}</a>`:x.name;
  return `<article class="winner${i===0?' spotlight':''}"><span class="wphoto">${pic?`<img decoding="async" loading="lazy" width="96" height="96" src="${img({id:x.key})}" alt="">`:ico('cup')}${ico('medal','ribbon')}</span><div><small>${x.aw} · ${x.date}</small><h3>${name}</h3><p>${x.win}</p><div class="winlinks">${url(ref[1],ref[0]+ico('external'))}<button data-talk="${x.name}">${ico('chat')}Hỏi Mèo</button></div></div></article>`
 }).join('')||'<p class="nodata">Chưa tìm thấy kết quả. Thử đổi tên hoặc chọn tất cả giải.</p>')
}
function honorPage(){
 return `<div class="hall"><div class="honors" ${page==='phong-fan'?'hidden':''}>

 <div class="wtools"><input id="awardsearch" type="search" placeholder="Tìm người, giải thưởng…" aria-label="Tìm người, giải thưởng" value="${esc(awardName)}">${choices('prize',awardType,[['','Tất cả giải'],...Array.from(new Set(wins.map(x=>x.aw)),v=>[v,v])],'medal','Chọn giải thưởng')}</div>
 <div id="results">${winning()}</div></div>
 <aside id="room"><div class="roomtitle">${botMark()}<div><h2>Phòng fan</h2><small>Trò chuyện cùng Mèo Siêu Quậy</small></div></div>
 <div class="roomtabs"><button data-room="bot" aria-pressed="${chatMode==='bot'}">Hỏi Mèo Bot</button><button data-room="fan" aria-pressed="${chatMode==='fan'}">Bình luận</button></div>
 <div id="log" aria-live="polite"></div><div id="compose"></div></aside></div>`
}
const question=t=>/[?？]/.test(t)||/(^|\s)(ai|lúc nào|khi nào|khi nao|ở đâu|o dau|bao giờ|bao gio|bao nhiêu|bao nhieu|thế nào|như nào|gì|gi|mấy|ngày nào|có không|đâu|không|cho hỏi|là ai)(\s|[!.,]|$)/i.test(t);
const words=v=>String(v||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const ageOf=a=>+today().slice(0,4)-Number(a.birth.slice(-4))-(a.birth.slice(0,5).split('/').reverse().join('-')>today().slice(5)?1:0);
function answer(q){
 const n=' '+words(q)+' ',has=(...terms)=>terms.some(t=>t&&n.includes(' '+words(t)+' '));
 const noData=['Mèo chưa đủ thông tin để trả lời. Bạn thử nhập nghệ danh đầy đủ hoặc tên sự kiện nhé.','#nghe-si'];
 const byName=artists.flatMap(a=>[a.name,a.fullname,a.id,a.fan,...({'son-tung-mtp':['Sơn Tùng','MTP'],'hieuthuhai':['Hiếu thứ hai','Hiếu thứ 2'],'quang-hung-masterd':['Quang Hùng'],'phuong-my-chi':['Chị Bảy']}[a.id]||[])].map(t=>[a,t])).filter(([a,t])=>has(t)).sort((x,y)=>y[1].length-x[1].length);
 const a=byName[0]?.[0],prize=wins.find(x=>has(x.name));
 const namedEvent=upcoming().find(e=>has(e.title)||e.title.includes(' · ')&&e.title.split(' · ').some(t=>has(t)));
 const other=[...new Set([...events.flatMap(showNames),...charts.game.map(x=>x.name),...charts.tv.map(x=>x.name)])].filter(t=>words(t).length>2&&has(t)).sort((x,y)=>y.length-x.length)[0];
 const who=a?.name||prize?.name||(namedEvent&&(has(namedEvent.title)||other==='Sao Nhập Ngũ')?'':other),profileLink=a?'#nghe-si/'+a.id:'#nghe-si';
 if(!has('diễn','lịch','gameshow','sinh nhật','đạt giải','vé','giải thưởng','lịch trình')){
 const musicAnswer=songAnswer(q,has,a);if(musicAnswer)return musicAnswer
 }
 const winQuery=has('giải','giải thưởng','đoạt','vinh danh','danh hiệu','quán quân','WeYoung','Asia Top','Tinh hà','thắng','thành tích','thành tựu')&&!has('giá vé');
 if(winQuery){
  const matches=wins.filter(x=>(a?x.key===a.id:who?x.name===who:true)&&(!has('WeYoung')||x.aw==='WeYoung Awards')&&(!has('Asia Top')||x.src===2)&&(!has('Tinh hà','quán quân')||x.src===3));
  if(who&&matches.length)return [matches.map(x=>x.name+' · '+x.aw+' ('+x.date+') — '+x.win+'.').join('\n'),winSources[matches[0].src][1]];
  if(a&&has('thành tựu','thành tích'))return [a.name+' · '+a.hits.join(' '),profileLink];
  if(who)return ['Mèo chưa có kết quả trao giải phù hợp của '+who+' trong mục Vinh danh.','#vinh-danh'];
  if(has('hội fan','fandom','fc')&&!has('asia top','quán quân'))return ['Hội fan KINGDOM của SOOBIN nhận Best Fandom Forever tại WeYoung Awards 2026.','#hoi-fan/soobin'];
  if(has('ai','những','danh sách','mới nhất','vinh danh','weyoung','tinh hà','asia top')&&matches.length)return [matches.slice(0,5).map(x=>x.name+' · '+x.aw+' · '+x.win).join('\n'),'#vinh-danh'];
  return ['Mèo chưa tìm thấy giải phù hợp. Bạn thử ghi rõ nghệ sĩ và tên giải nhé.','#vinh-danh']
 }
 if(a&&has('sinh','tuổi','birthday'))return [a.name+' sinh ngày '+a.birth+', hiện '+ageOf(a)+' tuổi.',profileLink];
 if(a&&has('tên thật','họ tên','họ và tên','tên khai sinh'))return [a.name+' tên thật là '+a.fullname+'.',profileLink];
 if(a&&has('bài','ca khúc','nhạc hay','hit','bài hát'))return [a.name+' · '+(hits[a.id]||[]).slice(0,3).join(', ')+'.',profileLink];
 if(a&&has('hội fan','fandom','fc','fanclub','fan tên','tên fan','fan của','cộng đồng'))return [a.fcMissing?'Chưa xác minh tên hội fan của '+a.name+'.':('Hội fan của '+a.name+' là '+a.fan+'. '+a.desc),'#hoi-fan/'+a.id];
 if(a&&has('facebook','instagram','youtube','tiktok','threads','tài khoản','trang cá nhân')){
  const key=Object.keys(a.links).find(t=>has(t));
  return key?[key+' của '+a.name+'.',a.links[key]]:['Các kênh đã có trong hồ sơ '+a.name+' gồm '+Object.keys(a.links).join(', ')+'.',profileLink]
 }
 if(has('top','xếp hạng','thảo luận','nhắc nhiều','nhắc đến','gameshow','nhạc số','spotify','bxh','hạng','xu hướng','bsi','sii')){
  const k=has('spotify','nhạc số','lượt nghe')?'music':has('chương trình')?'tv':has('mạng xã hội','bsi','buzzmetrics')?'social':has('sân khấu')?'stage':'game';
  const g=groups[k],m=Object.keys(g.sorts).find(x=>has(g.sorts[x])||['bsi','sii'].includes(x)&&has(x))||Object.keys(g.sorts)[0],list=ranked(k,m);
  const best=who?list.find(x=>norm(x.name)===norm(who)):has('ai','top','nào','xu hướng','nhắc nhiều')?list[0]:null;
  return [best?g.label+' · '+(g.period||'Từ '+dateLabel(today()))+' — '+best.name+' hạng '+best.position+' với '+numbers(best[m])+' '+g.sorts[m].toLowerCase()+'.':'Mèo chưa tìm thấy thứ hạng phù hợp trong bảng '+g.label+'.',best&&g.link||'#bang-xep-hang']
 }
 const dt=q.match(/(?:^|\s)(\d{1,2})[./-](\d{1,2})(?:[./-](\d{4}))?/);
 const d=dt?(dt[3]||today().slice(0,4))+'-'+dt[2].padStart(2,'0')+'-'+dt[1].padStart(2,'0'):has('hôm nay','tối nay')?today():(has('ngày mai','tối mai')||has('mai')&&!namedEvent)?new Date(Date.parse(today())+86400000).toISOString().slice(0,10):'';
 const loc=has('hà nội','hn')?'Hà Nội':has('hcm','tphcm','hồ chí minh','sài gòn')?'TP.HCM':upcoming().find(e=>has(e.city))?.city;
 if(d||loc||namedEvent||has('lịch','diễn','show','ở đâu','lúc nào','bao giờ','khi nào','mấy giờ','miễn phí','free','concert','fancon','fanmeeting','gặp')||/(\s|^)(vé|ve)(\s|$|[?.,!])/iu.test(q)){
  const free=has('miễn phí','free');
  if(!who&&!namedEvent&&words(q).replace(/\b(?:ai|cac|duoc|co|nghe|si|ca|cho|minh|biet|meo|xem|tim|giup|ban|lich|bieu|dien|trinh|show|o|dau|tai|tren|san|khau|mien|phi|free|ve|bao|nhieu|gia|con|nao|su|kien|sao|nay|luc|gio|hom|khi|ngay|mai|toi|ha|noi|hn|tp|tphcm|hcm|ho|chi|sai|gon|phu|tho|vinh|long|concert|fancon|fanmeeting|khong|gi|moi|nhat|sap|di|ra|gan|qua|cua|va|nhung|dang|se|thang|nam|tuan|\d+)\b/g,'').trim())return noData;
  const items=upcoming().filter(e=>(!namedEvent||namedEvent.id===e.id)&&(!who||hasArtist(e,{name:who}))&&(!d||asDay(e)===d)&&(!free||e.price===0)&&(!loc||e.city===loc)&&(!has('fancon','fanmeeting')||typeOfEvent(e)==='fan'));
  if(!items.length)return ['Mèo chưa có lịch diễn '+(free?'miễn phí ':'')+(who?'của '+who+' ':'')+(loc?'tại '+loc+' ':'')+(d?'ngày '+dateLabel(d)+' ':'')+'được xác nhận.',profileLink&&a?profileLink:'#lich-dien'];
  return [items.slice(0,3).map(e=>e.start.slice(11)+' ngày '+displayDate(e.start)+' · '+e.title+' tại '+e.place+', '+e.city+(e.price?' · vé từ '+numbers(e.price)+'đ':e.price===0?' · miễn phí':' · xem giá vé')).join('\n'),'#lich-dien/'+items[0].id]
 }
 if(a)return [a.name+' · '+a.fullname+' · '+a.birth+'. '+(a.fcMissing?'':'Hội fan '+a.fan+'. ')+a.hits[0],profileLink];
 const song=artists.find(x=>(hits[x.id]||[]).some(t=>t.length>4&&has(t)));
 if(song)return ['Bạn có thể nghe ca khúc này trên kênh của '+song.name+'.','#nghe-si/'+song.id];
 return noData
}

function bubble(t,who='Mèo Bot',cl='',link=''){
 const action=link?(link.startsWith('#')?`<a class="textlink" href="${esc(link)}">Xem chi tiết</a>`:url(link,'Xem nguồn','textlink')):'';
 return `<div class="bubble ${cl}"><b>${esc(who)}</b><p>${esc(t)}</p>${action}</div>`
}
const robotReply=q=>{const [s,u]=answer(q);return bubble(s,'Mèo Bot · tự động','robot',u)};
function drawMessages(){
 const log=$('#log');if(!log)return;
 if(chatMode==='bot')log.innerHTML=bubble('Chào bạn! Mèo tra giúp giải thưởng, lịch diễn, hội fan và sinh nhật. Bạn muốn hỏi về ai?')+convo.slice(-16).map(q=>bubble(q,'Bạn','mine')+robotReply(q)).join('');
 else log.innerHTML=messages.map(c=>bubble(c.body,c.author,'public')+(question(c.body)?robotReply(c.body):'')).join('')+(chatState?`<p class="chatstate">${esc(chatState)}</p>`:'');
 log.scrollTop=log.scrollHeight
}
function ask(q){
 if(!q.trim())return;convo.push(q.trim().slice(0,260));chatMode='bot';connectRoom();$('#asktext')?.focus({preventScroll:true})
}
async function loadComments(force=false){
 if(!options.community)return;
 if(!force&&Date.now()-lastFetch<90000)return;
 lastFetch=Date.now();chatState='Đang tải bình luận…';drawMessages();
 const endpoint='https://api.github.com/repos/mew8398/mew8398.github.io/issues/1/comments?per_page=100';
 try{
  const read=async u=>{let r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(8500)});if(!r.ok)throw Error();return r};
  let r=await read(endpoint);
  const last=(r.headers.get('link')||'').match(/<([^>]+)>; rel="last"/);
  if(last&&last[1].startsWith('https://api.github.com/repos/mew8398/mew8398.github.io/issues/1/comments?'))r=await read(last[1]);
  messages=(await r.json()).slice(-35).map(c=>({body:String(c.body||'').slice(0,900),author:'@'+(c.user?.login||'fan')+' · '+new Date(c.created_at).toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})}));
  chatState=messages.length?'':'Chưa có bình luận. Hãy gửi lời chúc đầu tiên cho nghệ sĩ bạn yêu thích!'
 }catch{chatState='Chưa tải được bình luận. Bạn có thể đọc và viết trực tiếp trên GitHub.'}
 if(chatMode==='fan')drawMessages()
}
function connectRoom(){
 if(!options.community)return;
 if(!$('#room'))return;
 document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.room===chatMode));
 drawMessages();
 $('#compose').innerHTML=chatMode==='bot'?`<div class="prompts"><button data-ask="CONGB đạt giải gì?">CONGB đạt giải gì?</button><button data-ask="Lịch diễn ở TP.HCM?">Lịch TP.HCM</button><button data-ask="Bài nào đứng đầu BXH tuần?">Top bài hát</button><button data-ask="Ai được nhắc nhiều ở gameshow?">Top gameshow</button></div><form id="askform"><input id="asktext" maxlength="260" placeholder="Hỏi Mèo về nghệ sĩ…" aria-label="Câu hỏi riêng cho Mèo" required><button aria-label="Gửi câu hỏi">${ico('send')}</button></form><small>Câu hỏi riêng · Trả lời từ dữ liệu của trang</small>`:
 `<div class="roomhelp">Mở GitHub, đăng nhập và gửi bình luận ở cuối trang. Tên tài khoản và nội dung sẽ hiển thị công khai ở cả hai nơi.</div>${url(thread+'#new_comment_field',ico('chat')+'Bình luận qua GitHub'+ico('external'),'primary')}<button data-refresh class="textlink">Tải lại bình luận</button><small>Mèo Bot tự trả lời câu hỏi tại đây.</small>`;
 if(chatMode==='fan')loadComments()
}
function honorAction(b,d){
 if('converse' in d||d.talk){$('#room').scrollIntoView({block:'start'});if(d.talk)ask(d.talk+' đạt giải gì?')}
 if(d.room){chatMode=d.room;connectRoom()}
 if('refresh' in d)loadComments(true);
 if(d.ask)ask(d.ask)
}
document.addEventListener('submit',e=>{if(e.target.id==='askform'){e.preventDefault();ask($('#asktext').value)}});
document.addEventListener('input',e=>{if(e.target.id==='awardsearch'){awardName=e.target.value;$('#results').innerHTML=winning()}});
document.addEventListener('change',e=>{if(e.target.name==='prize'){awardType=e.target.value;$('#results').innerHTML=winning()}});
window.addEventListener('focus',()=>{if(inRoom()&&chatMode==='fan'&&Date.now()-lastFetch>5500)loadComments(true)});
setInterval(()=>{if(!document.hidden&&inRoom()&&chatMode==='fan')loadComments()},95000);


const leftMinutes=e=>Math.round((Date.parse(e.start+':00+07:00')-Date.parse(clock()+':00+07:00'))/60000);
function alarm(e,safe){
 const n=leftMinutes(e);
 return n>60?['BEGIN:VALARM',n>1440?'TRIGGER:-P1D':'TRIGGER:-PT1H','ACTION:DISPLAY','DESCRIPTION:'+safe(e.title+' · '+e.place),'END:VALARM']:[]
}
function reminderText(e){
 const n=leftMinutes(e);
 return 'Mở tệp .ics để lưu lịch.'+(n>60?' Tệp có nhắc trước '+(n>1440?'24 giờ':'1 giờ')+'. Kiểm tra thông báo trong ứng dụng lịch.':'')
}
function timeUntil(e){
 const m=leftMinutes(e);
 if(m<=0)return e.end?'Đang diễn ra':'Đến giờ bắt đầu';
 const d=Math.floor(m/1440),h=Math.floor(m%1440/60);
 return 'Còn '+[d?d+' ngày':'',h?h+' giờ':'',!d&&m%60?m%60+' phút':''].filter(Boolean).join(' ')
}
function tickCountdown(){
 const el=$('[data-count]');if(!el)return;const e=getShow(el.dataset.count);if(e)el.textContent=timeUntil(e)
}
function sideNote(e){
 const side=events.find(x=>x.festival&&!ended(x));
 return e.id==='26895'&&side?`<div class="info-block"><h3>Hoạt động bên lề</h3><p>Trình diễn võ đặc công lúc 10:00 – 10:30 ngày 02/01 tại khu Festival ngoài sân Mỹ Đình. Vào xem miễn phí. Buổi diễn của các ca sĩ buổi tối cần vé riêng.</p>${url(side.url,'Báo Nhân Dân','textlink')}</div>`:''
}
async function makeCard(a,b){
 b.disabled=true;
 try{
  await document.fonts.ready;
  const photo=new Image();photo.src=img(a);await photo.decode();
  const canvas=document.createElement('canvas');canvas.width=900;canvas.height=1125;
  const c=canvas.getContext('2d');
  const draw=(s,x,y,size,col='#301e24',font='"Be Vietnam Pro"',w=770)=>{
   c.fillStyle=col;c.font='700 '+size+'px '+font;c.fillText(s,x,y,w)
  };
  c.fillStyle='#fff3d9';c.fillRect(0,0,900,1125);
  draw('Mèo Siêu Quậy',56,78,46,'#ba271e','Fraunces');draw('NGHỆ SĨ VIỆT',616,73,27,'#7a4e34');
  c.save();c.beginPath();c.roundRect(50,116,800,640,44);c.clip();
  const r=Math.max(800/photo.width,640/photo.height),w=photo.width*r,h=photo.height*r;
  c.drawImage(photo,50+(800-w)/2,116+(640-h)*.28,w,h);
  const fade=c.createLinearGradient(0,450,0,756);fade.addColorStop(0,'#06010400');fade.addColorStop(1,'#13050bf7');
  c.fillStyle=fade;c.fillRect(50,450,800,306);draw(a.name,87,646,72,'#fff','Fraunces',722);
  draw(a.fullname+'   ·   '+a.birth,88,707,30,'#fff3d9');c.restore();
  draw(a.fcMissing?a.job:'Hội fan  ·  '+a.fan,60,832,38,'#b02017');
  const e=nextShow(a);
  draw(e?e.title:(hits[a.id]||[]).slice(0,2).join('   ·   ')||a.job,60,909,38);
  draw(e?dateLabel(e.start)+'   ·   '+e.start.slice(11)+'   ·   '+e.city:'Khám phá hồ sơ và theo dõi lịch diễn',60,964,29,'#674e45');
  c.fillStyle='#ac221d';c.fillRect(0,1019,900,106);draw('mew8398.github.io',58,1087,36,'#fff');draw('MÈO SIÊU QUẬY',586,1084,26,'#fff1c8');
  const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
  const file=new File([blob],'meo-'+a.id+'.png',{type:'image/png'});
  if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:a.name+' · Mèo Siêu Quậy'});return}catch(err){if(err.name==='AbortError')return}
  }
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=file.name;
  b.after(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);say('Đã tạo thẻ PNG để bạn chia sẻ.');
 }catch(err){say('Chưa tạo được thẻ. Bạn có thể chia sẻ liên kết hồ sơ.')}finally{b.disabled=false}
}
let pairOpen=false,pair=['',''];
function podium(list){
 return `<div class="podium">${list.map((r,i)=>`<button data-rank="${r.key}" class="pod top${r.position}"><div class="medallion"><img decoding="async" loading="lazy" width="96" height="96" alt="" src="${img({id:r.key})}"><i>${r.position}</i></div><b>${esc(r.name)}</b><span>${numbers(r[metric])}</span><small>${groups[chartKey].sorts[metric]}</small>${metric==='bsi'?'<small>'+esc(rankDesc(r))+'</small>':''}</button>`).join('')}</div>`
}
function compareView(all){
 if(all.length<2)return '';
 const label=chartKey==='tv'?'chương trình':'nghệ sĩ';
 const start=`<button class="textlink pairtoggle" data-compare aria-expanded="${pairOpen}">${ico('sliders')}So sánh hai ${label}${ico('down')}</button>`;
 if(!pairOpen)return start;
 let duo=pair.map(k=>all.find(x=>x.key===k));
 if(!duo[0])duo[0]=all[0];
 if(!duo[1]||duo[1]===duo[0])duo[1]=all.find(x=>x!==duo[0]);
 pair=duo.map(x=>x.key);
 const g=groups[chartKey];
 return start+`<div class="duo"><div class="picktwo">${duo.map((r,i)=>choices('pair'+i,r.key,all.filter(x=>x!==duo[1-i]).map(x=>[x.key,x.name]),chartKey==='tv'?'tv':'mic','Chọn '+label+' thứ '+(i+1))).join('')}</div>
 <div class="twometrics" aria-live="polite">${Object.entries(g.sorts).map(([k,title])=>{
  const x=duo[0][k],y=duo[1][k],top=Math.max(x,y,1);
  return `<div><b>${numbers(x)}</b><span>${title}</span><b>${numbers(y)}</b></div><div class="barmatch"><i style="width:${100*x/top}%"></i><i style="width:${100*y/top}%"></i></div>`
 }).join('')}</div><small>${g.origin} · ${g.period||'Từ '+dateLabel(today())}</small></div>`
}
document.addEventListener('change',e=>{
 const field=e.target;if(!['pair0','pair1'].includes(field.name))return;
 pair[Number(field.name.slice(-1))]=field.value;
 $('#comparison').innerHTML=compareView(ranked());$('#comparison select[name="'+field.name+'"]')?.focus({preventScroll:true})
});

const songKeys=new Map(librarySongs.map(t=>[t.id,t]));
const bySong=key=>songKeys.get(key);
const songLink=t=>'#bai-hat/'+t.id;
const songURL=t=>'https://www.youtube.com/watch?v='+t.yt;
const songPhoto=t=>img({id:t.cover});
const spotifyURL=t=>'https://open.spotify.com/track/'+t.spotify;
const videoSource=t=>'https://kworb.net/youtube/video/'+t.yt+'.html';
const songFavId=t=>'song:'+t.id;
const songsOf=id=>librarySongs.filter(t=>t.people.includes(id));
const songThumb=(t,cls='')=>`<img decoding="async" width="96" height="96" class="songpic ${cls}" loading="lazy" src="${songPhoto(t)}" alt="">`;
const songTabs=[['','Tất cả','music'],['tuan','BXH tuần','trend'],['thang','BXH tháng','cup'],['luot-xem','Lượt xem','views'],['moi','Mới ra mắt','spark']];

const songChartURL='https://top50turkiye.com/country/vn/';
const vietnameseTrack=t=>!['seven','love-is-blind'].includes(t.id);
const chartWindow='02/12/2026 – 02/01/2027';
let localOnly=false,older=false;
const viewOrder=librarySongs.filter(t=>t.views).sort((a,b)=>b.views-a.views);
const launchOrder=librarySongs.filter(t=>t.published).sort((a,b)=>b.published.localeCompare(a.published));
const songRank=k=>librarySongs.filter(t=>t[k]&&t[k][0]<=10).sort((a,b)=>a[k][0]-b[k][0]);
const leaders=[songRank('week')[0],songRank('mon')[0],launchOrder[0]];
const albumThemes=[...new Set(librarySongs.map(s=>s.topic))].sort((a,b)=>a.localeCompare(b,'vi'));
let musicTab='',singer='',themeKey='',songLimit=12;
const musicPath=()=>musicTab?'bai-hat/'+musicTab:'bai-hat';
const songFit=(t,q)=>{
 const act=exactArtist(q);
 if(act)return t.people.includes(act.id);
 const corpus=[t.title,t.act,t.topic,t.credit||'',...t.people.flatMap(k=>[byId(k).fan,byId(k).fullname])].join(' ');
 return !q||match(corpus,q)||words(q).split(' ').every(w=>words(corpus).split(' ').some(s=>s.startsWith(w)))
};
function albumTiles(){
 return `<div class="leaders">${leaders.map((t,i)=>`<a class="leader lead${i}" href="${songLink(t)}"><div class="record">${songThumb(t)}</div><div class="leadinfo"><small>${ico(i===2?'spark':'cup')}${['Số 1 tuần','Số 1 tháng','Mới ra mắt'][i]}</small><strong>${esc(t.title)}</strong><span>${esc(t.act)}</span><time>${['26/12 – 01/01','Tháng 12/2026',dateLabel(t.published||'')][i]}</time></div>${ico('right','leadarrow')}</a>`).join('')}</div>`
}
function songSave(t){
 const active=liked.has(songFavId(t));
 return `<button class="circle songSave" data-starsong="${t.id}" aria-pressed="${active}" aria-label="${active?'Bỏ thích':'Yêu thích'} bài ${esc(t.title)}">${ico('heart')}</button>`
}
function movement(t,key){
 const [rank,,,peak,previous]=t[key],gain=previous-rank;
 if(!previous)return '';
 return `<small class="motion ${gain>0?'gain':gain?'loss':''}" aria-label="${gain?'Hạng kỳ trước '+previous:'Giữ hạng'}">${gain?(gain>0?'↑ ':'↓ ')+Math.abs(gain):'–'}</small>`
}
function songList(list,mode=''){
 const col=songDates[mode]?.metric,views=mode==='luot-xem',dated=mode==='moi',ranked=!!col||views;
 return `<div class="tunes ${ranked?'songRanks':''}">${list.map((t,i)=>{
  const n=ranked?(views?(localOnly?viewOrder.filter(vietnameseTrack):viewOrder).indexOf(t)+1:t[col][0]):0;
  const method=views?numbers(t.views):col?numbers(t[col][1]):'';
  const note=views?'lượt xem':col?'điểm':'';
  return `<article class="tune">
   <a class="tuneLink" href="${songLink(t)}">
   ${n?`<span class="songPos no${n}"><b>${n}</b>${col?movement(t,col):''}</span>`:''}
   ${songThumb(t)}
   <div class="tunetxt"><strong>${esc(t.title)}</strong><div class="byline">${esc(t.act)}</div>
   ${ranked?'':`<p>${esc(t.meaning)}</p>`}
   ${dated?`<small>${esc(t.form)} · ${dateLabel(t.published)}</small>`:''}</div>
   ${ranked?`<div class="songCount"><b>${method}</b><small>${note}</small></div>${ico('right','rankarrow')}`:''}
   </a>${ranked?'':songSave(t)}
   </article>`
 }).join('')}</div>`
}
function albumSummary(act){
 const list=songsOf(act.id);
 if(!list.length)return '';
 return `<h3>Bài hát & ý nghĩa</h3><div class="artistTunes">${list.map(t=>`<a href="${songLink(t)}">${songThumb(t)}<span><b>${esc(t.title)}</b><small>${esc(t.act)}</small></span>${ico('right')}</a>`).join('')}</div>`
}
function songInfo(mode){
 const g=songDates[mode];
 if(g)return `<div class="songhead"><div><h2>${g.label}</h2><p>Spotify Việt Nam · ${g.period}</p></div>${url(songChartURL+g.ref,'Top50Türkiye '+ico('external'),'textlink')}</div>
 <details class="method"><summary>Cách tính điểm và thay đổi thứ hạng</summary><p>Top50Türkiye cộng điểm theo vị trí từng ngày trong Top 50 Spotify Việt Nam. Điểm cao hơn xếp trước. Mũi tên cho biết thay đổi so với ${url(songChartURL+g.last,g.previous,'textlink')}. Dấu gạch ngang là giữ hạng. Nếu thiếu hạng kỳ trước, Mèo để trống.</p><p>Đây là báo cáo tổng hợp độc lập. Điểm xếp hạng khác với lượt nghe Spotify và lượt xem YouTube.</p></details>`;
 if(mode==='luot-xem')return `<div class="songhead"><div><h2>Lượt xem YouTube</h2><p>${localOnly?'Nhạc Việt':viewOrder.length+' video trong tuyển tập'} · Ghi nhận ngày 02/01/2027</p></div></div><p class="method">Xếp theo tổng lượt xem toàn cầu của từng video trên YouTube. Mỗi bài chỉ tính một phiên bản. Số trên YouTube có thể đã thay đổi.</p>`;
 if(mode==='moi')return `<div class="songhead"><div><h2>Mới ra mắt</h2><p>${older?'Tất cả video · Mới đến cũ':'Video trong một tháng · '+chartWindow}</p></div></div><p class="method">Ngày đăng video tính theo giờ Việt Nam. Bản thu đầu tiên có thể phát hành sớm hơn.</p>`;
 return ''
}
function musicPage(v){
 const g=songDates[musicTab],browse=!musicTab;
 const array=g?songRank(g.metric):musicTab==='luot-xem'?(localOnly?viewOrder.filter(vietnameseTrack):viewOrder):musicTab==='moi'?(older?launchOrder:launchOrder.filter(t=>t.published>='2026-12-02')):librarySongs;
 const filtered=array.filter(t=>(!singer||t.act.split(', ').includes(singer))&&(!themeKey||t.topic===themeKey)&&songFit(t,v));
 const active=!!(v||singer||themeKey);
 const avail=[...new Set(array.flatMap(t=>t.act.split(', ')))].sort((a,b)=>a.localeCompare(b,'vi'));
 panel.innerHTML=`<div class="musicTabs">${songTabs.map(([id,label,ic])=>`<a href="#bai-hat${id?'/'+id:''}" ${id===musicTab?'aria-current="page"':''}>${ico(ic)}${label}</a>`).join('')}</div>`;
 const bar=`<div class="musicFilter">${musicTab==='luot-xem'?`<button class="pill viewToggle" data-localmusic aria-pressed="${localOnly}">${ico('music')}Chỉ nhạc Việt</button>`:musicTab==='moi'?`<button class="pill viewToggle" data-older aria-pressed="${older}">${ico('cal')}${older?'Chỉ tháng vừa qua':'Xem cả video cũ'}</button>`:''}${choices('singer',singer,[['','Nghệ sĩ'],...avail.map(a=>[a,a])],'mic','Lọc bài theo nghệ sĩ')}${choices('themeKey',themeKey,[['','Chủ đề'],...albumThemes.filter(t=>array.some(s=>s.topic===t)).map(t=>[t,t])],'music','Chủ đề bài hát')}<span class="songTally" role="status">${filtered.length} bài</span>${active?'<button class="textlink" data-unfilter>Bỏ lọc</button>':''}</div>`;
 return (browse&&!active?albumTiles():'')+songInfo(musicTab)+bar+
 (filtered.length?songList(filtered.slice(0,songLimit),musicTab):empty('Chưa có bài phù hợp',g?'Bảng này chỉ hiển thị 10 bài dẫn đầu. Tìm trong tất cả bài hát để xem thêm.':'Thử tên bài, nghệ sĩ hoặc bỏ bớt bộ lọc.',browse?'Bỏ lọc':'Tìm trong tất cả bài hát',browse?'data-unfilter':'data-whole'))+
 (songLimit<filtered.length?`<button class="pill loadTunes" data-moretunes>Xem thêm ${Math.min(filtered.length-songLimit,12)} bài ${ico('down')}</button>`:'')+
 `<p class="musicFine">Mèo diễn giải nội dung từng bài theo góc nhìn người nghe. Tổng hợp ngày 02/01/2027 từ kênh nghệ sĩ, YouTube, Kworb và Top50Türkiye. Số liệu cập nhật theo đợt.</p>`
}
function songDetail(t){
 const videos=t.yt?url(songURL(t),ico('YouTube')+'YouTube','pill'):'';
 const spot=t.spotify?url(spotifyURL(t),ico('spotify')+'Spotify','pill'):'';
 const apple=t.id==='cham-day-noi-dau'?url('https://music.apple.com/us/song/1661516718','Apple Music','pill'):'';
 const related=librarySongs.filter(i=>i.id!==t.id&&(t.people.some(k=>i.people.includes(k))||i.topic===t.topic)).sort((a,b)=>Number(b.people.some(k=>t.people.includes(k)))-Number(a.people.some(k=>t.people.includes(k)))).slice(0,3);
 const charts=Object.values(songDates).map(g=>{
  if(!t[g.metric])return '';
  const [rank,score,days,peak,prev]=t[g.metric];
  return `<a class="statBlock" href="${songChartURL+g.ref}" target="_blank" rel="noopener noreferrer"><small>${g.metric==='week'?'Tuần':'Tháng'} · ${g.period.replace('Tháng ','')} ${ico('external')}</small><strong>#${rank} ${movement(t,g.metric)}</strong><span>${numbers(score)} điểm · ${days} ngày trong Top 50</span><span>Hạng ngày cao nhất #${peak}${prev?' · Kỳ trước #'+prev:''}</span></a>`
 }).join('');
 const event=upcoming().find(e=>t.people.some(k=>hasArtist(e,byId(k))));
 showDialog(`<div class="songintro">${songThumb(t)}<div><small>${esc(t.topic)}</small><h2 id="dialogTitle">${esc(t.title)}</h2><p>${esc(t.act)}</p>${t.credit?'<small>'+esc(t.credit)+'</small>':''}</div></div>
 <div class="dialog-text songBody">
 <div class="links songLinks">${videos}${spot}${apple}${songSave(t)}${share(t.title)}</div>
 ${t.published?`<p class="meta">${esc(t.form)} đăng ngày ${dateLabel(t.published)}${t.ref?' · '+url(t.ref,'Nguồn '+ico('external'),'textlink'):''}</p>`:''}
 <h3>Ý nghĩa bài hát</h3><p class="story">${esc(t.meaning)}</p>
 <small class="storyFoot">Cảm nhận của Mèo Siêu Quậy</small>
 ${t.views?`<div class="videoStat">${ico('YouTube')}<span><b>${numbers(t.views)} lượt xem</b><small>${esc(t.form)} · Toàn cầu · ${dateLabel(t.asof)}</small></span>${url(songURL(t),'Nguồn '+ico('external'),'textlink')}</div>`:''}
 ${t.kworb?`<p class="meta">${url(videoSource(t),'Lịch sử lượt xem trên Kworb '+ico('external'),'textlink')}</p>`:''}
 ${charts?`<h3>Thứ hạng tại Việt Nam</h3><div class="statGrid">${charts}</div><p class="meta">Top50Türkiye tổng hợp điểm từ Top 50 Spotify Việt Nam hằng ngày. Chạm vào từng kỳ để xem nguồn.</p>`:''}
 ${t.people.length?`<h3>Hồ sơ nghệ sĩ</h3><div class="links">${t.people.map(a=>little(byId(a))).join('')}</div>`:''}
 ${event?`<h3>Lịch gần nhất của nghệ sĩ</h3>${showList([event])}<p class="meta">Bài hát trong chương trình có thể thay đổi theo danh sách biểu diễn.</p>`:''}
 <h3>Có thể bạn cũng thích</h3><div class="tracks">${related.map(s=>`<a href="${songLink(s)}">${ico('music')}${esc(s.title)}</a>`).join('')}</div>
 <div class="source"><a href="#bai-hat" class="textlink">Tất cả bài hát</a><a href="#bai-hat/tuan" class="textlink">BXH tuần</a><a href="#bai-hat/thang" class="textlink">BXH tháng</a></div></div>`)
}
function changeSongAction(b,d){
 if('localmusic' in d||'older' in d){if('localmusic' in d)localOnly=!localOnly;else older=!older;singer=themeKey='';songLimit=12;render();$('.viewToggle')?.focus({preventScroll:true})}
 if('moretunes' in d){const old=songLimit;songLimit+=12;render();document.querySelectorAll('.tuneLink')[old]?.focus({preventScroll:true})}
 if(d.starsong){
  const k=songFavId(bySong(d.starsong));toggle(k);
  document.querySelectorAll('[data-starsong]').forEach(btn=>{if(btn.dataset.starsong===d.starsong){btn.setAttribute('aria-pressed',String(liked.has(k)));btn.setAttribute('aria-label',(liked.has(k)?'Bỏ thích':'Yêu thích')+' bài '+bySong(d.starsong).title)}})
 }
 if('unfilter' in d){query.value=singer=themeKey='';songLimit=12;render()}
 if('whole' in d){location.hash='bai-hat'}
}
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.name==='singer'||t.name==='themeKey'){
  if(t.name==='singer')singer=t.value;else themeKey=t.value;
  songLimit=12;render();$('select[name="'+t.name+'"]')?.focus({preventScroll:true})
 }
});
function songAnswer(q,has,a){
 const track=librarySongs.filter(t=>has(t.title)).sort((x,y)=>y.title.length-x.title.length)[0];
 const asking=has('bài hát','bài','ca khúc','nhạc','mv','video','lượt xem','view','ý nghĩa','lời nhạc','giai điệu');
 const metric=has('tháng')?'mon':has('tuần')?'week':null;
 if(track&&(asking||norm(q)===norm(track.title)||has('ai hát','nói về','thông điệp','nghe','xếp hạng','đứng hạng','hạng mấy','phát hành'))){
  if(has('lượt xem','view','views'))return [track.views?track.title+' có '+numbers(track.views)+' lượt xem trên YouTube, ghi nhận ngày '+dateLabel(track.asof)+'.':'Mèo chưa có số lượt xem mới được kiểm tra cho '+track.title+'.',songLink(track)];
  if(has('phát hành','ra mắt'))return [track.published?track.form+' của '+track.title+' đăng ngày '+dateLabel(track.published)+'.':'Mèo chưa xác minh ngày ra mắt bản này.',songLink(track)];
  if(metric||has('hạng','bxh')){let val=track[metric||'week'];return [val?track.title+' đứng thứ '+val[0]+' với '+numbers(val[1])+' điểm. Kỳ '+(metric==='mon'?songDates.thang:songDates.tuan).period+' theo Top50Türkiye.':'Chưa có thứ hạng phù hợp cho '+track.title+'.',songLink(track)]}
  return [track.title+' · '+track.act+'\n'+track.meaning,songLink(track)]
 }
 if(asking||metric&&has('bxh','đứng đầu')){
  if(a&&has('ý nghĩa','thông điệp','nói về')&&!track)return ['Mèo chưa xác định được tên bài. Hãy thử một bài của '+a.name+' như “'+songsOf(a.id)[0].title+'”.','#nghe-si/'+a.id];
  if(a){const picks=songsOf(a.id);return [a.name+' có '+picks.map(t=>t.title).slice(0,5).join(', ')+'.',songLink(picks[0])]}
  if(has('view','lượt xem','views')&&has('cao nhất','nhiều nhất','đứng đầu','top')){const best=viewOrder.find(t=>!has('việt','việt nam','vpop')||vietnameseTrack(t));return [best.title+' dẫn đầu '+(best!==viewOrder[0]?'nhóm nhạc Việt trong ':'')+'tuyển tập với '+numbers(best.views)+' lượt xem YouTube (ghi nhận '+dateLabel(best.asof)+').',songLink(best)]}
  if(has('mới nhất','mới ra','vừa ra'))return [launchOrder[0].title+' · '+launchOrder[0].act+' · '+dateLabel(launchOrder[0].published),'#bai-hat/moi'];
  if(metric&&has('top','nào','đứng đầu','bxh','hạng nhất')){const first=songRank(metric)[0],tab=metric==='mon'?'thang':'tuan';return [first.title+' · '+first.act+' dẫn đầu kỳ '+songDates[tab].period+' theo điểm Top50Türkiye.','#bai-hat/'+tab]}
  if(has('ý nghĩa','bài hát','ca khúc'))return ['Mèo chưa nhận ra tên bài. Bạn thử gõ tên đầy đủ trong mục Bài hát nhé.','#bai-hat']
 }
}

let lastClock=clock();
function updateTime(){
 const now=clock();if(now===lastClock)return;tickCountdown();
 const cut=lastClock;lastClock=now;
 if(!events.some(e=>[e.start,e.end].some(t=>t&&t>cut&&t<=now)||(!e.end&&e.start===cut))&&cut.slice(0,10)===now.slice(0,10))return;
 const [path,key]=location.hash.slice(1).split('/');
 if(!inRoom())render();
 if(path==='lich-dien'&&key&&!getShow(key)){dismiss();say('Sự kiện đã kết thúc.')}
 else if(key&&modal.open&&['nghe-si','hoi-fan','lich-dien'].includes(path))route();
 updateFav();
}
setInterval(updateTime,10000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTime()});
window.addEventListener('pageshow',updateTime);
