/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "s-reload": {
  "title": "止めないと、どうなる？",
  "lang": "js",
  "height": 130,
  "baseCss": "button{font:inherit;padding:5px 14px;border-radius:8px;border:2px solid #4263eb;background:#4263eb;color:#fff;cursor:pointer} input,textarea{font:inherit;padding:4px 8px;border:2px solid #ced4da;border-radius:6px} label{display:block;font-weight:bold;margin:4px 0 2px} p{margin:6px 0} #result{color:#2b8a3e;font-weight:bold} .error{color:#d14343;font-size:14px;min-height:1.2em;margin:2px 0} .invalid{border-color:#d14343;background:#fff5f5}",
  "html": "<form id=\"memo-form\">\n  <label for=\"title\">タイトル</label>\n  <input id=\"title\" type=\"text\">\n  <button type=\"submit\">保存する</button>\n</form>\n<p id=\"result\"></p>",
  "js": "const form = document.getElementById('memo-form');\nconst titleInput = document.getElementById('title');\nconst result = document.getElementById('result');\n\nform.addEventListener('submit', (event) => {\n    result.textContent = `受け取りました：${titleInput.value}`;\n});",
  "missions": [
   "結果の欄に文字を打って「保存する」→ 一しゅん出て、すぐ消える（ページが読みこみ直された）",
   "もとにもどすには、結果の右上の「↻ 結果を最初から」"
  ],
  "dom": true
 },
 "s-stop": {
  "title": "preventDefault() で止める",
  "lang": "js",
  "height": 130,
  "baseCss": "button{font:inherit;padding:5px 14px;border-radius:8px;border:2px solid #4263eb;background:#4263eb;color:#fff;cursor:pointer} input,textarea{font:inherit;padding:4px 8px;border:2px solid #ced4da;border-radius:6px} label{display:block;font-weight:bold;margin:4px 0 2px} p{margin:6px 0} #result{color:#2b8a3e;font-weight:bold} .error{color:#d14343;font-size:14px;min-height:1.2em;margin:2px 0} .invalid{border-color:#d14343;background:#fff5f5}",
  "html": "<form id=\"memo-form\">\n  <label for=\"title\">タイトル</label>\n  <input id=\"title\" type=\"text\">\n  <button type=\"submit\">保存する</button>\n</form>\n<p id=\"result\"></p>",
  "js": "const form = document.getElementById('memo-form');\nconst titleInput = document.getElementById('title');\nconst result = document.getElementById('result');\n\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    result.textContent = `受け取りました：${titleInput.value}`;\n});",
  "missions": [
   "「保存する」→ 今度は消えない。入力も残る",
   "入力欄で <kbd>Enter</kbd> を押しても同じ",
   "<code>event.preventDefault();</code> の前に <code>//</code> をつけると？"
  ],
  "dom": true
 },
 "s-trim": {
  "title": "空白をけずる",
  "lang": "js",
  "frame": false,
  "js": "const text = '   メモ  ';\n\nconsole.log(`[${text}]`);\nconsole.log(`[${text.trim()}]`);\nconsole.log('   '.trim() === '');",
  "missions": [
   "<code>[ ]</code> でかこむと、空白が見える",
   "スペースだけは、けずると <code>''</code>（空）→ <code>true</code>"
  ]
 },
 "s-check": {
  "title": "チェックして、ダメなら return",
  "lang": "js",
  "height": 150,
  "baseCss": "button{font:inherit;padding:5px 14px;border-radius:8px;border:2px solid #4263eb;background:#4263eb;color:#fff;cursor:pointer} input,textarea{font:inherit;padding:4px 8px;border:2px solid #ced4da;border-radius:6px} label{display:block;font-weight:bold;margin:4px 0 2px} p{margin:6px 0} #result{color:#2b8a3e;font-weight:bold} .error{color:#d14343;font-size:14px;min-height:1.2em;margin:2px 0} .invalid{border-color:#d14343;background:#fff5f5}",
  "html": "<form id=\"memo-form\">\n  <label for=\"title\">タイトル（10文字まで）</label>\n  <input id=\"title\" type=\"text\">\n  <p class=\"error\" id=\"title-error\"></p>\n  <button type=\"submit\">保存する</button>\n</form>\n<p id=\"result\"></p>",
  "js": "const form = document.getElementById('memo-form');\nconst titleInput = document.getElementById('title');\nconst titleError = document.getElementById('title-error');\nconst result = document.getElementById('result');\n\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    const title = titleInput.value.trim();\n\n    if (title === '') {\n        titleError.textContent = 'タイトルを入力してください';\n        result.textContent = '';\n        return;\n    }\n    if (title.length > 10) {\n        titleError.textContent = '10文字以内で入力してください';\n        result.textContent = '';\n        return;\n    }\n\n    titleError.textContent = '';\n    result.textContent = `保存しました：${title}`;\n});",
  "missions": [
   "① 空のまま ② スペースだけ ③ 11文字以上 ④ ふつうの文字、の4つで「保存する」を押そう",
   "1つ目の <code>return;</code> を消すと、空なのに「保存しました」まで動いてしまう"
  ],
  "dom": true
 }
});
