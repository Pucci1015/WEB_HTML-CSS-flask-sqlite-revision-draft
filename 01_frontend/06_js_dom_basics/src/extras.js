/* 06_js_dom_basics：HTML → DOM ツリー → 画面。getElementById / querySelector は、ツリーから探す */
(function () {
  const { h, $, put } = WB;
  const tree = [
    ["html", [["head", [["title", []]]], ["body", [["h1#title", []], ["p.lead", []], ["ul#list", [["li.item", []], ["li.item", []], ["li.item", []]]]]]]]
  ];
  const draw = (nodes) => `<ul class="${nodes === tree ? "dt-tree" : ""}">${nodes.map(([n, kids]) => `<li><span class="dt-node" data-n="${n}">${n.replace(/^(\w+)(#.*|\..*)?$/, (m, tag, rest) => `&lt;${tag}${rest ? (rest[0] === "#" ? ` id="${rest.slice(1)}"` : ` class="${rest.slice(1)}"`) : ""}&gt;`)}</span>${kids.length ? draw(kids) : ""}</li>`).join("")}</ul>`;
  const queries = [
    { q: "document.getElementById('title')", sel: "h1#title", ret: "要素が <b>1つ</b>（<code>&lt;h1&gt;</code>）" },
    { q: "document.querySelector('.lead')", sel: "p.lead", ret: "要素が <b>1つ</b>（<code>&lt;p&gt;</code>）" },
    { q: "document.querySelector('li')", sel: "li.item:first", ret: "<b>最初の1つだけ</b>（<code>&lt;li&gt;</code>）" },
    { q: "document.querySelectorAll('.item')", sel: "li.item", ret: "要素が <b>3つ</b>（NodeList）。<code>forEach</code> で1つずつ使う" },
    { q: "document.getElementById('nothing')", sel: "", ret: "見つからない → <b>null</b>（このあと <code>.textContent</code> を書くとエラーになる）" }
  ];
  const el = h(`<div class="wb"><div class="wb-title">🌳 図で見る：ブラウザは、HTMLを「DOMツリー」にして持っている</div>
    <div class="dt-pipe"><span class="step">📄 HTML ファイル</span><span class="arrow">→ ブラウザが読む →</span><span class="step">🌳 DOM ツリー</span><span class="arrow">→ CSS を当てて配置 →</span><span class="step">🖼️ 画面</span><span class="arrow">／ JavaScript は、<b>DOMツリーを書き換えて</b>画面を変える</span></div>
    <div class="wb-pg"><div class="wb-pg-ctl"><b style="font-size:14px">▼ 要素を探してみよう</b>${queries.map((q, i) => `<button class="dt-q" data-i="${i}" style="text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:13px;padding:4px 8px;border:2px solid #adb5bd;border-radius:8px;background:#fff;cursor:pointer">${q.q}</button>`).join("")}</div>
      <div class="wb-pg-out">${draw(tree)}<div class="dt-ret wb-note">👆 ボタンを押すと、ツリーのどの要素が見つかるかが光ります</div></div></div></div>`);
  el.querySelectorAll(".dt-q").forEach((b) => (b.onclick = () => {
    const q = queries[+b.dataset.i];
    el.querySelectorAll(".dt-node").forEach((n) => n.classList.remove("hit"));
    const first = q.sel.endsWith(":first"), sel = q.sel.replace(":first", "");
    const hits = [...el.querySelectorAll(".dt-node")].filter((n) => sel && n.dataset.n === sel);
    (first ? hits.slice(0, 1) : hits).forEach((n) => n.classList.add("hit"));
    el.querySelector(".dt-ret").innerHTML = `<code>${q.q}</code> の結果：${q.ret}`;
  }));
  put(1, el, "top");
})();
/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "d-first": {
  "title": "① 見つけて ② 書きかえる",
  "lang": "js",
  "height": 130,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<h1 id=\"title\">（見出し）</h1>\n<p id=\"message\">まだ書き換わっていません</p>",
  "js": "const message = document.getElementById('message');\nmessage.textContent = 'JavaScriptで書き換えました';",
  "buttons": [
   {
    "label": "見出しも書きかえる",
    "code": "const message = document.getElementById('message');\nmessage.textContent = 'JavaScriptで書き換えました';\n\nconst title = document.getElementById('title');\ntitle.textContent = 'はじめてのDOM';"
   },
   {
    "label": "読むだけ",
    "code": "const message = document.getElementById('message');\nconsole.log(message.textContent);"
   }
  ],
  "missions": [
   "<code>'JavaScriptで書き換えました'</code> を好きな文字にしよう",
   "ボタン「見出しも書きかえる」：どの部品でも、同じ2行で書きかえられる"
  ],
  "dom": true
 },
 "d-template": {
  "title": "計算した答えを表示する",
  "lang": "js",
  "height": 90,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<p id=\"total\">（ここに合計）</p>",
  "js": "const price = 300;\nconst count = 4;\n\ndocument.getElementById('total').textContent = `${price}円 × ${count}個 = ${price * count}円`;",
  "missions": [
   "<code>count</code> を 10 にすると？",
   "最後の行は「見つける → すぐ書きかえる」を1行で書いている"
  ],
  "dom": true
 },
 "d-select": {
  "title": "どれが見つかる？",
  "lang": "js",
  "height": 210,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0} h2{font-size:18px;margin:4px 0}",
  "html": "<h1>タグ h1</h1>\n<h2 id=\"heading\">id=\"heading\"</h2>\n<p class=\"note\">class=\"note\"</p>\n<ul>\n  <li>li 1つめ</li>\n  <li>li 2つめ</li>\n</ul>",
  "js": "const el = document.querySelector('.note');\nel.textContent = '★ 見つかった！';",
  "buttons": [
   {
    "label": "'h1'",
    "code": "const el = document.querySelector('h1');\nel.textContent = '★ 見つかった！';"
   },
   {
    "label": "'#heading'",
    "code": "const el = document.querySelector('#heading');\nel.textContent = '★ 見つかった！';"
   },
   {
    "label": "'.note'",
    "code": "const el = document.querySelector('.note');\nel.textContent = '★ 見つかった！';"
   },
   {
    "label": "'li'",
    "code": "const el = document.querySelector('li');\nel.textContent = '★ 見つかった！';"
   },
   {
    "label": "getElementById",
    "code": "const el = document.getElementById('heading');   // # はつけない\nel.textContent = '★ 見つかった！';"
   }
  ],
  "missions": [
   "<code>'li'</code> は、<b>最初の1つだけ</b>が見つかる",
   "<code>#</code> や <code>.</code> を消すと、どうなる？（Console を見よう）"
  ],
  "dom": true
 },
 "d-all": {
  "title": "全部を書きかえる",
  "lang": "js",
  "height": 130,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<ul>\n  <li class=\"item\">りんご</li>\n  <li class=\"item\">バナナ</li>\n  <li class=\"item\">みかん</li>\n</ul>",
  "js": "const items = document.querySelectorAll('.item');\nconsole.log(items.length);\n\nitems.forEach((item) => {\n    item.textContent = `🍴 ${item.textContent}`;\n});",
  "missions": [
   "<code>🍴</code> を <code>⭐</code> にしてみよう",
   "<code>console.log(items[0].textContent);</code> を足すと？（番号は 0 から）"
  ],
  "dom": true
 },
 "d-class": {
  "title": "for 文で番号をつける（getElementsByClassName）",
  "lang": "js",
  "stack": true,
  "height": 130,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<ul>\n  <li class=\"veg\">にんじん</li>\n  <li class=\"veg\">だいこん</li>\n  <li class=\"veg\">ねぎ</li>\n</ul>",
  "js": "const vegs = document.getElementsByClassName('veg');   // . はつけない\n\nfor (let i = 0; i < vegs.length; i++) {\n    vegs[i].textContent = `${i + 1}. ${vegs[i].textContent}`;\n}",
  "buttons": [
   {
    "label": "forEach を使うと？",
    "code": "const vegs = document.getElementsByClassName('veg');\n\nvegs.forEach((veg) => {\n    veg.textContent = '★';\n});"
   }
  ],
  "missions": [
   "ボタン：<code>getElementsByClassName</code> の結果には <code>forEach</code> がなく、エラーになる"
  ],
  "dom": true
 },
 "d-null": {
  "title": "見つからないと？",
  "lang": "js",
  "height": 70,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<p id=\"message\">まだ書き換わっていません</p>",
  "js": "const message = document.getElementById('mesage');\nconsole.log(message);\nmessage.textContent = '書きかえました';",
  "buttons": [
   {
    "label": "つづりちがい",
    "code": "const message = document.getElementById('mesage');\nconsole.log(message);\nmessage.textContent = '書きかえました';"
   },
   {
    "label": "# のつけわすれ",
    "code": "const message = document.querySelector('message');\nconsole.log(message);\nmessage.textContent = '書きかえました';"
   },
   {
    "label": "大文字・小文字",
    "code": "const message = document.getElementById('message');\nmessage.textcontent = '書きかえました';   // エラーは出ない…"
   },
   {
    "label": "直したもの",
    "code": "const message = document.getElementById('message');\nconsole.log(message);\nmessage.textContent = '書きかえました';"
   }
  ],
  "missions": [
   "<code>console.log(message)</code> が <code>null</code> → 見つかっていない",
   "「大文字・小文字」はエラーが出ないのに、変わらない"
  ],
  "dom": true
 },
 "d-number": {
  "title": "文字のまま足すと？",
  "lang": "js",
  "height": 70,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<p>単価：<span id=\"unit-price\">1000</span>円</p>",
  "js": "const text = document.getElementById('unit-price').textContent;\n\nconsole.log(text + 500);           // 文字のまま\nconsole.log(Number(text) + 500);   // 数にしてから",
  "missions": [
   "上は <code>1000500</code>（つながっただけ）、下は <code>1500</code>（足し算）",
   "HTMLの <code>1000</code> を <code>250</code> にしてみよう"
  ],
  "dom": true
 },
 "d-append": {
  "title": "足す・消す・タグは？",
  "lang": "js",
  "height": 120,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0}",
  "html": "<p id=\"log\">開始</p>\n<p id=\"temp\">あとで消す文字</p>\n<p id=\"tag\"></p>",
  "js": "const log = document.getElementById('log');\nlog.textContent += ' → 次';\nlog.textContent += ' → 終了';\n\ndocument.getElementById('temp').textContent = '';\n\ndocument.getElementById('tag').textContent = '<b>太字</b>';",
  "missions": [
   "<code>+=</code> は「うしろに足す」、<code>= ''</code> は「消す」",
   "<code>&lt;b&gt;</code> は太字にならず、そのまま文字で出る（タグとして入れる方法は09章）"
  ],
  "dom": true
 },
 "d-child": {
  "title": "中の部品ごと消える",
  "lang": "js",
  "height": 80,
  "baseCss": "h1{font-size:22px;margin:4px 0} p{margin:6px 0} li{margin:2px 0} span{background:#ffe066;padding:2px 6px;border-radius:4px}",
  "html": "<div id=\"box\"><span>子要素1</span> <span>子要素2</span></div>",
  "js": "const box = document.getElementById('box');\nconsole.log(box.textContent);\n\n// box.textContent = '全部置き換わる';",
  "missions": [
   "最後の行の <code>//</code> を消すと、黄色い2つの部品が消えて、文字だけになる"
  ],
  "dom": true
 }
});
