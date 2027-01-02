(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const bar = get('meo-app-install');
  const head = document.querySelector('header .head');
  const button = get('meo-install-btn');
  const dialog = get('meo-install-help');
  const confirm = get('meo-confirm');
  const standalone = window.matchMedia('(display-mode: standalone)');
  let pending;
  let installed = false;

  // Reuse the destination, name and new-tab behaviour of the footer link.
  const site = document.querySelector('footer a[href="https://mew08398.github.io/"]')?.cloneNode(true);
  if (site) {
    site.id = 'meo-saigon';
    site.className = 'pill';
    site.title = 'Sài Gòn Đẹp Lắm (mở trong thẻ mới)';
    if (typeof ico === 'function') site.insertAdjacentHTML('beforeend', ico('external'));
    const style = document.createElement('style');
    style.textContent = `
      #meo-saigon {color:var(--deep);background:var(--soft);border-color:var(--line);gap:7px;
        font-size:.88rem;padding:9px 14px;min-height:44px;flex:none}
      #meo-saigon:hover {background:var(--pale);border-color:var(--red)}
      #meo-saigon svg {width:16px;height:16px}
      #meo-app-install {gap:9px;align-items:stretch;flex-wrap:wrap}
      #meo-app-install:has(> :not([hidden])) {margin-bottom:12px}
      #meo-app-install #meo-install-btn {flex:0 1 auto;margin:0}
      @media(min-width:801px) {
        .head:has(#meo-saigon):has(#meo-install-btn:not([hidden])) {gap:9px}
        .head:has(#meo-saigon):has(#meo-install-btn:not([hidden])) nav {gap:14px}
        .head:has(#meo-saigon):has(#meo-install-btn:not([hidden])) #fav {padding:9px}
        .head:has(#meo-saigon):has(#meo-install-btn:not([hidden])) #fav span {display:none}
        .head:has(#meo-saigon) .brand {font-size:min(1.4rem,1.8vw);gap:7px}
        .head:has(#meo-saigon) .brand img {width:43px;height:auto}
      }
      @media(max-width:670px) {
        #meo-app-install #meo-saigon, #meo-app-install #meo-install-btn {
          flex:1 1 auto;padding-inline:10px;font-size:.82rem;gap:5px}
      }
      @media(max-width:370px) {
        #meo-app-install {gap:6px}
        #meo-app-install #meo-saigon, #meo-app-install #meo-install-btn {font-size:.77rem;padding-inline:8px}
      }
    `;
    document.head.append(style);
    bar.prepend(site);
  }

  // Move both shortcuts as a pair, keeping the site accessible in standalone mode.
  function placeButton() {
    if (!head) return;
    const controls = [site, button].filter(el => el && !el.hidden);
    if (!controls.length) return;
    const focused = document.activeElement;
    if (controls.some(el => el.parentNode !== head)) head.append(...controls);
    if (head.scrollWidth > head.clientWidth + 1 ||
        controls[controls.length-1].getBoundingClientRect().right > head.getBoundingClientRect().right + 1) {
      bar.append(...controls);
    }
    if (controls.includes(focused) && focused !== document.activeElement) focused.focus({preventScroll:true});
  }
  function refresh() {
    button.hidden = installed || standalone.matches || navigator.standalone === true;
    if (button.hidden && dialog.open) dialog.close();
    placeButton();
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    pending = e;
    confirm.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    pending = null;
    refresh();
  });
  standalone.addEventListener?.('change', refresh);
  window.addEventListener('resize', placeButton);
  document.fonts?.ready.then(placeButton);
  refresh();

  const ua = navigator.userAgent;
  const appleMobile = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const macSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua);
  function showGuide() {
    let steps;
    if (appleMobile) {
      steps = ['Mở trang này trong Safari và chọn Chia sẻ.',
        'Chọn Thêm vào Màn hình chính.',
        'Bật Mở dưới dạng ứng dụng web nếu có, rồi chọn Thêm.'];
    } else if (/Android/.test(ua)) {
      steps = ['Mở trang này trong Chrome và nhấn dấu ⋮.',
        'Chọn Thêm vào màn hình chính hoặc Cài đặt ứng dụng.',
        'Chọn Cài đặt hoặc Thêm để xác nhận.'];
    } else if (macSafari) {
      steps = ['Chọn Tệp trên thanh menu Safari.', 'Chọn Thêm vào Dock, rồi nhấn Thêm.'];
    } else if (/Edg\//.test(ua)) {
      steps = ['Mở menu … trong Microsoft Edge.', 'Tìm mục Ứng dụng và chọn cài đặt trang này dưới dạng ứng dụng.', 'Chọn Cài đặt để xác nhận.'];
    } else {
      steps = ['Mở trang này bằng Chrome và nhấp vào biểu tượng cài đặt bên phải thanh địa chỉ.',
        'Nếu chưa thấy biểu tượng, mở menu ⋮, chọn Truyền, lưu và chia sẻ rồi chọn cài đặt trang dưới dạng ứng dụng.',
        'Nhấn Cài đặt để xác nhận.'];
    }
    const list = get('meo-install-steps');
    list.replaceChildren(...steps.map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
    confirm.hidden = !pending;
    if (!dialog.open) dialog.showModal();
  }
  async function install() {
    if (!pending) return showGuide();
    if (dialog.open) dialog.close();
    const prompt = pending;
    pending = null;
    confirm.hidden = true;
    button.disabled = true;
    try {
      await prompt.prompt();
      const result = await prompt.userChoice;
      if (result.outcome === 'accepted') {
        installed = true;
        refresh();
      }
    } catch {
      showGuide();
    } finally {
      button.disabled = false;
    }
  }
  button.addEventListener('click', install);
  confirm.addEventListener('click', install);
  get('meo-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(error => {
      console.warn('Không thể bật chế độ ngoại tuyến.', error);
    });
  }
})();
