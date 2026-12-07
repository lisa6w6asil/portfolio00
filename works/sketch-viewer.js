/* =========================================================
   手描き図解の拡大ビューア ＋ ルーペ（スマホ優先）

   【スマホ・iPad（指）】
     図をタップ → 画面いっぱいに表示
     図を指でなぞる → 指の少し上にルーペが出て、細かい字が読める
     図を軽くタップ／「原寸」ボタン → 原寸表示。指でスクロール
   【パソコン（マウス）】
     図にマウスを乗せる → ルーペ（ホバー）
     クリック → 大きく表示。中でもルーペが使える

   ←→キーで前後 / Esc・×ボタン・背景で閉じる
   JSが動かない環境では、リンク先の画像がそのまま開く
   ========================================================= */
   (function () {
    'use strict';
  
    const cards = Array.from(document.querySelectorAll('.sketch-grid .sketch-card'));
    if (cards.length === 0) return;
  
    const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  
    /* ---------------------------------------------------------
       1. ルーペ本体（マウスでも指でも同じものを使う）
       --------------------------------------------------------- */
    const lens = document.createElement('div');
    lens.className = 'lens';
    lens.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lens);
  
    function lensSize() { return lens.offsetWidth || (hasMouse ? 220 : 170); }
  
    // object-fit: contain の画像は枠の中に余白ができるので、
    // 実際に絵が描かれている範囲を計算する
    function contentBox(img) {
      const r = img.getBoundingClientRect();
      const nw = img.naturalWidth || r.width;
      const nh = img.naturalHeight || r.height;
      const scale = Math.min(r.width / nw, r.height / nh);
      const w = nw * scale;
      const h = nh * scale;
      return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
    }
  
    function hideLens() { lens.classList.remove('is-on'); }
  
    // (clientX, clientY) の位置を zoom 倍で見せる。
    // offsetY は「ルーペを指からどれだけ上にずらすか」（指で隠れないように）
    function showLens(img, clientX, clientY, zoom, offsetY) {
      const box = contentBox(img);
      const x = clientX - box.left;
      const y = clientY - box.top;
      if (x < 0 || y < 0 || x > box.width || y > box.height) { hideLens(); return; }
  
      const size = lensSize();
      lens.style.backgroundImage = 'url("' + (img.currentSrc || img.src) + '")';
      lens.style.backgroundSize = (box.width * zoom) + 'px ' + (box.height * zoom) + 'px';
      lens.style.backgroundPosition = (-(x * zoom - size / 2)) + 'px ' + (-(y * zoom - size / 2)) + 'px';
  
      // 画面の外にはみ出さないように位置を調整
      let left = clientX - size / 2;
      let top = clientY - size / 2 - offsetY;
      left = Math.max(4, Math.min(window.innerWidth - size - 4, left));
      if (top < 4) top = clientY + 40; // 上に余裕がなければ指の下に出す
      lens.style.left = left + 'px';
      lens.style.top = top + 'px';
      lens.classList.add('is-on');
    }
  
    /* マウス：乗せている間ずっとルーペ */
    function attachMouseLens(img, zoom) {
      if (!hasMouse) return;
      img.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        if (img.closest('.is-zoomed')) { hideLens(); return; }
        showLens(img, e.clientX, e.clientY, zoom, 0);
      });
      img.addEventListener('pointerleave', hideLens);
    }
  
    /* 指：なぞっている間だけルーペ。
       なぞり終わりに「クリック」が起きても拡大が切り替わらないよう、印をつける */
    function attachTouchLens(img, zoom) {
      let startX = 0;
      let startY = 0;
      let moved = false;
  
      img.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        if (img.closest('.is-zoomed')) return; // 原寸表示中はスクロールを優先
        startX = e.clientX;
        startY = e.clientY;
        moved = false;
        img.setPointerCapture(e.pointerId);
        showLens(img, e.clientX, e.clientY, zoom, 110);
      });
      img.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'mouse' || !img.hasPointerCapture(e.pointerId)) return;
        if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 8) moved = true;
        showLens(img, e.clientX, e.clientY, zoom, 110);
      });
      function end(e) {
        if (e.pointerType === 'mouse' || !img.hasPointerCapture(e.pointerId)) return;
        img.releasePointerCapture(e.pointerId);
        hideLens();
        img.dataset.dragged = moved ? '1' : '';
      }
      img.addEventListener('pointerup', end);
      img.addEventListener('pointercancel', function (e) {
        if (img.hasPointerCapture(e.pointerId)) img.releasePointerCapture(e.pointerId);
        hideLens();
      });
    }
  
    // 一覧の小さい画像：マウスのときだけルーペ（指ではページのスクロールを邪魔しない）
    cards.forEach(function (card) {
      const img = card.querySelector('img');
      if (img) attachMouseLens(img, 3);
    });
  
    /* ---------------------------------------------------------
       2. 拡大表示（スマホでは画面いっぱい）
       --------------------------------------------------------- */
    if (typeof HTMLDialogElement !== 'function') return;
  
    const items = cards.map(function (card) {
      const img = card.querySelector('img');
      return {
        src: card.getAttribute('href'),
        alt: img ? img.getAttribute('alt') : '',
        title: (card.querySelector('.sketch-title') || {}).textContent || '',
        caption: (card.querySelector('.sketch-caption') || {}).textContent || ''
      };
    });
  
    const dialog = document.createElement('dialog');
    dialog.className = 'viewer';
    dialog.setAttribute('aria-labelledby', 'viewer-title');
    dialog.innerHTML =
      '<div class="viewer-inner">' +
        '<div class="viewer-top">' +
          '<h2 class="viewer-title" id="viewer-title"></h2>' +
          '<button type="button" class="viewer-close" aria-label="閉じる">×</button>' +
        '</div>' +
        '<div class="viewer-stage">' +
          '<img class="viewer-img" src="" alt="" draggable="false">' +
        '</div>' +
        '<p class="viewer-hint">' +
          (hasMouse
            ? 'マウスを乗せるとルーペ／クリックで原寸表示'
            : '指でなぞるとルーペ／タップで原寸表示') +
        '</p>' +
        '<p class="viewer-caption"></p>' +
        '<div class="viewer-nav">' +
          '<button type="button" class="viewer-prev" aria-label="前の図">←</button>' +
          '<button type="button" class="viewer-zoom" aria-pressed="false">原寸で見る</button>' +
          '<span class="viewer-count" aria-live="polite"></span>' +
          '<button type="button" class="viewer-next" aria-label="次の図">→</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dialog);
  
    const elTitle = dialog.querySelector('.viewer-title');
    const elStage = dialog.querySelector('.viewer-stage');
    const elImg = dialog.querySelector('.viewer-img');
    const elCaption = dialog.querySelector('.viewer-caption');
    const elCount = dialog.querySelector('.viewer-count');
    const elPrev = dialog.querySelector('.viewer-prev');
    const elNext = dialog.querySelector('.viewer-next');
    const elZoom = dialog.querySelector('.viewer-zoom');
  
    function toggleZoom() { setZoom(!elStage.classList.contains('is-zoomed')); }
  
    attachMouseLens(elImg, 2.5);
    attachTouchLens(elImg, 2.5);
    // タップ・クリックで「全体 ⇔ 原寸」を切り替える（なぞった直後は切り替えない）
    elImg.addEventListener('click', function () {
      if (elImg.dataset.dragged) { elImg.dataset.dragged = ''; return; }
      toggleZoom();
    });
  
    let current = 0;
    let opener = null;
  
    function setZoom(on) {
      elStage.classList.toggle('is-zoomed', on);
      elZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
      elZoom.textContent = on ? '全体を見る' : '原寸で見る';
      hideLens();
      if (on) {
        elStage.scrollLeft = (elStage.scrollWidth - elStage.clientWidth) / 2;
        elStage.scrollTop = 0;
      }
    }
  
    function show(index) {
      current = (index + items.length) % items.length;
      const item = items[current];
      setZoom(false);
      elTitle.textContent = item.title;
      elImg.src = item.src;
      elImg.alt = item.alt;
      elCaption.textContent = item.caption;
      elCount.textContent = (current + 1) + ' / ' + items.length;
      const single = items.length < 2;
      elPrev.hidden = single;
      elNext.hidden = single;
    }
  
    function open(index, card) {
      opener = card;
      show(index);
      dialog.showModal();
      dialog.appendChild(lens); // ダイアログは最前面に出るので、ルーペも中に移す
      document.documentElement.classList.add('viewer-open'); // 裏のページがスクロールしないように
    }
  
    cards.forEach(function (card, i) {
      card.addEventListener('click', function (e) {
        e.preventDefault();
        hideLens();
        open(i, card);
      });
    });
  
    elZoom.addEventListener('click', toggleZoom);
    dialog.querySelector('.viewer-close').addEventListener('click', function () { dialog.close(); });
    elPrev.addEventListener('click', function () { show(current - 1); });
    elNext.addEventListener('click', function () { show(current + 1); });
  
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  
    dialog.addEventListener('close', function () {
      document.body.appendChild(lens);
      hideLens();
      document.documentElement.classList.remove('viewer-open');
      if (opener) opener.focus();
    });
  })();