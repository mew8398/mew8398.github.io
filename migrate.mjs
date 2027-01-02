// One-time conversion, only for the verified original revision.
import { readFileSync as read, writeFileSync as write, mkdirSync, existsSync } from 'node:fs';
import { execFileSync as run } from 'node:child_process';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
function original(file, sha) {
  const buf=read(file);
  assert.equal(createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex'),sha,'Bản gốc đã đổi, cần ghép thay đổi trước khi chuyển '+file);
  return buf.toString();
}
export function migrate(){
  if (existsSync('data/artists.json')) return;
  let doc=original('index.html','984791e266f8d3763a26f48d011aff5a3d305c9f');
  let pwa=original('pwa.js','a5f936eb914d39ff51861a8bd14db49a1b9fdecc');
  original('sw.js','0447737482dd70fc47aba22c4494549ee9438ef3');
  try {run('convert',['-version'])} catch(err){
    if(process.env.GITHUB_ACTIONS!=='true')throw err;
    run('sudo',['apt-get','update','-qq']);
    run('sudo',['apt-get','install','-y','-qq','imagemagick']);
  }
  for(const dir of ['assets','data'])mkdirSync(dir,{recursive:true});
  const cache=new Map();
  doc=doc.replace(/data:(font\/woff2|image\/(?:jpeg|webp|png));base64,([\w+/=]+)/g,(_,kind,raw)=>{
    if(cache.has(raw))return cache.get(raw);
    const buf=Buffer.from(raw,'base64');
    const name='assets/'+createHash('sha256').update(buf).digest('hex').slice(0,16)+(kind==='font/woff2'?'.woff2':'.webp');
    if(kind==='image/jpeg'||kind==='image/png')run('convert',['-','-strip','-quality','83',name],{input:buf});
    else write(name,buf);
    cache.set(raw,name);return '/'+name;
  });
  const mascot=doc.match(/class="mascot" src="([^"]+)"/)[1];
  const [w,h]=run('identify',['-format','%w %h',mascot.slice(1)]).toString().split(' ');
  doc=doc.replace('class="mascot"', 'class="mascot" width="'+w+'" height="'+h+'"');
  let css='';
  doc=doc.replace(/<style>([\s\S]*?)<\/style>/g,(_,s)=>{css+=s+'\n';return ''});
  let js=doc.split('<script>')[1].split('</script>')[0];
  const names=['artists','lastUpdate','events','charts','librarySongs','artistImages','hits','winSources','wins','songDates','pages'];
  const values={};
  for(const name of names){
    const re=new RegExp('^const '+name+' *= *([\\s\\S]*?);$','m');
    const m=js.match(re);
    assert(m,name);
    values[name]=runInNewContext('('+m[1]+')',Object.create(null),{timeout:2000,contextCodeGeneration:{strings:false,wasm:false}});
    js=js.replace(m[0],'');
  }
  for(const key of ['artists','events','charts','librarySongs','artistImages','wins']){
    write('data/'+key+'.json',JSON.stringify(values[key],null,2)+'\n');
    delete values[key];
  }
  write('data/catalog.json',JSON.stringify(values,null,2)+'\n');
  js="\n'use strict';\nconst {"+names.join(',')+",options,readership,shared}=JSON.parse(document.querySelector('#catalog').textContent);\n"+js.trimStart();
  js=js.replace('html=list.length?fanCards(list)',"panel.innerHTML+='<div class=\"tally\" role=\"status\">'+list.length+' hội fan</div>';html=list.length?fanCards(list)")
   .replace('return filter.map((x,i)=>{', 'return awardTally(filter.length)+(filter.map((x,i)=>{')
   .replace('chọn tất cả giải.</p>\'','chọn tất cả giải.</p>\')')
   .replace('content.innerHTML=html;updateFav();','content.innerHTML=html;updateFav();enhancePage();')
   .replace('Xu hướng tuần','BXH gameshow').replace('26/12 – 01/01','26/12/26 – 01/01/27')
   .replace("github.io/','Mèo Siêu Quậy'","github.io/','Sài Gòn Đẹp Lắm'")
   .replace('function connectRoom(){','function connectRoom(){\n if(!options.community)return;')
   .replace('function loadComments(force=false){','function loadComments(force=false){\n if(!options.community)return;')
   .replace('const [target,id]=location.hash.slice(1).split(\'/\');', "const [target,id]=location.hash.slice(1).split('/');\n if(!options.community&&target==='phong-fan'){location.replace('#hoi-fan');return}")
   .replace('data-slide="-1"', 'title="Đã ở đầu danh sách khi nút bị mờ" data-slide="-1"')
   .replace('data-slide="1"', 'title="Đã ở cuối danh sách khi nút bị mờ" data-slide="1"')
    .replace("const typeOfEvent=e=>(", "const typeOfEvent=e=>e.type||(")
   .replace("e.price>0?'Xem vé':'Thông tin vào cửa'", "e.shared?'Xem nguồn lịch':e.price>0?'Xem vé':'Thông tin vào cửa'")
   .replace("+'đ':'Xem giá vé'", "+'đ':e.shared?'Kiểm tra vé':'Xem giá vé'")
   .replace('Kiểm tra ngày ${lastUpdate}<button','Nguồn ngày ${e.asof||lastUpdate}<button')
   .replace('Kiểm tra ngày ${lastUpdate} · Giờ Việt Nam','Lịch gốc ${lastUpdate} · Giờ Việt Nam')
   .replace('<strong>${esc(e.title)}</strong>', "<strong>${esc(e.title)}</strong>${e.shared?'<small class=snapshotTag>Lịch tham khảo</small>':''}")
   .replace(/loading="\$\{i<5[^}]+\}"/,'loading="lazy"');
  js=js.replace(/<img\b[^>]*>/g,tag=>{
    if(!tag.includes('src='))return tag;
    const size=tag.match(/width="(\d+)"/)?.[1]||'96';
    return tag.replace('<img ','<img decoding="async" '+(!tag.includes('loading=')?'loading="lazy" ':'')+(!tag.includes('width=')?'width="'+size+'" ':'')+(!tag.includes('height=')?'height="'+size+'" ':''));
  });
  // Keep menu, installation and footer shared by every hash route.
  doc=doc.replace(/<script>[\s\S]*?<\/script>/,'<script type="application/json" id="catalog">__DATA__</script>\n<script src="/base.js?v=__V__"></script>\n<script src="/site.js?v=__V__"></script>')
    .replace('<meta charset="utf-8">',`<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src 'none'; form-action 'self'; connect-src 'self' https://api.github.com; worker-src 'self'">
<meta name="referrer" content="no-referrer">
<meta name="release" content="__V__">
<link rel="canonical" href="https://mew8398.github.io/">
<meta property="og:title" content="Mèo Siêu Quậy · Nghệ sĩ &amp; Fan Việt">
<meta property="og:description" content="Tìm nghệ sĩ, nghe nhạc, gặp hội fan và lên lịch xem show.">
<meta property="og:url" content="https://mew8398.github.io/">
<meta property="og:type" content="website">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="https://mew8398.github.io/pwa-icon-512.png">
<meta property="og:image:alt" content="Mèo Siêu Quậy">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="/base.css?v=__V__">
<link rel="stylesheet" href="/site.css?v=__V__">
<script src="/guard.js?v=__V__"></script>`)
    .replace('src="/pwa.js"','src="/pwa.js?v=__V__"')
    .replace('</div></header>',`<button id="openMenu" aria-haspopup="dialog" aria-controls="siteMenu"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>Menu</button>
</div></header>
<dialog id="siteMenu" aria-labelledby="menuHeading">
<div class="menuTop"><h2 id="menuHeading">Menu</h2><button class="circle" aria-label="Đóng menu" id="closeMenu" autofocus><i data-symbol="close"></i></button></div>
<div id="allLinks"></div>
<div class="moreLinks"><button data-info>Thông tin &amp; nguồn</button><button data-submit>Góp lịch diễn</button></div>
</dialog>`)
    .replace(/<div id="quick"[\s\S]*?<\/div>/,'<div id="quick" class="row"></div>')
    .replace('</div></footer>','<small>© __YEAR__ Mèo Siêu Quậy · Hình ảnh thuộc chủ sở hữu tương ứng.</small></div></footer>');
  js=js.replace(/\nroute\(\);\s*$/, '\n');
  assert(!js.endsWith('route();\n'));
  pwa=pwa.slice(0,pwa.indexOf('    const style ='))+`    site.firstChild.textContent = 'Đổi trang';
    site.setAttribute('aria-label','Đổi trang sang Sài Gòn Đẹp Lắm (mở thẻ mới)');
    bar.prepend(site);
  }
  function placeButton() {}
`+pwa.slice(pwa.indexOf('  function refresh()'));
  pwa=pwa.replace('button.hidden = installed','button.hidden = !options.install || installed').replace("register('/sw.js')","register('/sw.js',{updateViaCache:'none'})");
  write('base.css',css);write('base.js',js);write('pwa.js',pwa);
  write('sw.js',read('worker.txt'));
  write('index.html',doc.replace(/\n{3,}/g,'\n\n'));
  console.log('Đã tách',cache.size,'tệp ảnh và phông chữ');
}
