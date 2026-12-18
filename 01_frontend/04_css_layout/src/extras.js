/* 04_css_layout：ボックスモデル・Flexbox・Grid を、数値を動かして確かめる */
(function () {
  const { h, put, playground } = WB;
  const items = (n) => Array.from({ length: n }, (_, i) => `<div class="pg-item">${i + 1}</div>`).join("");

  put(1, playground({
    title: "🎛️ 動かして確かめる：ボックスモデル（margin・border・padding・中身）",
    controls: [
      { id: "m", label: "margin（外側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "b", label: "border（枠線）", type: "range", min: 0, max: 20, value: 4, unit: "px" },
      { id: "p", label: "padding（内側の余白）", type: "range", min: 0, max: 40, value: 16, unit: "px" },
      { id: "w", label: "width（中身の幅）", type: "range", min: 60, max: 240, value: 120, unit: "px" },
      { id: "bs", label: "box-sizing", type: "select", options: ["content-box", "border-box"], value: "content-box" }
    ],
    render: (v) => {
      const total = v.bs === "content-box" ? v.w + 2 * v.p + 2 * v.b : v.w;
      const content = v.bs === "content-box" ? v.w : Math.max(0, v.w - 2 * v.p - 2 * v.b);
      return {
        html: `<div class="bm-m" style="--m:${v.m}px"><div class="bm-b" style="--b:${v.b}px"><div class="bm-p" style="--p:${v.p}px"><div class="bm-c" style="width:${content}px">中身<br>${content}px</div></div></div></div>
          <div class="bm-legend"><i style="background:#ffd8a8"></i>margin<i style="background:#495057"></i>border<i style="background:#b2f2bb"></i>padding<i style="background:#a5d8ff"></i>中身</div>
          <div class="wb-note">🧮 枠線までを含めた箱の見た目の幅は <b>${total}px</b>（<code>${v.bs === "content-box" ? `${v.w} + padding ${v.p * 2} + border ${v.b * 2}` : "width がそのまま全体の幅"}</code>）</div>`,
        code: `.box {\n  box-sizing: ${v.bs};\n  width: ${v.w}px;\n  padding: ${v.p}px;\n  border: ${v.b}px solid;\n  margin: ${v.m}px;\n}`
      };
    }
  }), { after: "スライダーで箱をさわってみよう", tag: "p" });

  put(2, playground({
    title: "🎛️ 動かして確かめる：Flexbox（並べ方を変えてみよう）",
    controls: [
      { id: "dir", label: "flex-direction", type: "select", options: ["row", "column", "row-reverse"], value: "row" },
      { id: "jc", label: "justify-content（主軸）", type: "select", options: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], value: "flex-start" },
      { id: "ai", label: "align-items（交差軸）", type: "select", options: ["stretch", "flex-start", "center", "flex-end"], value: "stretch" },
      { id: "wrap", label: "flex-wrap", type: "select", options: ["nowrap", "wrap"], value: "nowrap" },
      { id: "gap", label: "gap（すき間）", type: "range", min: 0, max: 30, value: 8, unit: "px" },
      { id: "n", label: "アイテムの数", type: "range", min: 1, max: 9, value: 4 }
    ],
    render: (v) => ({
      html: `<div class="pg-box" style="display:flex;flex-direction:${v.dir};justify-content:${v.jc};align-items:${v.ai};flex-wrap:${v.wrap};gap:${v.gap}px;height:210px;padding:6px">${items(v.n)}</div>`,
      code: `.container {\n  display: flex;\n  flex-direction: ${v.dir};\n  justify-content: ${v.jc};\n  align-items: ${v.ai};\n  flex-wrap: ${v.wrap};\n  gap: ${v.gap}px;\n}`
    })
  }), { after: "並べ方を変えてみよう", tag: "p" });

  put(3, playground({
    title: "🎛️ 動かして確かめる：Grid（列の数と、画面幅）",
    controls: [
      { id: "mode", label: "列の指定", type: "select", options: ["列の数を決める", "auto-fit（幅に合わせて自動）"], value: "列の数を決める" },
      { id: "cols", label: "列の数", type: "range", min: 1, max: 5, value: 3 },
      { id: "gap", label: "gap（すき間）", type: "range", min: 0, max: 30, value: 8, unit: "px" },
      { id: "w", label: "表示する幅", type: "range", min: 30, max: 100, value: 100, unit: "%" },
      { id: "n", label: "アイテムの数", type: "range", min: 1, max: 12, value: 7 }
    ],
    render: (v) => {
      const tpl = v.mode.startsWith("列の数") ? `repeat(${v.cols}, 1fr)` : "repeat(auto-fit, minmax(110px, 1fr))";
      return {
        html: `<div class="pg-box" style="width:${v.w}%;display:grid;grid-template-columns:${tpl};gap:${v.gap}px;padding:6px">${items(v.n)}</div>`,
        code: `.container {\n  display: grid;\n  grid-template-columns: ${tpl};\n  gap: ${v.gap}px;\n}\n/* 「表示する幅」を狭めると、auto-fit は列の数が自動で減る */`
      };
    }
  }), { after: "列の数と幅をさわってみよう", tag: "p" });
})();

