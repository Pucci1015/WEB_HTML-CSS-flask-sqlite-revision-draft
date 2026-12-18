/* 01_html_basics：ページの中で HTML を書きかえて試す（_shared/teach.js） */
const IMG = (w, h, t) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#ffd8a8"/><text x="${w / 2}" y="${h / 2 + 8}" font-size="22" text-anchor="middle" font-family="sans-serif">${t}</text></svg>`);
const TABLE_CSS = "table{border-collapse:collapse}th,td{border:1px solid #adb5bd;padding:6px 12px}thead th{background:#d0ebff}caption{font-weight:bold;margin-bottom:4px}";
TL.mount({
  "h-first": {
    lang: "html",
    title: "✏️ 文字を書きかえてみよう",
    note: "左の文字を、自分の名前や好きなものに書きかえてみよう。",
    html: `<h1>こんにちは</h1>\n<p>ぼくの好きなゲームは Minecraft です。</p>`,
    buttons: [
      { label: "h1 を h2 にする", code: `<h2>こんにちは</h2>\n<p>ぼくの好きなゲームは Minecraft です。</p>` },
      { label: "終了タグを消すと？", code: `<h1>こんにちは\n<p>ぼくの好きなゲームは Minecraft です。</p>` }
    ],
    missions: ["h1 → h2 にすると、文字が少し小さくなる（見出しのレベルが下がる）", "終了タグ <code>&lt;/h1&gt;</code> を消すと、下の段落まで見出しになってしまう"],
    height: 150
  },
  "h-attr": {
    lang: "html",
    title: "🏷 属性：タグに付ける「追加の情報」",
    note: "<code>名前=\"値\"</code> の形で、開始タグの中に書きます。",
    html: `<p title="マウスを乗せると出る説明">ここにマウスを乗せてみよう</p>\n<a href="https://developer.mozilla.org/ja/">MDN へのリンク</a>`,
    buttons: [{ label: "title を書きかえる", code: `<p title="🎉 書きかえた説明が出た！">ここにマウスを乗せてみよう</p>\n<a href="https://developer.mozilla.org/ja/">MDN へのリンク</a>` }],
    missions: ["<code>title</code> 属性：マウスを乗せると、小さな説明が出る", "<code>href</code> 属性：リンクの行き先"],
    height: 110
  },
  "h-space": {
    lang: "html",
    title: "↩️ ソースで改行しても、画面では改行されない",
    html: `<p>\n    ソースでは\n    改行しているのに\n    1行で表示される\n</p>\n<p>&copy; 2026 ゲーム部</p>`,
    buttons: [
      { label: "&lt;br&gt; で改行する", code: `<p>\n    1行目<br>\n    2行目<br>\n    3行目\n</p>\n<p>&copy; 2026 ゲーム部</p>` },
      { label: "段落を分ける", code: `<p>1つ目の段落</p>\n<p>2つ目の段落</p>\n<p>&copy; 2026 ゲーム部</p>` }
    ],
    missions: ["改行やたくさんの空白は、空白1つにまとめられる", "<code>&lt;br&gt;</code> は終了タグのいらないタグ（空要素）", "<code>&amp;copy;</code> と書くと © が出る"],
    height: 150
  },
  "h-headings": {
    lang: "html",
    title: "🔠 見出しの大きさ",
    html: `<h1>h1：ページの大見出し（1つだけ）</h1>\n<h2>h2：節の見出し</h2>\n<h3>h3：小見出し</h3>\n<p>p：ふつうの文章（段落）</p>`,
    buttons: [{ label: "h4〜h6 も出す", code: `<h1>h1</h1>\n<h2>h2</h2>\n<h3>h3</h3>\n<h4>h4</h4>\n<h5>h5</h5>\n<h6>h6</h6>\n<p>p：ふつうの文章</p>` }],
    missions: ["数字が小さいほど大きい見出し", "文字を大きくしたいだけで見出しを使わない（大きさはCSSで変える）"],
    height: 230
  },
  "h-list": {
    lang: "html",
    title: "📋 強調とリスト",
    html: `<p><strong>大事なこと</strong>と、<em>ちょっと強調</em>。</p>\n\n<ul>\n    <li>剣</li>\n    <li>盾</li>\n    <li>ポーション</li>\n</ul>\n\n<ol>\n    <li>木を切る</li>\n    <li>作業台を作る</li>\n    <li>つるはしを作る</li>\n</ol>`,
    buttons: [
      { label: "ul と ol を入れかえる", code: `<p><strong>大事なこと</strong>と、<em>ちょっと強調</em>。</p>\n\n<ol>\n    <li>剣</li>\n    <li>盾</li>\n    <li>ポーション</li>\n</ol>\n\n<ul>\n    <li>木を切る</li>\n    <li>作業台を作る</li>\n    <li>つるはしを作る</li>\n</ul>` },
      { label: "リストの中にリスト", code: `<ol>\n    <li>木を切る</li>\n    <li>作業台を作る\n        <ul>\n            <li>木の板 4つ</li>\n        </ul>\n    </li>\n    <li>つるはしを作る</li>\n</ol>` },
      { label: "用語と説明（dl）", code: `<dl>\n    <dt>HTML</dt>\n    <dd>ページの部品を並べる言語</dd>\n    <dt>CSS</dt>\n    <dd>見た目を決める言語</dd>\n</dl>` }
    ],
    missions: ["<code>ul</code> は・、<code>ol</code> は 1. 2. 3.", "リストの中のリストは、<code>li</code> の中に書く", "<code>strong</code> は「大事」、<code>em</code> は「強調」"],
    height: 300
  },
  "h-linkimg": {
    lang: "html",
    title: "🔗 リンクと画像",
    html: `<a href="https://developer.mozilla.org/ja/">MDN（リンク）</a>\n\n<img src="img/sample.png" alt="サンプル画像" width="150" height="150">`,
    buttons: [
      { label: "画像の場所をまちがえる", code: `<a href="https://developer.mozilla.org/ja/">MDN（リンク）</a>\n\n<img src="sample.png" alt="サンプル画像" width="150" height="150">` },
      { label: "大きさを変える", code: `<a href="https://developer.mozilla.org/ja/">MDN（リンク）</a>\n\n<img src="img/sample.png" alt="サンプル画像" width="80" height="80">` }
    ],
    missions: ["画像の場所（src）がまちがっていると、<code>alt</code> の文字が出る", "<code>width</code>・<code>height</code> で表示の大きさを決める", "新しいタブで開くリンクは <code>target=\"_blank\" rel=\"noopener noreferrer\"</code>"],
    height: 220
  },
  "h-table": {
    lang: "html",
    title: "🧮 表を1つずつ組み立てよう",
    note: "①から順に押してみよう。",
    baseCss: TABLE_CSS,
    html: `<table>\n    <tr><td>剣</td><td>3</td></tr>\n    <tr><td>盾</td><td>1</td></tr>\n</table>`,
    buttons: [
      { label: "① 見出しの行", code: `<table>\n    <tr><th>アイテム</th><th>個数</th></tr>\n    <tr><td>剣</td><td>3</td></tr>\n    <tr><td>盾</td><td>1</td></tr>\n</table>` },
      { label: "② タイトル", code: `<table>\n    <caption>持ち物リスト</caption>\n    <tr><th>アイテム</th><th>個数</th></tr>\n    <tr><td>剣</td><td>3</td></tr>\n    <tr><td>盾</td><td>1</td></tr>\n</table>` },
      { label: "③ グループに分ける", code: `<table>\n    <caption>持ち物リスト</caption>\n    <thead>\n        <tr><th scope="col">アイテム</th><th scope="col">個数</th></tr>\n    </thead>\n    <tbody>\n        <tr><th scope="row">剣</th><td>3</td></tr>\n        <tr><th scope="row">盾</th><td>1</td></tr>\n    </tbody>\n    <tfoot>\n        <tr><th scope="row">合計</th><td>4</td></tr>\n    </tfoot>\n</table>` }
    ],
    missions: ["<code>tr</code> が1行。その中に、マスを左から並べる", "<code>th</code> は見出しのマス（太字になる）", "③ <code>thead</code>（見出し）・<code>tbody</code>（中身）・<code>tfoot</code>（合計）に分ける"],
    height: 220
  },
  "h-span": {
    lang: "html",
    title: "🔗 マスをつなげる：colspan・rowspan",
    baseCss: TABLE_CSS,
    html: `<table>\n    <tr><th>時間</th><th>月</th><th>火</th></tr>\n    <tr><td>1</td><td>国語</td><td>算数</td></tr>\n    <tr><td>2</td><td>理科</td><td>理科</td></tr>\n    <tr><td>3</td><td>体育</td><td>音楽</td></tr>\n</table>`,
    buttons: [
      { label: "横につなげる（colspan）", code: `<table>\n    <tr><th>時間</th><th>月</th><th>火</th></tr>\n    <tr><td>1</td><td>国語</td><td>算数</td></tr>\n    <tr><td>2</td><td colspan="2">理科（2日続けて）</td></tr>\n    <tr><td>3</td><td>体育</td><td>音楽</td></tr>\n</table>` },
      { label: "縦につなげる（rowspan）", code: `<table>\n    <tr><th>時間</th><th>月</th><th>火</th></tr>\n    <tr><td>1</td><td rowspan="2">図工（2時間）</td><td>算数</td></tr>\n    <tr><td>2</td><td>理科</td></tr>\n    <tr><td>3</td><td>体育</td><td>音楽</td></tr>\n</table>` }
    ],
    missions: ["つなげた分のマス（td）は書かない", "書いたままだと、表の右側にマスがはみ出す（ためしに1つ足してみよう）"],
    height: 200
  }
});
