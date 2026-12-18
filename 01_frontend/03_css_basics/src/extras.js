/* 03_css_basics：キャッシュ（CSSを直したのに反映されない） */
(function () {
  const { h, put, makeFlow } = WB;

  /* ---- キャッシュ ---- */
  put(1, makeFlow(h("<div></div>"), {
    title: "🎬 「CSSを直したのに、変わらない」ときに起きていること：キャッシュ",
    nodes: [{ id: "b", emoji: "💻", name: "ブラウザ", sub: "🗂️ キャッシュ（保存場所）" }, { id: "s", emoji: "🗄️", name: "サーバー", sub: "style.css" }],
    steps: [
      { text: "<b>初めて</b>ページを開く。ブラウザは <code>style.css</code> をリクエストし、サーバーが <b>200</b> で返す", run: async (f) => { await f.send("b", "s", "✉️", "GET /style.css"); f.mark("s"); await f.send("s", "b", "🎨", "200 + style.css"); f.say("b", "🗂️ 保存した"); } },
      { text: "<b>再読み込み</b>。ブラウザは「前回から変わった？」と、保存してある目印（ETag）を付けて聞く", run: async (f) => { f.mark("b"); await f.send("b", "s", "❓", "変わった？（If-None-Match）"); f.mark("s"); } },
      { text: "変わっていなければ、サーバーは中身を送らず <b>304 Not Modified</b>。ブラウザは<b>保存してある古い分</b>を使う（通信が速くなる）", run: async (f) => { f.mark("s"); await f.send("s", "b", "👍", "304（中身なし）"); f.say("b", "🗂️ 保存分を表示"); } },
      { text: "CSS を直したのに変わらない時は、<b>強制再読み込み</b>（<code>Ctrl+Shift+R</code>）。保存分を使わず、取り直す", run: async (f) => { f.mark("b"); f.say("b", "Ctrl+Shift+R"); await sleep(700); await f.send("b", "s", "✉️", "GET /style.css（保存分を使わない）"); f.mark("s"); await f.send("s", "b", "🎨", "200 + 新しい style.css"); f.say("b", "✅ 新しい CSS"); } }
    ]
  }), "end");
})();