/* ===== ページの中で書きかえて試すデモ（_shared/teach.js の TL） ===== */
TL.mount({
  /* ---------- 1. ボックスモデル ---------- */
  "bm-pm": {
    title: "🎁 padding と margin、どっちが色つき？",
    note: "ボタンを押して、<b>水色の背景</b>がどこまで広がるかを見くらべよう。",
    html: `<div class="box">A：中身</div>\n<div class="box">B：中身</div>`,
    css: `.box {\n    background: #a5d8ff;\n    border: 4px solid #1c7ed6;\n    padding: 10px;\n    margin: 10px;\n}`,
    buttons: [
      { label: "padding を大きく", css: `.box {\n    background: #a5d8ff;\n    border: 4px solid #1c7ed6;\n    padding: 40px;   /* ← 内側のすき間 */\n    margin: 10px;\n}` },
      { label: "margin を大きく", css: `.box {\n    background: #a5d8ff;\n    border: 4px solid #1c7ed6;\n    padding: 10px;\n    margin: 40px;    /* ← 外側のすき間 */\n}` }
    ],
    missions: ["padding を大きくすると、水色の部分が広がる（内側だから色がつく）", "margin を大きくすると、AとBの間が広がる（外側だから色はつかない）"],
    height: 230
  },
  "bm-width": {
    title: "📏 箱の幅を測ってみよう",
    note: "どちらも <code>width: 200px</code>。オレンジのラベルに、本当の幅が出ます。",
    html: `<div class="box a">A</div>\n<div class="box b">B</div>`,
    css: `.box {\n    width: 200px;\n    padding: 20px;\n    border: 4px solid #1c7ed6;\n    background: #e7f5ff;\n    margin-top: 26px;\n}\n.b {\n    box-sizing: border-box;\n}`,
    buttons: [
      { label: "padding を 40px に", css: `.box {\n    width: 200px;\n    padding: 40px;   /* ← */\n    border: 4px solid #1c7ed6;\n    background: #e7f5ff;\n    margin-top: 26px;\n}\n.b {\n    box-sizing: border-box;\n}` },
      { label: "両方 border-box に", css: `*, *::before, *::after {\n    box-sizing: border-box;   /* ← 全部の箱に */\n}\n.box {\n    width: 200px;\n    padding: 20px;\n    border: 4px solid #1c7ed6;\n    background: #e7f5ff;\n    margin-top: 26px;\n}` }
    ],
    measure: [".box"],
    missions: ["Aは 200 ＋ 20×2 ＋ 4×2 ＝ 248px。padding と border が外に足される", "B（border-box）は、padding を変えても 200px のまま", "「両方 border-box に」の3行は、毎回CSSのいちばん上に書く"],
    height: 250
  },
  "bm-center": {
    title: "🎯 まん中に置く",
    note: "上の「画面の幅」を動かして、ページの幅がどう変わるか見よう。",
    html: `<div class="page">ページの中身</div>`,
    css: `.page {\n    background: #b2f2bb;\n    padding: 20px;\n    max-width: 400px;   /* これ以上は広がらない */\n    margin: 0 auto;     /* 左右のすき間をおまかせ → まん中 */\n}`,
    buttons: [
      { label: "margin: 0 auto を消す", css: `.page {\n    background: #b2f2bb;\n    padding: 20px;\n    max-width: 400px;\n}` },
      { label: "max-width を width に", css: `.page {\n    background: #b2f2bb;\n    padding: 20px;\n    width: 400px;       /* ← せまい画面ではみ出す */\n    margin: 0 auto;\n}` }
    ],
    stack: true,
    widths: [[320, "📱 せまい"], [700, "💻 広い"]],
    missions: ["margin: 0 auto を消すと、左によってしまう", "max-width なら、せまい画面では自動で縮む。width だと はみ出す"],
    height: 110
  },
  "bm-display": {
    title: "📦 display を変えてみよう",
    note: "<code>.tag</code>（3つの span）に <code>width: 100px</code> が書いてあります。効くかな？",
    html: `<p>文章の中に <span class="tag">A</span><span class="tag">B</span><span class="tag">C</span> を入れてみた。</p>`,
    css: `.tag {\n    display: inline;\n    width: 100px;\n    height: 40px;\n    background: #ffd8a8;\n    border: 2px solid #e8590c;\n}`,
    buttons: ["block", "inline-block", "none"].map((v) => ({ label: `display: ${v}`, css: `.tag {\n    display: ${v};   /* ← */\n    width: 100px;\n    height: 40px;\n    background: #ffd8a8;\n    border: 2px solid #e8590c;\n}` })),
    missions: ["inline：文字のように並ぶ。width が効かない", "block：1つで1行を使う（縦に並ぶ）", "inline-block：横に並んで、width も効く", "none：消える（場所も残らない）"],
    height: 200
  },
  "bm-overflow": {
    title: "📦 入りきらないとき",
    html: `<div class="log">\n  <p>1. ゲームを作った</p>\n  <p>2. 敵を追加した</p>\n  <p>3. スコアを付けた</p>\n  <p>4. 音を付けた</p>\n  <p>5. 友だちに遊んでもらった</p>\n</div>`,
    css: `.log {\n    height: 90px;\n    border: 2px solid #868e96;\n    overflow: visible;\n}`,
    buttons: ["hidden", "auto"].map((v) => ({ label: `overflow: ${v}`, css: `.log {\n    height: 90px;\n    border: 2px solid #868e96;\n    overflow: ${v};   /* ← */\n}` })),
    missions: ["visible：はみ出したまま見える", "hidden：はみ出た分を切って隠す", "auto：はみ出したときだけスクロールできる"],
    height: 260
  },

  /* ---------- 2. Flexbox ---------- */
  "fx-nav": {
    title: "🎮 ボタンを順番に押して、ヘッダーを完成させよう",
    note: "親（<code>nav</code>）に1行ずつ足していきます。",
    html: `<nav>\n  <b>🎮 ゲーム部</b>\n  <a href="#">ホーム</a>\n  <a href="#">作品</a>\n  <a href="#" class="login">ログイン</a>\n</nav>`,
    baseCss: "nav{background:#1c7ed6;color:#fff;padding:10px 16px;border-radius:8px}nav b{font-size:20px}a{color:#fff;display:block}.login{border:1px solid #fff;border-radius:999px;padding:2px 12px}",
    css: `nav {\n    \n}`,
    buttons: [
      { label: "① 横に並べる", css: `nav {\n    display: flex;          /* ← 子が横に並ぶ */\n}` },
      { label: "② すき間", css: `nav {\n    display: flex;\n    gap: 20px;              /* ← 子と子の間 */\n}` },
      { label: "③ 縦をそろえる", css: `nav {\n    display: flex;\n    gap: 20px;\n    align-items: center;    /* ← 縦のまん中にそろえる */\n}` },
      { label: "④ ログインを右へ", css: `nav {\n    display: flex;\n    gap: 20px;\n    align-items: center;\n}\n.login {\n    margin-left: auto;      /* ← 左のすき間を全部もらう */\n}` }
    ],
    missions: ["①の前は、縦に並んでいる。①で横一列に並ぶ", "③で、大きい「ゲーム部」と小さいリンクの高さがそろう", "④ <code>margin-left: auto</code> は「右はしへ」の合図"],
    height: 90
  },
  "fx-center": {
    title: "🎯 ど真ん中に置く",
    html: `<div class="stage">\n  <div class="item">⭐</div>\n</div>`,
    baseCss: ".stage{height:170px;background:#f1f3f5;border-radius:8px}.item{font-size:40px;background:#ffe066;padding:6px 14px;border-radius:10px}",
    css: `.stage {\n    display: flex;\n}`,
    buttons: [
      { label: "横だけまん中", css: `.stage {\n    display: flex;\n    justify-content: center;   /* ← 横 */\n}` },
      { label: "縦だけまん中", css: `.stage {\n    display: flex;\n    align-items: center;       /* ← 縦 */\n}` },
      { label: "両方", css: `.stage {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}` }
    ],
    height: 225
  },
  "fx-grow": {
    title: "🍕 あまった幅を分け合う",
    html: `<div class="row">\n  <button>フォロー</button>\n  <button>メッセージ</button>\n</div>`,
    baseCss: "button{font-size:16px;padding:8px;border:none;border-radius:6px;background:#1c7ed6;color:#fff}",
    css: `.row {\n    display: flex;\n    gap: 8px;\n}`,
    buttons: [
      { label: "両方 flex: 1", css: `.row {\n    display: flex;\n    gap: 8px;\n}\n.row button {\n    flex: 1;   /* ← 同じだけ分け合う */\n}` },
      { label: "メッセージだけ flex: 2", css: `.row {\n    display: flex;\n    gap: 8px;\n}\n.row button {\n    flex: 1;\n}\n.row button:last-child {\n    flex: 2;   /* ← 2倍もらう */\n}` }
    ],
    height: 80
  },
  "fx-wrap": {
    title: "↩️ せまくなったら折り返す",
    note: "「画面の幅」をせまくしてみよう。",
    html: `<footer>\n  <section>🎮 作品</section>\n  <section>📚 プロフィール</section>\n  <section>✉️ お問い合わせ</section>\n</footer>`,
    baseCss: "footer{background:#343a40;padding:12px;border-radius:8px}section{background:#fff;padding:14px;border-radius:6px}",
    css: `footer {\n    display: flex;\n    gap: 12px;\n    flex-wrap: wrap;      /* 入りきらなければ折り返す */\n}\nsection {\n    flex: 1 1 180px;      /* 最低180px。あまったら分け合う */\n}`,
    buttons: [
      { label: "flex-wrap を消す", css: `footer {\n    display: flex;\n    gap: 12px;\n}\nsection {\n    flex: 1 1 180px;\n}` }
    ],
    stack: true,
    widths: [[360, "📱 せまい"], [700, "💻 広い"]],
    height: 220
  },

  /* ---------- 3. Grid ---------- */
  "gd-inv": {
    title: "⛏ 持ち物の画面（9マス × 2段）",
    note: "<code>grid-template-columns</code> の数字や個数を変えてみよう。",
    html: `<div class="inv">\n${[..."⛏⚔🗡🍎🍞🍖🥚💎🔥🍄🏹🛡🥕🐟🌱⭐📦🗺"].map((c) => `  <div>${c}</div>`).join("\n")}\n</div>`,
    baseCss: ".inv{background:#c6c6c6;padding:6px;border-radius:6px;width:max-content}.inv div{height:40px;background:#8b8b8b;border:2px solid #555;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:22px}",
    css: `.inv {\n    display: grid;\n    grid-template-columns: repeat(9, 40px);   /* 40pxの列を9つ */\n    gap: 4px;\n}`,
    buttons: [
      { label: "3列", css: `.inv {\n    display: grid;\n    grid-template-columns: repeat(3, 40px);   /* ← */\n    gap: 4px;\n}` },
      { label: "列ごとに幅を変える", css: `.inv {\n    display: grid;\n    grid-template-columns: 40px 80px 40px;   /* ← 3列：40・80・40 */\n    gap: 4px;\n}` },
      { label: "すき間を広く", css: `.inv {\n    display: grid;\n    grid-template-columns: repeat(9, 40px);\n    gap: 16px;   /* ← */\n}` }
    ],
    missions: ["9 を 6 にすると、6列で3段になる", "列が足りないアイテムは、自動で次の段に入る"],
    height: 150
  },
  "gd-cards": {
    title: "🃏 作品カードの一覧",
    note: "「画面の幅」を動かすと、列の数が勝手に変わります。",
    html: `<div class="cards">\n${["🎮 シューティング", "🎾 ブロック崩し", "⛏ Minecraft建築", "🐍 Python計算機", "🎨 ドット絵", "🎵 音ゲー"].map((c) => `  <div class="card">${c}</div>`).join("\n")}\n</div>`,
    baseCss: ".card{background:#fff;border:2px solid #74c0fc;border-radius:10px;padding:18px 10px;text-align:center}body{background:#f1f3f5}",
    css: `.cards {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n    gap: 12px;\n}`,
    buttons: [
      { label: "いつも3列", css: `.cards {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);   /* ← */\n    gap: 12px;\n}` },
      { label: "1fr 2fr 1fr", css: `.cards {\n    display: grid;\n    grid-template-columns: 1fr 2fr 1fr;   /* ← まん中だけ2倍 */\n    gap: 12px;\n}` }
    ],
    stack: true,
    widths: [[360, "📱 スマホ"], [700, "📟 タブレット"], [1000, "💻 パソコン"]],
    missions: ["auto-fill：最低150px のカードが、入るだけ並ぶ", "「いつも3列」だと、スマホでカードがきゅうくつになる"],
    height: 260
  },

  /* ---------- 4. レスポンシブ ---------- */
  "rs-grid": {
    title: "📱💻 画面の幅で列の数を変える",
    note: "📱 → 📟 → 💻 の順に押してみよう。",
    html: `<p class="now"></p>\n<div class="grid">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>`,
    baseCss: ".grid div{background:#d0ebff;border-radius:8px;padding:16px;text-align:center;font-weight:bold}.now{font-weight:bold;background:#fff3bf;padding:4px 8px}",
    css: `/* ① まずスマホ用：1列 */\n.grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 8px;\n}\n.now::before { content: "📱 スマホ：1列"; }\n\n/* ② もし 600px 以上なら：2列 */\n@media (min-width: 600px) {\n    .grid { grid-template-columns: repeat(2, 1fr); }\n    .now::before { content: "📟 タブレット：2列"; }\n}\n\n/* ③ もし 900px 以上なら：3列 */\n@media (min-width: 900px) {\n    .grid { grid-template-columns: repeat(3, 1fr); }\n    .now::before { content: "💻 パソコン：3列"; }\n}`,
    stack: true,
    widths: [[375, "📱 375px"], [700, "📟 700px"], [1000, "💻 1000px"]],
    stack: true,
    missions: ["スライダーで、600px と 900px のところで切りかわるのを見つけよう", "③の 3 を 4 にすると、パソコンだけ4列になる"],
    height: 330
  },
  "rs-nav": {
    title: "🧭 ナビを、スマホでは縦・広い画面では横に",
    html: `<nav>\n  <a href="#">ホーム</a>\n  <a href="#">作品</a>\n  <a href="#">お問い合わせ</a>\n</nav>`,
    baseCss: "nav{background:#1c7ed6;padding:8px;border-radius:8px}a{color:#fff;padding:6px 10px;display:block}",
    css: `nav {\n    display: flex;\n    flex-direction: column;   /* スマホ：縦 */\n}\n@media (min-width: 600px) {\n    nav {\n        flex-direction: row;  /* 600px 以上：横 */\n    }\n}`,
    stack: true,
    widths: [[375, "📱 375px"], [800, "💻 800px"]],
    height: 150
  },
  "rs-img": {
    title: "🖼 大きな画像が、スマホからはみ出す？",
    html: `<img src="${"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#74c0fc"/><text x="400" y="270" font-size="60" text-anchor="middle" fill="#fff" font-family="sans-serif">幅800pxの画像</text></svg>')}" alt="サンプル" width="800" height="500">`,
    showHtml: false,
    css: `img {\n    \n}`,
    buttons: [{ label: "はみ出さないようにする", css: `img {\n    max-width: 100%;   /* ← 親より大きくならない */\n    height: auto;      /* ← 縦横の比率を保つ */\n}` }],
    stack: true,
    widths: [[375, "📱 375px"]],
    height: 300
  },

  /* ---------- 5. CSS変数 ---------- */
  "vr-theme": {
    title: "🎨 1行で、サイト全体の色を変える",
    note: "<code>--main-color</code> の色を書きかえてみよう（例：<code>#e8590c</code>・<code>hotpink</code>・<code>green</code>）。",
    html: `<h2>🎮 ゲーム部</h2>\n<div class="card">\n  <p>作品を見てね！</p>\n  <a class="button" href="#">作品を見る</a>\n</div>\n<div class="card">\n  <p>感想をおくってね！</p>\n  <a class="button" href="#">お問い合わせ</a>\n</div>`,
    css: `:root {\n    --main-color: #1c7ed6;\n    --bg-color: #f1f3f5;\n    --text-color: #212529;\n}\n\nbody { background: var(--bg-color); color: var(--text-color); }\nh2 { color: var(--main-color); }\n.card { border: 3px solid var(--main-color); border-radius: 10px; padding: 8px 12px; margin: 8px 0; background: #fff; }\n.button { background: var(--main-color); color: #fff; padding: 4px 12px; border-radius: 999px; text-decoration: none; }`,
    buttons: [
      { label: "🧡 オレンジ", css: `:root {\n    --main-color: #e8590c;   /* ← ここだけ変えた */\n    --bg-color: #f1f3f5;\n    --text-color: #212529;\n}\n\nbody { background: var(--bg-color); color: var(--text-color); }\nh2 { color: var(--main-color); }\n.card { border: 3px solid var(--main-color); border-radius: 10px; padding: 8px 12px; margin: 8px 0; background: #fff; }\n.button { background: var(--main-color); color: #fff; padding: 4px 12px; border-radius: 999px; text-decoration: none; }` },
      { label: "🌙 ダーク", css: `:root {\n    --main-color: #ffd43b;   /* ← */\n    --bg-color: #212529;     /* ← */\n    --text-color: #f8f9fa;   /* ← */\n}\n\nbody { background: var(--bg-color); color: var(--text-color); }\nh2 { color: var(--main-color); }\n.card { border: 3px solid var(--main-color); border-radius: 10px; padding: 8px 12px; margin: 8px 0; background: #343a40; }\n.button { background: var(--main-color); color: #212529; padding: 4px 12px; border-radius: 999px; text-decoration: none; }` }
    ],
    missions: ["見出し・枠・ボタンの3か所が、<code>:root</code> の1行だけで一度に変わる"],
    stack: true,
    height: 290
  },

  /* ---------- 6. フォーム ---------- */
  "fm-form": {
    title: "📝 入力欄をクリックしたり、まちがえたりしてみよう",
    note: "メールの欄に <code>abc</code> と入れて、外をクリックしてみよう。",
    html: `<label>なまえ <input type="text" required></label>\n<label>メール <input type="email" required></label>`,
    baseCss: "label{display:block;font-weight:bold;margin-bottom:10px}input{display:block;width:100%;box-sizing:border-box;padding:8px;font-size:16px;border:2px solid #ced4da;border-radius:6px;margin-top:4px}",
    css: `input:focus {\n    border-color: #1c7ed6;\n    outline: none;\n    box-shadow: 0 0 0 4px #a5d8ff;   /* 選ばれたら光る */\n}\ninput:user-invalid {\n    border-color: #e03131;           /* 入力したあと、まちがっていたら赤 */\n}`,
    buttons: [
      { label: ":invalid にすると？", css: `input:focus {\n    border-color: #1c7ed6;\n    outline: none;\n    box-shadow: 0 0 0 4px #a5d8ff;\n}\ninput:invalid {\n    border-color: #e03131;   /* ← 開いた瞬間から赤い！ */\n}` }
    ],
    missions: [":focus：クリックすると青く光る", ":user-invalid：入力して外に出たときだけ赤くなる", ":invalid：まだ何も書いていないのに、最初から赤い"],
    stack: true,
    height: 170
  }
});
