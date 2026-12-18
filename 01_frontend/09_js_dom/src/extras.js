/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "dm-attr": {
  "title": "属性を変える",
  "lang": "js",
  "height": 140,
  "baseCss": "li{margin:3px 0} .tag{display:inline-block;background:#4263eb;color:#fff;border-radius:999px;padding:0 8px;margin-right:6px;font-size:13px} .done{color:#adb5bd;text-decoration:line-through} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px}",
  "html": "<img id=\"face\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='80' height='80' fill='%23ffd43b'/%3E%3Ccircle cx='28' cy='32' r='6'/%3E%3Ccircle cx='52' cy='32' r='6'/%3E%3Cpath d='M22 52 Q40 66 58 52' stroke='%23000' stroke-width='4' fill='none'/%3E%3C/svg%3E\" alt=\"にっこり\" width=\"80\">\n<p><a class=\"doc-link\" href=\"https://developer.mozilla.org/ja/\" data-lang=\"ja\">MDN（日本語）</a></p>",
  "js": "const face = document.getElementById('face');\nconsole.log(face.getAttribute('alt'));\n\n// face.setAttribute('src', \"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='80' height='80' fill='%2374c0fc'/%3E%3Ccircle cx='28' cy='32' r='6'/%3E%3Ccircle cx='52' cy='32' r='6'/%3E%3Cpath d='M22 60 Q40 46 58 60' stroke='%23000' stroke-width='4' fill='none'/%3E%3C/svg%3E\");\n// face.setAttribute('width', '120');\n\nconst link = document.querySelector('a.doc-link');\nconsole.log(link.getAttribute('href'));\nconsole.log(link.dataset.lang);",
  "buttons": [
   {
    "label": "絵と大きさを変える",
    "code": "const face = document.getElementById('face');\n\nface.setAttribute('src', \"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='80' height='80' fill='%2374c0fc'/%3E%3Ccircle cx='28' cy='32' r='6'/%3E%3Ccircle cx='52' cy='32' r='6'/%3E%3Cpath d='M22 60 Q40 46 58 60' stroke='%23000' stroke-width='4' fill='none'/%3E%3C/svg%3E\");\nface.setAttribute('width', '120');\nface.setAttribute('alt', 'にっこり（青）');"
   }
  ],
  "missions": [
   "<code>//</code> を消すと、絵（<code>src</code>）と大きさ（<code>width</code>）が変わる",
   "<code>link.dataset.lang</code> は、HTMLの <code>data-lang=\"ja\"</code> の値"
  ],
  "dom": true
 },
 "dm-create": {
  "title": "作って、足す",
  "lang": "js",
  "height": 110,
  "baseCss": "li{margin:3px 0} .tag{display:inline-block;background:#4263eb;color:#fff;border-radius:999px;padding:0 8px;margin-right:6px;font-size:13px} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px}",
  "html": "<ul id=\"memo-list\"></ul>",
  "js": "const list = document.getElementById('memo-list');\n\nconst li = document.createElement('li');\nli.textContent = '買い物リスト';\nlist.append(li);",
  "buttons": [
   {
    "label": "append をわすれると？",
    "code": "const list = document.getElementById('memo-list');\n\nconst li = document.createElement('li');\nli.textContent = '買い物リスト';\n// list.append(li);"
   },
   {
    "label": "クラスもつける",
    "code": "const list = document.getElementById('memo-list');\n\nconst li = document.createElement('li');\nli.textContent = '企画会議メモ';\nli.className = 'done';\nlist.append(li);"
   }
  ],
  "missions": [
   "4行をコピーして、もう1つ <code>&lt;li&gt;</code> を足してみよう",
   "HTMLには空の <code>&lt;ul&gt;</code> しかないのに、項目が出る"
  ],
  "dom": true,
  "css": ".done {\n    color: #adb5bd;\n    text-decoration: line-through;\n}"
 },
 "dm-list": {
  "title": "配列から一覧を作る",
  "lang": "js",
  "height": 130,
  "baseCss": "li{margin:3px 0} .done{color:#adb5bd;text-decoration:line-through} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px}",
  "html": "<ul id=\"memo-list\"></ul>",
  "js": "const memos = [\n    { title: '買い物リスト', category: '家事' },\n    { title: '企画会議メモ', category: '仕事' },\n    { title: '読書メモ', category: '趣味' },\n];\n\nconst list = document.getElementById('memo-list');\nmemos.forEach((memo) => {\n    const li = document.createElement('li');\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = memo.category;\n    li.append(tag, memo.title);\n    list.append(li);\n});",
  "missions": [
   "<code>memos</code> に1件ふやすと、一覧も1行ふえる（HTMLは書いていない！）"
  ],
  "dom": true,
  "css": ".tag {\n    display: inline-block;\n    background: #4263eb;\n    color: #fff;\n    border-radius: 999px;\n    padding: 0 8px;\n    margin-right: 6px;\n    font-size: 13px;\n}"
 },
 "dm-remove": {
  "title": "消す",
  "lang": "js",
  "height": 150,
  "baseCss": "li{margin:3px 0} .tag{display:inline-block;background:#4263eb;color:#fff;border-radius:999px;padding:0 8px;margin-right:6px;font-size:13px} .done{color:#adb5bd;text-decoration:line-through} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px}",
  "html": "<ul id=\"memo-list\">\n  <li>買い物リスト</li>\n  <li class=\"old\">古いメモ</li>\n  <li>企画会議メモ</li>\n</ul>\n<button type=\"button\" id=\"clear\">ぜんぶ消す</button>",
  "js": "document.querySelector('.old').remove();\n\ndocument.getElementById('clear').addEventListener('click', () => {\n    document.getElementById('memo-list').textContent = '';\n});",
  "missions": [
   "「古いメモ」が消えている",
   "結果の「ぜんぶ消す」を押そう"
  ],
  "dom": true
 },
 "dm-deleg": {
  "title": "親に1回だけ登録する",
  "lang": "js",
  "height": 170,
  "baseCss": "li{margin:3px 0} .done{color:#adb5bd;text-decoration:line-through} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px} li{cursor:pointer}",
  "html": "<ul id=\"memo-list\">\n  <li data-category=\"家事\"><span class=\"tag\">家事</span>買い物リスト</li>\n  <li data-category=\"仕事\"><span class=\"tag\">仕事</span>企画会議メモ</li>\n</ul>\n<button type=\"button\" id=\"add\">メモを足す</button>\n<p id=\"out\">メモをクリックしてください</p>",
  "js": "const list = document.getElementById('memo-list');\nconst out = document.getElementById('out');\n\nlist.addEventListener('click', (event) => {\n    const item = event.target.closest('li');\n    if (!item) {\n        return;\n    }\n    out.textContent = `${item.dataset.category}のメモがクリックされました`;\n});\n\ndocument.getElementById('add').addEventListener('click', () => {\n    const li = document.createElement('li');\n    li.dataset.category = '趣味';\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = '趣味';\n    li.append(tag, '読書メモ（あとから足した）');\n    list.append(li);\n});",
  "missions": [
   "メモをクリック（青いバッジのところでもOK）",
   "「メモを足す」で足したメモも、クリックに反応する"
  ],
  "dom": true,
  "css": ".tag {\n    display: inline-block;\n    background: #4263eb;\n    color: #fff;\n    border-radius: 999px;\n    padding: 0 8px;\n    margin-right: 6px;\n    font-size: 13px;\n}"
 },
 "dm-xss": {
  "title": "innerHTML のこわさ",
  "lang": "js",
  "height": 120,
  "baseCss": "li{margin:3px 0} .tag{display:inline-block;background:#4263eb;color:#fff;border-radius:999px;padding:0 8px;margin-right:6px;font-size:13px} .done{color:#adb5bd;text-decoration:line-through} button{font:inherit;padding:3px 10px;margin:2px;border-radius:6px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} img{border-radius:8px}",
  "html": "<p id=\"out\"></p>",
  "js": "// 人がフォームに打った文字のつもり\nconst userInput = `<img src=x onerror=\"document.body.style.background='red'; console.log('⚠ 知らないプログラムが動いた！')\">`;\n\ndocument.getElementById('out').textContent = userInput;",
  "buttons": [
   {
    "label": "innerHTML にすると？",
    "code": "// 人がフォームに打った文字のつもり\nconst userInput = `<img src=x onerror=\"document.body.style.background='red'; console.log('⚠ 知らないプログラムが動いた！')\">`;\n\ndocument.getElementById('out').innerHTML = userInput;"
   },
   {
    "label": "自分で書いたHTML",
    "code": "document.getElementById('out').innerHTML = '<b>太字</b>の文字';"
   }
  ],
  "missions": [
   "<code>textContent</code> なら、タグはただの文字",
   "ボタン「innerHTML にすると？」：画面が赤くなり、知らないプログラムが動いてしまう"
  ],
  "dom": true
 }
});
