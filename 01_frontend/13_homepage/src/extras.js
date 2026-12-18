/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "fv-svg": {
  "title": "ファビコンを作ろう（favicon.svg の中身）",
  "lang": "html",
  "height": 200,
  "stack": true,
  "baseCss": "body{background:#f1f3f5} .tab{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:10px 10px 0 0;padding:8px 14px;font-size:14px;box-shadow:0 -1px 3px rgb(0 0 0 / .1)} .tab svg{width:18px;height:18px} .big{margin-top:10px} .big svg{width:110px;height:110px}",
  "html": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\">\n  <rect width=\"64\" height=\"64\" rx=\"14\" fill=\"#2f7d6d\"/>\n  <text x=\"32\" y=\"44\" font-size=\"34\" font-family=\"sans-serif\"\n        font-weight=\"bold\" fill=\"#ffffff\" text-anchor=\"middle\">T</text>\n</svg>",
  "js": "const svg = document.querySelector('svg');\nif (svg) {\n    const tab = document.createElement('div');\n    tab.className = 'tab';\n    tab.innerHTML = svg.outerHTML + ' ホーム | 山田 太郎 ✕';\n    const big = document.createElement('div');\n    big.className = 'big';\n    big.append(svg);\n    document.body.append(tab, big);\n}",
  "missions": [
   "<code>fill=\"#2f7d6d\"</code>（四角の色）と、<code>T</code>（文字）を自分のものにしよう",
   "<code>rx=\"14\"</code> を <code>32</code> にすると丸になる",
   "できたら、この中身を <code>img/favicon.svg</code> という名前で保存する"
  ]
 },
 "ogp": {
  "title": "送ったときのカードを見てみよう",
  "lang": "html",
  "height": 250,
  "stack": true,
  "baseCss": ".card{max-width:360px;border:1px solid #dee2e6;border-radius:12px;overflow:hidden;background:#fff;font-size:14px} .card .img{height:120px;background:#2f7d6d center/cover;display:grid;place-items:center;color:#fff;font-size:40px} .card .t{font-weight:bold;padding:8px 12px 0} .card .d{color:#868e96;padding:2px 12px 10px} .chat{background:#e7f5ff;padding:10px;border-radius:12px} .chat .me{font-size:13px;color:#495057;margin-bottom:6px}",
  "html": "<meta property=\"og:title\" content=\"ホーム | 山田 太郎\">\n<meta property=\"og:description\" content=\"Webを勉強中の山田太郎のホームページです。\">\n<meta property=\"og:image\" content=\"🚀\">",
  "js": "const get = (p) => (document.querySelector(`meta[property=\"${p}\"]`) || {}).content || '（なし）';\nconst chat = document.createElement('div');\nchat.className = 'chat';\nchat.innerHTML = '<div class=\"me\">💬 チャットで URL を送ると…</div><div class=\"card\"><div class=\"img\"></div><div class=\"t\"></div><div class=\"d\"></div></div>';\nchat.querySelector('.img').textContent = get('og:image');\nchat.querySelector('.t').textContent = get('og:title');\nchat.querySelector('.d').textContent = get('og:description');\ndocument.body.append(chat);",
  "note": "本物の <code>og:image</code> は画像のURLを書きます（ここでは絵文字で代わりにしています）。",
  "missions": [
   "<code>content=\"…\"</code> の中を、自分のHPの名前と説明にしよう",
   "1行消すと、カードのどこが「（なし）」になる？"
  ]
 }
});