/* ===== ページの中で CSS を書きかえて試す（_shared/teach.js） ===== */
const SEL_HTML = `<h1>ゲーム部</h1>\n<nav>\n    <a href="#">ホーム</a>\n    <a href="#">作品</a>\n</nav>\n<h2>お知らせ</h2>\n<p>新しいゲームを作りました。</p>\n<p>くわしくは <a href="#">こちらのページ</a> へ。</p>\n<h3>小見出し</h3>`;
const hl = (sel) => `${sel} {\n    background: #ffe066;   /* 黄色く光らせる */\n}`;
TL.mount({
  "c-first": {
    title: "🎨 色と大きさを変えてみよう",
    note: "<code>red</code> を <code>blue</code> や <code>green</code> に、<code>40px</code> を好きな数に書きかえてみよう。",
    html: `<h1>ゲーム部へようこそ</h1>\n<p>いっしょにゲームを作ろう！</p>`,
    css: `h1 {\n    color: red;\n    font-size: 40px;\n}`,
    buttons: [
      { label: "p も変える", code: `h1 {\n    color: red;\n    font-size: 40px;\n}\np {\n    color: green;\n    font-size: 24px;\n}` },
      { label: "書きまちがえると？", code: `h1 {\n    colr: red;          /* ← つづりがちがう */\n    font-size: 40px\n    background: yellow; /* ← 上の行に ; が無い */\n}` }
    ],
    missions: ["<code>{ }</code> の中に「プロパティ: 値;」を並べる", "つづりがまちがっている行や、<code>;</code> を忘れた次の行は、無視される（エラーは出ない）"],
    height: 150
  },
  "c-color": {
    title: "🌈 色の書き方",
    html: `<div class="a">名前：tomato</div>\n<div class="b">16進数：#1c7ed6</div>\n<div class="c">rgb：半とうめい</div>`,
    baseCss: "div{padding:10px;margin:6px 0;border-radius:6px;font-weight:bold}body{background:repeating-linear-gradient(45deg,#fff,#fff 10px,#eee 10px,#eee 20px)}",
    css: `.a { background: tomato; }\n.b { background: #1c7ed6; color: white; }\n.c { background: rgb(28 126 214 / 0.3); }`,
    buttons: [
      { label: "ちがう色名", code: `.a { background: gold; }\n.b { background: #e64980; color: white; }\n.c { background: rgb(28 126 214 / 0.8); }` }
    ],
    missions: ["16進数は「#赤赤緑緑青青」。VS Code では色の四角をクリックすると、色を選ぶ画面が出る", "<code>/ 0.3</code> の数を 0〜1 で変えると、すけ方が変わる（後ろのしま模様が見える）"],
    height: 170
  },
  "c-units": {
    title: "📏 単位をくらべる：画面の幅を変えてみよう",
    stack: true,
    html: `<div class="px">200px</div>\n<div class="per">50%</div>\n<div class="vw">30vw</div>`,
    baseCss: "div{background:#74c0fc;margin:6px 0;padding:4px 8px;border-radius:4px;font-weight:bold;white-space:nowrap}",
    css: `.px  { width: 200px; }  /* いつも同じ */\n.per { width: 50%; }    /* 親の半分 */\n.vw  { width: 30vw; }   /* 画面の幅の30% */`,
    widths: [[360, "📱 せまい"], [900, "💻 広い"]],
    missions: ["画面の幅を変えると、<code>px</code> は変わらず、<code>%</code> と <code>vw</code> は伸び縮みする"],
    height: 140
  },
  "c-font": {
    title: "🔤 文字の見た目",
    html: `<h2>ゲーム部の日記</h2>\n<p class="text">今日はブロック崩しにスコアを付けました。次は音を付けたいです。友だちにも遊んでもらいたいです。</p>\n<p class="title">とても長いタイトルのゲームの名前がここに入ります、どこまでも続きます</p>`,
    css: `body {\n    font-family: "Noto Sans JP", "Yu Gothic", sans-serif;\n}\n.text {\n    font-size: 1rem;\n    line-height: 1.2;\n}`,
    buttons: [
      { label: "行の間を広げる", code: `body {\n    font-family: "Noto Sans JP", "Yu Gothic", sans-serif;\n}\n.text {\n    font-size: 1rem;\n    line-height: 1.8;   /* ← 読みやすい */\n}` },
      { label: "明朝体にする", code: `body {\n    font-family: serif;   /* ← 明朝体 */\n}\n.text {\n    font-size: 1rem;\n    line-height: 1.8;\n}` },
      { label: "太さ・字間・下線", code: `h2 {\n    font-weight: 400;      /* ← ふつうの太さ */\n    letter-spacing: 0.3em; /* ← 字と字の間 */\n    text-decoration: underline wavy tomato;\n}\n.text {\n    text-align: center;    /* ← まん中そろえ */\n}` },
      { label: "長い文字を「…」に", code: `.title {\n    white-space: nowrap;      /* 折り返さない */\n    overflow: hidden;         /* はみ出しを隠す */\n    text-overflow: ellipsis;  /* 隠した所を … に */\n}` }
    ],
    missions: ["<code>line-height</code>：日本語の文章は 1.5〜1.8 が読みやすい", "<code>sans-serif</code>＝ゴシック体、<code>serif</code>＝明朝体"],
    height: 210
  },
  "c-sel": {
    title: "🔦 セレクタを変えると、光る場所が変わる",
    note: "ボタンを押す前に「どこが光るかな？」と予想してみよう。",
    html: SEL_HTML,
    css: hl("p"),
    buttons: [
      { label: "h1, h2", code: hl("h1, h2") },
      { label: "a", code: hl("a") },
      { label: "nav a", code: hl("nav a") },
      { label: "nav a:hover", code: hl("nav a:hover") + "\n/* ↑ メニューにマウスを乗せてみよう */" }
    ],
    missions: ["<code>h1, h2</code>：カンマで区切ると、両方", "<code>a</code> だと全部のリンク、<code>nav a</code> だと メニューの中のリンクだけ", "<code>:hover</code>：マウスが乗っている間だけ"],
    height: 300
  },
  "c-class": {
    title: "🏷 class で「この部品だけ」を選ぶ",
    html: `<h2 id="title">お知らせ</h2>\n<p>ふつうの段落</p>\n<p class="note">class="note" の段落</p>\n<p class="note warning">class="note warning" の段落</p>\n<div class="menu"><a href="#">メニューのリンク</a></div>\n<a href="#">ふつうのリンク</a>`,
    css: hl(".note"),
    buttons: [
      { label: ".note.warning", code: hl(".note.warning") },
      { label: ".note .warning（スペースあり）", code: hl(".note .warning") + "\n/* ↑ 「.note の中の .warning」になるので、どれも光らない */" },
      { label: ".menu a", code: hl(".menu a") },
      { label: "#title", code: hl("#title") }
    ],
    missions: ["<code>.note</code>：class に note を持つもの全部（2つ）", "<code>.note.warning</code>：両方持つもの（スペースなし）", "<code>#title</code>：id が title のもの（ページに1つだけ）"],
    height: 250
  },
  "c-deco": {
    title: "🃏 ただの箱を、カードにしよう",
    note: "①から順に押してみよう。",
    html: `<div class="card">\n    <h3>ブロック崩し</h3>\n    <span class="tag">Python</span>\n</div>`,
    baseCss: "body{background:#f1f3f5}h3{margin:0 0 6px}",
    css: `.card {\n    padding: 16px;\n}`,
    buttons: [
      { label: "① 背景", code: `.card {\n    padding: 16px;\n    background: white;\n}` },
      { label: "② 枠線", code: `.card {\n    padding: 16px;\n    background: white;\n    border: 2px solid #74c0fc;\n}` },
      { label: "③ 角丸", code: `.card {\n    padding: 16px;\n    background: white;\n    border: 2px solid #74c0fc;\n    border-radius: 12px;\n}` },
      { label: "④ 影", code: `.card {\n    padding: 16px;\n    background: white;\n    border: 2px solid #74c0fc;\n    border-radius: 12px;\n    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);\n}` },
      { label: "⑤ タグを丸く", code: `.card {\n    padding: 16px;\n    background: white;\n    border: 2px solid #74c0fc;\n    border-radius: 12px;\n    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);\n}\n.tag {\n    background: #d0ebff;\n    padding: 2px 10px;\n    border-radius: 999px;\n}` },
      { label: "⑥ グラデーション", code: `.card {\n    padding: 16px;\n    color: white;\n    background: linear-gradient(135deg, #1c7ed6, #7048e8);\n    border-radius: 12px;\n    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);\n}\n.tag {\n    background: rgb(255 255 255 / 0.3);\n    padding: 2px 10px;\n    border-radius: 999px;\n}` }
    ],
    height: 160
  },
  "c-shadow": {
    title: "🌓 影の数字を変えてみよう",
    note: "<code>box-shadow: 横 縦 ぼかし 色</code>。数字を大きくしたり、0にしたりしてみよう。",
    html: `<div class="box">影</div>`,
    baseCss: ".box{width:120px;height:80px;margin:20px auto;background:white;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:bold}body{background:#f1f3f5}",
    css: `.box {\n    box-shadow: 0 4px 12px rgb(0 0 0 / 0.2);\n}`,
    buttons: [
      { label: "右下に大きく", code: `.box {\n    box-shadow: 10px 10px 20px rgb(0 0 0 / 0.4);\n}` },
      { label: "ぼかし無し", code: `.box {\n    box-shadow: 6px 6px 0 #1c7ed6;\n}` },
      { label: "外側の輪", code: `.box {\n    box-shadow: 0 0 0 4px #ffd43b;\n}` }
    ],
    height: 150
  }
});
