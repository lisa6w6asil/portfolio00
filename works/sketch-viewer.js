/* =========================================================
   作品詳細ページ共通スタイル（works/*.html で読み込む）
   色を変えたいときは :root の変数だけ直せばOK
   ========================================================= */
   :root {
    --bg: #FBF8F4;
    --surface: #FFFFFF;
    --ink: #2B2A33;
    --ink-sub: #4A4656;
    --muted: #6B6577;
    --line: #ECE6DE;
    --chip: #F2EFEA;
    --accent: #5A4E9A;
    --accent-dark: #3E3473;
    --accent-soft: #B9B0DA;
    --todo: #8A4B2E;
    --radius: 14px;
    --font: 'Zen Kaku Gothic New', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', sans-serif;
    --font-hand: 'Klee One', 'Zen Kaku Gothic New', serif;
  }
  
  *,
  *::before,
  *::after { box-sizing: border-box; }
  
  body {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font);
    line-height: 1.8;
  }
  
  a { color: var(--accent); }
  a:hover { color: var(--accent-dark); }
  
  img { max-width: 100%; height: auto; display: block; }
  
  /* ---------- ヘッダー ---------- */
  .work-header {
    padding: 16px 5%;
    border-bottom: 1px solid var(--line);
  }
  .back-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    font-size: 15px;
  }
  
  /* ---------- 本文 ---------- */
  .work {
    max-width: 880px;
    margin: 0 auto;
    padding: 48px 5% 96px;
    display: flex;
    flex-direction: column;
    gap: 56px;
  }
  .work section { display: flex; flex-direction: column; gap: 14px; }
  .work h2 { margin: 0; font-size: 24px; line-height: 1.4; }
  .work p { margin: 0; }
  .work ul, .work ol { margin: 0; padding-left: 1.3em; }
  
  .label {
    font-size: 13px;
    letter-spacing: 0.2em;
    color: var(--muted);
    font-weight: 700;
  }
  .work-title { margin: 0; font-size: clamp(30px, 6vw, 40px); line-height: 1.3; }
  .lead { font-size: 17px; }
  .sub { color: var(--ink-sub); }
  
  .hero-media {
    border-radius: 16px;
    overflow: hidden;
    background: #E6E8F6;
    aspect-ratio: 16 / 9;
  }
  .hero-media img,
  .hero-media iframe { width: 100%; height: 100%; object-fit: cover; border: 0; }
  
  .facts {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px 24px;
    font-size: 15px;
  }
  .facts dt { color: var(--muted); font-size: 13px; }
  .facts dd { margin: 4px 0 0; }
  
  .chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; list-style: none; }
  .chips li { background: var(--chip); padding: 6px 12px; border-radius: 999px; font-size: 14px; }
  
  /* まだ書いていない所。書いたら class="todo" を消す */
  .todo { color: var(--todo); }
  
  /* ---------- 手描きの設計メモ ---------- */
  .sketch-heading {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sketch-heading h2 { font-family: var(--font-hand); }
  
  .sketch-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .sketch-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
    padding: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    color: inherit;
    text-decoration: none;
    transition: border-color .15s, transform .15s;
  }
  .sketch-card:hover { border-color: var(--accent-soft); transform: translateY(-2px); color: inherit; }
  .sketch-card:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
  .sketch-card img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    background: #FDFCFA;
    border: 2px dashed var(--accent-soft);
    border-radius: 10px;
  }
  .sketch-title { font-weight: 700; font-size: 16px; }
  .sketch-caption { font-size: 14px; line-height: 1.7; color: var(--ink-sub); }
  
  .text-version {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 20px 24px;
    font-size: 15px;
    line-height: 2;
  }
  .text-version .label { letter-spacing: 0.05em; margin-bottom: 6px; display: block; }
  
  /* ---------- ボタン ---------- */
  .actions { display: flex; flex-wrap: wrap; gap: 12px; }
  .btn {
    display: inline-flex;
    align-items: center;
    min-height: 48px;
    padding: 0 22px;
    border-radius: 10px;
    font-weight: 700;
    text-decoration: none;
  }
  .btn-primary { background: var(--ink); color: #fff; }
  .btn-primary:hover { background: #000; color: #fff; }
  .btn-outline { border: 1.5px solid var(--accent); }
  
  /* ---------- 拡大表示（sketch-viewer.js が使う） ----------
     スマホ：画面いっぱい。ボタンは親指が届く下側に集める
     パソコン：画面中央に大きく表示
     ------------------------------------------------------------ */
  .viewer {
    width: 100%;
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: var(--surface);
    color: var(--ink);
  }
  .viewer::backdrop { background: rgba(30, 28, 40, 0.78); }
  .viewer-inner {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    /* iPhoneの切り欠き・ホームバーに重ならないように */
    padding: max(12px, env(safe-area-inset-top)) 14px max(12px, env(safe-area-inset-bottom));
  }
  .viewer-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .viewer-title { margin: 0; font-size: 16px; line-height: 1.4; }
  
  /* 画像の枠。残りの高さを全部使う */
  .viewer-stage {
    flex: 1;
    min-height: 0;
    overflow: auto;
    background: #FDFCFA;
    border-radius: 10px;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain; /* 枠の端まで来ても裏のページを動かさない */
  }
  .viewer-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    cursor: zoom-in;
    touch-action: none;           /* 指でなぞる＝ルーペ。スクロールさせない */
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;  /* iPhoneの長押しメニューを出さない */
  }
  .viewer-stage.is-zoomed .viewer-img {
    width: auto;                  /* 画像本来の大きさ */
    height: auto;
    max-width: none;
    cursor: zoom-out;
    touch-action: pan-x pan-y;    /* 原寸表示中は指でスクロール */
  }
  .viewer-hint { margin: 0; font-size: 13px; color: var(--muted); text-align: center; }
  .viewer-caption { margin: 0; font-size: 14px; line-height: 1.6; color: var(--ink-sub); }
  
  .viewer-nav { display: flex; align-items: center; gap: 8px; }
  .viewer-count { font-size: 14px; color: var(--muted); min-width: 3em; text-align: center; }
  .viewer-zoom { flex: 1; }
  .viewer-zoom[aria-pressed="true"] { background: var(--accent); color: #fff; border-color: var(--accent); }
  
  .viewer button {
    min-width: 48px;
    min-height: 48px;             /* 指で押しやすい大きさ */
    padding: 0 14px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    cursor: pointer;
  }
  .viewer button:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .viewer-close { font-size: 22px; }
  
  /* 拡大表示中は裏のページを止める */
  html.viewer-open { overflow: hidden; }
  
  /* パソコン・タブレット横向き：中央に浮かせる */
  @media (min-width: 768px) {
    .viewer {
      width: min(1000px, 94vw);
      height: min(860px, 92vh);
      margin: auto;
      border-radius: 16px;
    }
    .viewer-inner { padding: 16px 20px 20px; }
    .viewer-title { font-size: 18px; }
    .viewer button:hover { border-color: var(--accent-soft); }
    .viewer-zoom { flex: 0 0 auto; margin-left: auto; }
    .viewer-nav .viewer-count { order: -1; }
  }
  
  /* ルーペ（丸い拡大鏡）。スマホは少し小さめ */
  .lens {
    position: fixed;
    z-index: 1000;
    width: 170px;
    height: 170px;
    border-radius: 50%;
    border: 3px solid var(--accent);
    box-shadow: 0 8px 24px rgba(30, 28, 40, 0.3);
    background-color: #FDFCFA;
    background-repeat: no-repeat;
    pointer-events: none;         /* ルーペ自体が操作のじゃまをしないように */
    display: none;
  }
  .lens.is-on { display: block; }
  @media (hover: hover) and (pointer: fine) {
    .lens { width: 220px; height: 220px; }
    .sketch-card img { cursor: zoom-in; }
  }
  
  @media (prefers-reduced-motion: reduce) {
    .sketch-card { transition: none; }
    .sketch-card:hover { transform: none; }
  }
  
  /* =========================================================
     開発工程（要件定義 → 設計 → 実装 → テスト）用
     ========================================================= */
  .summary {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  
  /* 工程ナビ（上部の4ステップ） */
  .process-nav ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    counter-reset: step;
  }
  .process-nav a {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 64px;
    padding: 8px 4px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-decoration: none;
    color: var(--ink);
    font-size: 14px;
    font-weight: 700;
    text-align: center;
    position: relative;
  }
  .process-nav a::before {
    counter-increment: step;
    content: counter(step);
    font-size: 12px;
    color: var(--muted);
    font-weight: 400;
  }
  .process-nav a:hover { border-color: var(--accent-soft); color: var(--ink); }
  .process-nav a.is-design { border: 1.5px dashed var(--accent); font-family: var(--font-hand); }
  .process-nav li:not(:last-child) a::after {
    content: '→';
    position: absolute;
    right: -9px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 12px;
    color: var(--muted);
    font-weight: 400;
  }
  
  /* 工程ごとのセクション */
  .phase {
    border-left: 3px solid var(--line);
    padding-left: 20px;
    scroll-margin-top: 16px;
  }
  .phase-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .phase-no {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--accent);
    color: #fff;
    font-weight: 700;
    font-size: 15px;
    flex-shrink: 0;
  }
  .phase-en { font-size: 12px; letter-spacing: 0.15em; color: var(--muted); font-weight: 700; }
  .phase h3 { margin: 8px 0 0; font-size: 17px; }
  .phase--design { border-left-color: var(--accent-soft); }
  .phase--design h2 { font-family: var(--font-hand); }
  
  /* 工程の中の「決めたこと／やらないこと」などの表 */
  .kv {
    margin: 0;
    display: grid;
    grid-template-columns: 9em 1fr;
    gap: 8px 16px;
    font-size: 15px;
  }
  .kv dt { color: var(--muted); font-weight: 700; }
  .kv dd { margin: 0; }
  @media (max-width: 520px) {
    .kv { grid-template-columns: 1fr; gap: 2px; }
    .kv dd { margin-bottom: 10px; }
    .process-nav a { font-size: 13px; }
  }
  
  /* 問題 → 対応 の記録 */
  .issue {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 16px 20px;
    font-size: 15px;
  }
  .issue p + p { margin-top: 6px; }
  .issue b { color: var(--muted); font-size: 13px; margin-right: 6px; }
  
  .status {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    padding: 2px 10px;
    border-radius: 999px;
    background: #F6E3EA;
    color: #7A3E55;
  }
  .status--done { background: #E3F1EC; color: #3D5F54; }
  
  /* 本文の ul の字下げが、チップと図カードに効かないようにする */
  .work .chips,
  .work .sketch-grid { padding-left: 0; }