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
    site.firstChild.textContent = 'Đổi trang';
    site.setAttribute('aria-label','Đổi trang sang Sài Gòn Đẹp Lắm (mở thẻ mới)');
    bar.prepend(site);
  }
  function placeButton() {}
  function refresh() {
    button.hidden = !options.install || installed || standalone.matches || navigator.standalone === true;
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
    navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(error => {
      console.warn('Không thể bật chế độ ngoại tuyến.', error);
    });
  }
})();
