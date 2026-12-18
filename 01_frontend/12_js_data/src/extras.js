/* 12_js_data：fetch() とは何か（待たずに進む）／ JSON をやり取りして画面にするまで */
(function () {
  const { h, sleep, put, makeFlow } = WB;

  put(2, makeFlow(h("<div></div>"), {
    title: "🎬 動かして確かめる：fetch() で、データを読み込んで画面に出すまで",
    nodes: [{ id: "j", emoji: "🟨", name: "JavaScript", sub: "script.js" }, { id: "s", emoji: "🗄️", name: "サーバー", sub: "memos.json" }, { id: "d", emoji: "🖼️", name: "画面（DOM）", sub: "ul#list" }],
    steps: [
      { text: "<code>fetch('data/memos.json')</code> … サーバーに<b>データをください</b>とリクエストする", run: async (f) => { f.mark("j"); await f.send("j", "s", "✉️", "GET /data/memos.json"); f.mark("s"); } },
      { text: "待っている間も、JavaScript は<b>止まらず</b>、次の行や他の処理を続けられる（これが<b>非同期</b>）", run: async (f) => { f.mark("j"); f.say("j", "他の処理も進む ⚙️"); await sleep(1300); } },
      { text: "サーバーが、<b>JSON</b>（文字で書かれたデータ）をレスポンスで返す", run: async (f) => { f.mark("s"); await f.send("s", "j", "📃", '[{"title":"牛乳"}, …]'); } },
      { text: "<code>await response.json()</code> で、文字（JSON）を<b>JavaScript の配列・オブジェクトに変換</b>する", run: async (f) => { f.mark("j"); f.say("j", "文字 → 配列"); await sleep(1300); } },
      { text: "配列を使って <code>textContent</code> や <code>createElement</code> で DOM を作り、<b>ページを再読み込みせずに</b>画面を更新する（Ajax）", run: async (f) => { f.mark("j"); await f.send("j", "d", "🧱", "li を追加"); f.mark("d"); f.say("d", "✅ 一覧が表示された"); } }
    ]
  }), "top");

  const lanes = [
    { label: "同期（待つ）", bars: [{ cls: "a", s: 0, d: 15, t: "fetch 開始" }, { cls: "w", s: 15, d: 45, t: "⏳ 待つ間、画面が固まる" }, { cls: "g", s: 60, d: 20, t: "表示" }] },
    { label: "非同期（fetch）", bars: [{ cls: "a", s: 0, d: 15, t: "fetch 開始" }, { cls: "a", s: 15, d: 45, t: "他の処理・クリックにも反応" }, { cls: "g", s: 60, d: 20, t: "表示" }], net: { s: 15, d: 45, t: "🌐 通信中" } }
  ];
  const el = h(`<div class="wb"><div class="wb-title">⏱️ 時間の流れで比べる：同期と非同期</div>${lanes.map((l) => `<div class="tl-row"><div class="tl-lane">${l.label}</div>${l.bars.map((b) => `<div class="tl-bar ${b.cls}" style="left:${b.s}%;width:${b.d}%">${b.t}</div>`).join("")}</div>${l.net ? `<div class="tl-row"><div class="tl-lane">ネットワーク</div><div class="tl-bar n" style="left:${l.net.s}%;width:${l.net.d}%">${l.net.t}</div></div>` : ""}`).join("")}
    <div class="wb-ctl"><button class="main tl-go">▶ 再生</button><button class="tl-reset">↺ もどす</button></div></div>`);
  const bars = [...el.querySelectorAll(".tl-bar")];
  const reset = () => bars.forEach((b) => { b.getAnimations().forEach((a) => a.cancel()); b.style.transform = "scaleX(0)"; });
  el.querySelector(".tl-reset").onclick = reset;
  el.querySelector(".tl-go").onclick = () => { reset(); bars.forEach((b) => { const s = parseFloat(b.style.left); b.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 700, delay: s * 35, fill: "forwards", easing: "linear" }); }); };
  put(2, el, "top");
})();
/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "j-rules": {
  "stack": true,
  "title": "ルール違反を見つけよう",
  "lang": "js",
  "frame": false,
  "js": "const text = '{\"city\": \"東京\", \"zip\": \"100-0001\"}';\nconst data = JSON.parse(text);\nconsole.log(data.city);",
  "buttons": [
   {
    "label": "' を使う",
    "code": "const text = \"{'city': '東京'}\";\nconst data = JSON.parse(text);\nconsole.log(data.city);"
   },
   {
    "label": "キーに \" がない",
    "code": "const text = '{city: \"東京\"}';\nconst data = JSON.parse(text);\nconsole.log(data.city);"
   },
   {
    "label": "最後に ,",
    "code": "const text = '{\"city\": \"東京\",}';\nconst data = JSON.parse(text);\nconsole.log(data.city);"
   }
  ],
  "missions": [
   "ボタンのルール違反は、どれも <b>エラー</b>（読みこめない）になる"
  ]
 },
 "j-json": {
  "title": "文字にする・もどす",
  "lang": "js",
  "frame": false,
  "js": "const memo = { id: 1, title: '買い物リスト', pinned: true };\n\nconst json = JSON.stringify(memo);\nconsole.log(json);\nconsole.log(typeof json);\n\nconst back = JSON.parse(json);\nconsole.log(back.title);",
  "missions": [
   "<code>typeof json</code> は string（ただの文字）",
   "<code>memo</code> に <code>tags: ['家事', '急ぎ']</code> を足すと？"
  ]
 },
 "f-fetch": {
  "stack": true,
  "title": "ステップ2：届いた配列から一覧を作る",
  "lang": "js",
  "height": 120,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} .done span{text-decoration:line-through;color:#adb5bd}",
  "files": {
   "data/memos.json": [
    {
     "id": 1,
     "title": "買い物リスト",
     "category": "家事"
    },
    {
     "id": 2,
     "title": "企画会議メモ",
     "category": "仕事"
    },
    {
     "id": 3,
     "title": "読書メモ",
     "category": "趣味"
    }
   ]
  },
  "wait": 800,
  "html": "<p class=\"status\" id=\"status\">読み込み中…</p>\n<ul id=\"list\"></ul>",
  "js": "const list = document.getElementById('list');\nconst statusEl = document.getElementById('status');\n\nconst loadMemos = async () => {\n    const response = await fetch('data/memos.json');\n    const memos = await response.json();\n    console.log(memos);\n    memos.forEach((memo) => {\n        const li = document.createElement('li');\n        li.textContent = `[${memo.category}] ${memo.title}`;\n        list.append(li);\n    });\n    statusEl.textContent = `${memos.length}件読み込みました`;\n};\n\nloadMemos();",
  "note": "このデモの中では、<code>data/memos.json</code> にメモが3件入っていることにしてあります（少し待ってから届きます）。",
  "missions": [
   "「読み込み中…」のあとで一覧が出る（データが届くまで少し待っている）",
   "<code>`[${memo.category}] ${memo.title}`</code> を書きかえよう"
  ],
  "dom": true
 },
 "f-await": {
  "stack": true,
  "title": "await をわすれると？",
  "lang": "js",
  "frame": false,
  "files": {
   "data/memos.json": [
    {
     "id": 1,
     "title": "買い物リスト",
     "category": "家事"
    },
    {
     "id": 2,
     "title": "企画会議メモ",
     "category": "仕事"
    },
    {
     "id": 3,
     "title": "読書メモ",
     "category": "趣味"
    }
   ]
  },
  "wait": 500,
  "js": "const loadMemos = async () => {\n    const response = await fetch('data/memos.json');\n    const memos = await response.json();\n    console.log(memos.length, '件');\n};\nloadMemos();\nconsole.log('loadMemos を呼んだ（先にこっちが出る）');",
  "buttons": [
   {
    "label": "await を消す",
    "code": "const loadMemos = async () => {\n    const response = fetch('data/memos.json');\n    console.log(response);\n    const memos = await response.json();\n    console.log(memos.length, '件');\n};\nloadMemos();"
   }
  ],
  "missions": [
   "下の行のほうが<b>先に</b>出る：待っている間も、プログラムは先に進む（非同期）",
   "ボタン：<code>await</code> がないと、まだ届いていないので <code>response.json is not a function</code>"
  ]
 },
 "f-error": {
  "stack": true,
  "title": "失敗したら、メッセージを出す",
  "lang": "js",
  "height": 90,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} li{margin:2px 0} input{font:inherit;padding:4px 8px} .done span{text-decoration:line-through;color:#adb5bd}",
  "files": {
   "data/memos.json": [
    {
     "id": 1,
     "title": "買い物リスト",
     "category": "家事"
    },
    {
     "id": 2,
     "title": "企画会議メモ",
     "category": "仕事"
    },
    {
     "id": 3,
     "title": "読書メモ",
     "category": "趣味"
    }
   ]
  },
  "wait": 600,
  "html": "<p class=\"status\" id=\"status\">読み込み中…</p>",
  "js": "const statusEl = document.getElementById('status');\n\nconst loadMemos = async (url) => {\n    try {\n        const response = await fetch(url);\n        if (!response.ok) {\n            throw new Error(`HTTP ${response.status}`);\n        }\n        const memos = await response.json();\n        statusEl.textContent = `${memos.length}件読み込みました`;\n    } catch (error) {\n        statusEl.textContent = `読み込みに失敗しました（${error.message}）`;\n        statusEl.classList.add('error');\n    }\n};\n\nloadMemos('data/memos.json');",
  "missions": [
   "最後の行のファイル名を <code>'data/memo.json'</code>（s をとる）にすると？ → 404",
   "<code>if (!response.ok) { … }</code> を消して、もう一度ためすと？"
  ],
  "dom": true,
  "css": ".error {\n    color: #d14343;\n    font-weight: bold;\n}"
 },
 "ls-basic": {
  "stack": true,
  "title": "保存して、読みこみ直す",
  "lang": "js",
  "height": 110,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} .done span{text-decoration:line-through;color:#adb5bd}",
  "storage": true,
  "html": "<input id=\"draft\" placeholder=\"なにか書いてね\" size=\"24\">\n<button type=\"button\" id=\"save\">保存</button>\n<p id=\"out\"></p>",
  "js": "const draft = document.getElementById('draft');\n\n// ページを開いたときに、保存したものを出す\ndraft.value = localStorage.getItem('draft') ?? '';\n\ndocument.getElementById('save').addEventListener('click', () => {\n    localStorage.setItem('draft', draft.value);\n    document.getElementById('out').textContent = '保存しました';\n});",
  "missions": [
   "結果の欄に書いて「保存」→ 下の黄色い箱に入る",
   "「↻ ページを読みこみ直す」を押しても、書いた文字が残っている",
   "このページ自体を <kbd>F5</kbd> で読みこみ直しても残る"
  ],
  "dom": true
 },
 "ls-json": {
  "stack": true,
  "title": "配列を保存するには",
  "lang": "js",
  "frame": false,
  "storage": true,
  "js": "const memos = ['買い物', '宿題'];\n\nlocalStorage.setItem('memos', memos);                    // そのまま\nlocalStorage.setItem('memos-json', JSON.stringify(memos)); // 文字にして\n\nconst back = JSON.parse(localStorage.getItem('memos-json'));\nconsole.log(back[1]);",
  "buttons": [
   {
    "label": "オブジェクトだと？",
    "code": "const memo = { title: '買い物' };\n\nlocalStorage.setItem('memo', memo);\nconsole.log(localStorage.getItem('memo'));"
   }
  ],
  "missions": [
   "黄色い箱：そのまま入れた <code>memos</code> は <code>買い物,宿題</code>、JSONにしたほうは <code>[\"買い物\",\"宿題\"]</code>",
   "ボタン：オブジェクトをそのまま入れると <code>[object Object]</code>（中身が消える！）"
  ]
 },
 "rd-todo": {
  "title": "ステップ4：保存する（完成）",
  "lang": "js",
  "height": 200,
  "stack": true,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} #list{padding-left:18px} #list button{font-size:13px;padding:1px 8px;margin-left:6px}",
  "storage": true,
  "html": "<form id=\"form\">\n  <input id=\"input\" placeholder=\"やること\">\n  <button type=\"submit\">追加</button>\n</form>\n<ul id=\"list\"></ul>",
  "js": "const form = document.getElementById('form');\nconst input = document.getElementById('input');\nconst list = document.getElementById('list');\n\n// ★ 新しい：保存と読みこみの係\nconst load = () => JSON.parse(localStorage.getItem('todos') ?? '[]');\nconst save = () => localStorage.setItem('todos', JSON.stringify(todos));\n\nlet todos = load();\n\nconst render = () => {\n    list.textContent = '';\n    todos.forEach((todo) => {\n        const li = document.createElement('li');\n        li.dataset.id = todo.id;\n        li.classList.toggle('done', todo.done);\n        const text = document.createElement('span');\n        text.textContent = todo.title;\n        const button = document.createElement('button');\n        button.type = 'button';\n        button.textContent = todo.done ? 'もどす' : 'できた';\n        li.append(text, button);\n        list.append(li);\n    });\n};\n\n// 追加ボタン → ① データに足す → ② 保存 → ③ 作り直す\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    const title = input.value.trim();\n    if (title === '') {\n        return;\n    }\n    todos.push({ id: Date.now(), title: title, done: false });\n    save();     // ★ 新しい\n    render();\n    form.reset();\n});\n\n// 「できた」→ ① データを変える → ② 保存 → ③ 作り直す\nlist.addEventListener('click', (event) => {\n    if (event.target.tagName !== 'BUTTON') {\n        return;\n    }\n    const id = Number(event.target.closest('li').dataset.id);\n    const todo = todos.find((t) => t.id === id);\n    todo.done = !todo.done;\n    save();     // ★ 新しい\n    render();\n});\n\nrender();   // ページを開いたとき、保存してあったものを出す",
  "missions": [
   "結果で、やることを2つ足して「できた」を押そう",
   "「↻ ページを読みこみ直す」→ 残っている。黄色い箱にJSONが見える",
   "<code>save();</code> を2つとも消すと？（読みこみ直すと消える）"
  ],
  "dom": true,
  "css": ".done span {\n    text-decoration: line-through;\n    color: #adb5bd;\n}"
 },
 "f-fetch-1": {
  "title": "ステップ1：届いたデータを console で見る",
  "lang": "js",
  "frame": false,
  "files": {
   "data/memos.json": [
    {
     "id": 1,
     "title": "買い物リスト",
     "category": "家事"
    },
    {
     "id": 2,
     "title": "企画会議メモ",
     "category": "仕事"
    },
    {
     "id": 3,
     "title": "読書メモ",
     "category": "趣味"
    }
   ]
  },
  "wait": 800,
  "js": "const loadMemos = async () => {\n    const response = await fetch('data/memos.json');   // ① ファイルをください（届くまで待つ）\n    const memos = await response.json();               // ② 中身を配列にする（待つ）\n    console.log(memos);\n};\n\nloadMemos();",
  "missions": [
   "少し待ってから、配列が出る",
   "<code>console.log(memos[0].title);</code> を足すと？"
  ]
 },
 "td-1": {
  "title": "ステップ1：データ（配列）を画面に出す",
  "lang": "js",
  "height": 120,
  "stack": true,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} .done span{text-decoration:line-through;color:#adb5bd} #list{padding-left:18px} #list button{font-size:13px;padding:1px 8px;margin-left:6px}",
  "html": "<form id=\"form\">\n  <input id=\"input\" placeholder=\"やること\">\n  <button type=\"submit\">追加</button>\n</form>\n<ul id=\"list\"></ul>",
  "js": "const form = document.getElementById('form');\nconst input = document.getElementById('input');\nconst list = document.getElementById('list');\n\nlet todos = [\n    { id: 1, title: '宿題', done: false },\n    { id: 2, title: 'そうじ', done: true },\n];\n\nconst render = () => {\n    list.textContent = '';\n    todos.forEach((todo) => {\n        const li = document.createElement('li');\n        li.textContent = todo.title;\n        list.append(li);\n    });\n};\n\nrender();",
  "missions": [
   "<code>todos</code> に1件足すと、画面も1行ふえる",
   "フォームの「追加」はまだ動かない（ステップ2）"
  ],
  "dom": true
 },
 "td-2": {
  "title": "ステップ2：フォームで足す",
  "lang": "js",
  "height": 120,
  "stack": true,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} .done span{text-decoration:line-through;color:#adb5bd} #list{padding-left:18px} #list button{font-size:13px;padding:1px 8px;margin-left:6px}",
  "html": "<form id=\"form\">\n  <input id=\"input\" placeholder=\"やること\">\n  <button type=\"submit\">追加</button>\n</form>\n<ul id=\"list\"></ul>",
  "js": "const form = document.getElementById('form');\nconst input = document.getElementById('input');\nconst list = document.getElementById('list');\n\nlet todos = [];\n\nconst render = () => {\n    list.textContent = '';\n    todos.forEach((todo) => {\n        const li = document.createElement('li');\n        li.textContent = todo.title;\n        list.append(li);\n    });\n};\n\n// ★ 新しい：追加ボタン → ① データに足す → ③ 作り直す\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    const title = input.value.trim();\n    if (title === '') {\n        return;\n    }\n    todos.push({ id: Date.now(), title: title, done: false });\n    render();\n    form.reset();\n});\n\nrender();",
  "missions": [
   "やることを打って「追加」",
   "「↻ 結果を最初から」を押すと、全部消える（まだ保存していないから）"
  ],
  "dom": true
 },
 "td-3": {
  "title": "ステップ3：「できた」ボタン",
  "lang": "js",
  "height": 120,
  "stack": true,
  "baseCss": "button{font:inherit;padding:4px 12px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .status{color:#868e96} .error{color:#d14343;font-weight:bold} li{margin:2px 0} input{font:inherit;padding:4px 8px} #list{padding-left:18px} #list button{font-size:13px;padding:1px 8px;margin-left:6px}",
  "html": "<form id=\"form\">\n  <input id=\"input\" placeholder=\"やること\">\n  <button type=\"submit\">追加</button>\n</form>\n<ul id=\"list\"></ul>",
  "js": "const form = document.getElementById('form');\nconst input = document.getElementById('input');\nconst list = document.getElementById('list');\n\nlet todos = [\n    { id: 1, title: '宿題', done: false },\n];\n\nconst render = () => {\n    list.textContent = '';\n    todos.forEach((todo) => {\n        const li = document.createElement('li');\n        li.dataset.id = todo.id;\n        li.classList.toggle('done', todo.done);\n        const text = document.createElement('span');\n        text.textContent = todo.title;\n        const button = document.createElement('button');   // ★ 新しい：ボタンも作る\n        button.type = 'button';\n        button.textContent = todo.done ? 'もどす' : 'できた';\n        li.append(text, button);\n        list.append(li);\n    });\n};\n\n// 追加ボタン → ① データに足す → ③ 作り直す\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    const title = input.value.trim();\n    if (title === '') {\n        return;\n    }\n    todos.push({ id: Date.now(), title: title, done: false });\n    render();\n    form.reset();\n});\n\n// ★ 新しい：「できた」→ ① データを変える → ③ 作り直す\nlist.addEventListener('click', (event) => {\n    if (event.target.tagName !== 'BUTTON') {\n        return;\n    }\n    const id = Number(event.target.closest('li').dataset.id);\n    const todo = todos.find((t) => t.id === id);\n    todo.done = !todo.done;\n    render();\n});\n\nrender();",
  "missions": [
   "「できた」を押すと、線が引かれて「もどす」になる",
   "「いまのHTML」で、<code>class=\"done\"</code> がつくのを見よう"
  ],
  "dom": true,
  "css": ".done span {\n    text-decoration: line-through;\n    color: #adb5bd;\n}"
 }
});
