/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "ar-methods": {
  "title": "map・filter・find・includes",
  "lang": "js",
  "frame": false,
  "js": "const memos = [\n    { id: 1, title: '買い物リスト', category: '家事', pinned: true },\n    { id: 2, title: '企画会議メモ', category: '仕事', pinned: false },\n    { id: 3, title: '読書メモ', category: '趣味', pinned: false },\n    { id: 4, title: '会議の議事録', category: '仕事', pinned: true },\n];\n\nconst titles = memos.map((memo) => memo.title);\nconsole.log(titles);",
  "buttons": [
   {
    "label": "map（変える）",
    "code": "const memos = [\n    { id: 1, title: '買い物リスト', category: '家事', pinned: true },\n    { id: 2, title: '企画会議メモ', category: '仕事', pinned: false },\n    { id: 3, title: '読書メモ', category: '趣味', pinned: false },\n    { id: 4, title: '会議の議事録', category: '仕事', pinned: true },\n];\n\nconst titles = memos.map((memo) => memo.title);\nconsole.log(titles);"
   },
   {
    "label": "filter（しぼる）",
    "code": "const memos = [\n    { id: 1, title: '買い物リスト', category: '家事', pinned: true },\n    { id: 2, title: '企画会議メモ', category: '仕事', pinned: false },\n    { id: 3, title: '読書メモ', category: '趣味', pinned: false },\n    { id: 4, title: '会議の議事録', category: '仕事', pinned: true },\n];\n\nconst pinned = memos.filter((memo) => memo.pinned);\nconsole.log(pinned.length, pinned);"
   },
   {
    "label": "find（1件さがす）",
    "code": "const memos = [\n    { id: 1, title: '買い物リスト', category: '家事', pinned: true },\n    { id: 2, title: '企画会議メモ', category: '仕事', pinned: false },\n    { id: 3, title: '読書メモ', category: '趣味', pinned: false },\n    { id: 4, title: '会議の議事録', category: '仕事', pinned: true },\n];\n\nconst memo3 = memos.find((memo) => memo.id === 3);\nconsole.log(memo3);\nconsole.log(memos.find((memo) => memo.id === 99));"
   },
   {
    "label": "includes（入っている？）",
    "code": "console.log(['家事', '仕事'].includes('仕事'));\nconsole.log('企画会議メモ'.includes('会議'));\nconsole.log('企画会議メモ'.includes('旅行'));"
   },
   {
    "label": "つなげる",
    "code": "const memos = [\n    { id: 1, title: '買い物リスト', category: '家事', pinned: true },\n    { id: 2, title: '企画会議メモ', category: '仕事', pinned: false },\n    { id: 3, title: '読書メモ', category: '趣味', pinned: false },\n    { id: 4, title: '会議の議事録', category: '仕事', pinned: true },\n];\n\nconst workTitles = memos\n    .filter((memo) => memo.category === '仕事')\n    .map((memo) => memo.title);\nconsole.log(workTitles);"
   }
  ],
  "missions": [
   "map の <code>memo.title</code> を <code>memo.id</code> にすると？",
   "filter の条件を <code>memo.category === '仕事'</code> にすると？"
  ]
 },
 "ar-str": {
  "title": "split（分ける）と trim（けずる）",
  "lang": "js",
  "frame": false,
  "js": "const tags = 'HTML CSS JavaScript'.split(' ');\nconsole.log(tags);\nconsole.log(tags.includes('CSS'));\n\nconsole.log('  会議  '.trim());",
  "missions": [
   "<code>'りんご,バナナ'.split(',')</code> は？"
  ]
 },
 "rd-render": {
  "title": "ステップ3：検索したら作り直す（完成）",
  "lang": "js",
  "height": 220,
  "stack": true,
  "baseCss": "#list{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px} input{font:inherit;padding:4px 8px;margin-bottom:6px}",
  "html": "<input type=\"search\" id=\"search\" placeholder=\"タイトルで検索\">\n<ul id=\"list\"></ul>",
  "js": "const memos = [\n    { title: '買い物リスト', category: '家事' },\n    { title: '企画会議メモ', category: '仕事' },\n    { title: '読書メモ', category: '趣味' },\n    { title: '会議の議事録', category: '仕事' },\n];\nconst list = document.getElementById('list');\nconst searchInput = document.getElementById('search');\n\nconst createCard = (memo) => {\n    const li = document.createElement('li');\n    li.className = 'card';\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = memo.category;\n    li.append(tag, ' ', memo.title);\n    return li;\n};\n\nconst render = (items) => {\n    list.textContent = '';\n    items.forEach((memo) => {\n        list.append(createCard(memo));\n    });\n};\n\nsearchInput.addEventListener('input', () => {\n    const matched = memos.filter((memo) => memo.title.includes(searchInput.value));\n    render(matched);\n});\n\nrender(memos);",
  "missions": [
   "結果の検索欄に「会議」と打とう",
   "<code>memos</code> に1件ふやすと、カードもふえる",
   "<code>list.textContent = '';</code> を消して検索すると？（どんどんふえる）"
  ],
  "dom": true,
  "css": ".card {\n    border: 2px solid #dee2e6;\n    border-radius: 10px;\n    padding: 8px;\n    background: #fff;\n}\n\n.tag {\n    background: #4263eb;\n    color: #fff;\n    border-radius: 999px;\n    padding: 0 8px;\n    font-size: 12px;\n}"
 },
 "fl-filter": {
  "title": "ボタンでしぼりこむ",
  "lang": "js",
  "height": 130,
  "stack": true,
  "baseCss": ".filters button{font:inherit;padding:3px 12px;margin:2px;border-radius:999px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .card{display:inline-block;border:2px solid #dee2e6;border-radius:10px;padding:8px 12px;margin:4px;background:#fff}",
  "html": "<div class=\"filters\">\n  <button type=\"button\" data-category=\"all\" class=\"active\">すべて</button>\n  <button type=\"button\" data-category=\"家事\">家事</button>\n  <button type=\"button\" data-category=\"仕事\">仕事</button>\n</div>\n<div class=\"card\" data-category=\"家事\">買い物リスト</div>\n<div class=\"card\" data-category=\"仕事\">企画会議メモ</div>\n<div class=\"card\" data-category=\"家事\">そうじ当番</div>\n<div class=\"card\" data-category=\"仕事\">会議の議事録</div>",
  "js": "const buttons = document.querySelectorAll('.filters button');\nconst cards = document.querySelectorAll('.card');\n\nbuttons.forEach((button) => {\n    button.addEventListener('click', () => {\n        buttons.forEach((b) => b.classList.remove('active'));\n        button.classList.add('active');\n\n        const selected = button.dataset.category;\n        cards.forEach((card) => {\n            const match = selected === 'all' || card.dataset.category === selected;\n            card.hidden = !match;\n        });\n    });\n});",
  "missions": [
   "結果のボタンを押そう",
   "<code>card.hidden = !match;</code> の <code>!</code> を消すと？（逆になる）"
  ],
  "dom": true,
  "css": ".filters button.active {\n    background: #4263eb;\n    color: #fff;\n}\n\n[hidden] {\n    display: none !important;\n}"
 },
 "fl-split": {
  "title": "タグが2つ以上あるとき",
  "lang": "js",
  "height": 120,
  "stack": true,
  "baseCss": ".filters button{font:inherit;padding:3px 12px;margin:2px;border-radius:999px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} .card{display:inline-block;border:2px solid #dee2e6;border-radius:10px;padding:8px 12px;margin:4px;background:#fff}",
  "html": "<div class=\"filters\">\n  <button type=\"button\" data-tag=\"all\" class=\"active\">すべて</button>\n  <button type=\"button\" data-tag=\"HTML\">HTML</button>\n  <button type=\"button\" data-tag=\"CSS\">CSS</button>\n  <button type=\"button\" data-tag=\"JavaScript\">JavaScript</button>\n</div>\n<div class=\"card\" data-tags=\"HTML CSS\">自己紹介ページ</div>\n<div class=\"card\" data-tags=\"JavaScript\">タイピングゲーム</div>\n<div class=\"card\" data-tags=\"HTML JavaScript\">天気ウィジェット</div>",
  "js": "const buttons = document.querySelectorAll('.filters button');\nconst cards = document.querySelectorAll('.card');\n\nbuttons.forEach((button) => {\n    button.addEventListener('click', () => {\n        buttons.forEach((b) => b.classList.remove('active'));\n        button.classList.add('active');\n\n        const selected = button.dataset.tag;\n        cards.forEach((card) => {\n            const tags = card.dataset.tags.split(' ');   // 'HTML CSS' → ['HTML', 'CSS']\n            card.hidden = !(selected === 'all' || tags.includes(selected));\n        });\n    });\n});",
  "missions": [
   "「JavaScript」を押すと、2つ残る（「天気ウィジェット」はタグが2つ）"
  ],
  "dom": true,
  "css": ".filters button.active {\n    background: #4263eb;\n    color: #fff;\n}\n\n[hidden] {\n    display: none !important;\n}"
 },
 "rd-1": {
  "title": "ステップ1：1件分のカードを作る係",
  "lang": "js",
  "height": 110,
  "stack": true,
  "baseCss": "#list{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px} input{font:inherit;padding:4px 8px;margin-bottom:6px}",
  "html": "<ul id=\"list\"></ul>",
  "js": "const memos = [\n    { title: '買い物リスト', category: '家事' },\n    { title: '企画会議メモ', category: '仕事' },\n    { title: '読書メモ', category: '趣味' },\n    { title: '会議の議事録', category: '仕事' },\n];\nconst list = document.getElementById('list');\n\n// 1件分のカードを作って返す係\nconst createCard = (memo) => {\n    const li = document.createElement('li');\n    li.className = 'card';\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = memo.category;\n    li.append(tag, ' ', memo.title);\n    return li;\n};\n\nlist.append(createCard(memos[0]));   // まず1枚だけ",
  "missions": [
   "<code>memos[0]</code> を <code>memos[2]</code> にすると？",
   "最後の行をコピーして2行にすると、2枚になる",
   "下の「いまのHTML」に、作られた <code>&lt;li class=\"card\"&gt;</code> が出る"
  ],
  "dom": true,
  "css": ".card {\n    border: 2px solid #dee2e6;\n    border-radius: 10px;\n    padding: 8px;\n    background: #fff;\n}\n\n.tag {\n    background: #4263eb;\n    color: #fff;\n    border-radius: 999px;\n    padding: 0 8px;\n    font-size: 12px;\n}"
 },
 "rd-2": {
  "title": "ステップ2：全部ならべる係（render）",
  "lang": "js",
  "height": 170,
  "stack": true,
  "baseCss": "#list{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px} input{font:inherit;padding:4px 8px;margin-bottom:6px}",
  "html": "<ul id=\"list\"></ul>",
  "js": "const memos = [\n    { title: '買い物リスト', category: '家事' },\n    { title: '企画会議メモ', category: '仕事' },\n    { title: '読書メモ', category: '趣味' },\n    { title: '会議の議事録', category: '仕事' },\n];\nconst list = document.getElementById('list');\n\n// 1件分のカードを作って返す係\nconst createCard = (memo) => {\n    const li = document.createElement('li');\n    li.className = 'card';\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = memo.category;\n    li.append(tag, ' ', memo.title);\n    return li;\n};\n\n// ★ 新しい：一覧を空にして、items から全部作る係\nconst render = (items) => {\n    list.textContent = '';\n    items.forEach((memo) => {\n        list.append(createCard(memo));\n    });\n};\n\nrender(memos);",
  "buttons": [
   {
    "label": "仕事だけ render",
    "code": "const memos = [\n    { title: '買い物リスト', category: '家事' },\n    { title: '企画会議メモ', category: '仕事' },\n    { title: '読書メモ', category: '趣味' },\n    { title: '会議の議事録', category: '仕事' },\n];\nconst list = document.getElementById('list');\n\n// 1件分のカードを作って返す係\nconst createCard = (memo) => {\n    const li = document.createElement('li');\n    li.className = 'card';\n    const tag = document.createElement('span');\n    tag.className = 'tag';\n    tag.textContent = memo.category;\n    li.append(tag, ' ', memo.title);\n    return li;\n};\n\nconst render = (items) => {\n    list.textContent = '';\n    items.forEach((memo) => {\n        list.append(createCard(memo));\n    });\n};\n\nrender(memos.filter((memo) => memo.category === '仕事'));"
   }
  ],
  "missions": [
   "<code>render</code> にわたす配列を変えるだけで、出るカードが変わる（ボタン）"
  ],
  "dom": true,
  "css": ".card {\n    border: 2px solid #dee2e6;\n    border-radius: 10px;\n    padding: 8px;\n    background: #fff;\n}\n\n.tag {\n    background: #4263eb;\n    color: #fff;\n    border-radius: 999px;\n    padding: 0 8px;\n    font-size: 12px;\n}"
 }
});
