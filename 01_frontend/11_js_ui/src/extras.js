/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "ui-tabs": {
  "title": "ステップ2：そのタブのパネルだけ見せる（完成）",
  "lang": "js",
  "height": 150,
  "stack": true,
  "baseCss": "button{font:inherit;cursor:pointer} .tab-list button{padding:6px 14px;border:none;border-bottom:3px solid transparent;background:none} .panel{border:2px solid #dee2e6;border-radius:8px;padding:10px;margin-top:4px}",
  "html": "<div class=\"tab-list\" id=\"tab-list\">\n  <button type=\"button\" data-panel=\"panel-skills\" class=\"active\">スキル</button>\n  <button type=\"button\" data-panel=\"panel-history\">経歴</button>\n  <button type=\"button\" data-panel=\"panel-hobby\">趣味</button>\n</div>\n<div class=\"panel\" id=\"panel-skills\">HTML / CSS / JavaScript</div>\n<div class=\"panel\" id=\"panel-history\" hidden>2026年：Webの勉強を始めた</div>\n<div class=\"panel\" id=\"panel-hobby\" hidden>マイクラ・ゲームづくり</div>",
  "js": "const tabList = document.getElementById('tab-list');\nconst tabs = tabList.querySelectorAll('button');\n\ntabList.addEventListener('click', (event) => {\n    const selected = event.target.closest('button');\n    if (!selected) {\n        return;\n    }\n    tabs.forEach((tab) => {\n        const isSelected = tab === selected;\n        tab.classList.toggle('active', isSelected);\n        // ★ 新しい：data-panel のパネルを、えらばれたときだけ見せる\n        document.getElementById(tab.dataset.panel).hidden = !isSelected;\n    });\n});",
  "missions": [
   "結果のタブを押そう",
   "HTMLに4つめのタブとパネルを足すと？（JavaScriptはそのままで動く）"
  ],
  "dom": true,
  "css": ".tab-list button.active {\n    border-bottom-color: #4263eb;\n    color: #4263eb;\n    font-weight: bold;\n}"
 },
 "ui-popover": {
  "title": "JavaScriptなしのポップアップ",
  "lang": "html",
  "height": 170,
  "baseCss": "button{font:inherit;cursor:pointer} [popover]{border:2px solid #4263eb;border-radius:10px;padding:8px 14px} .menu{margin:0;padding:0;list-style:none} .menu li{padding:4px 0}",
  "html": "<button type=\"button\" popovertarget=\"menu\">メニュー ▾</button>\n\n<div id=\"menu\" popover>\n  <ul class=\"menu\">\n    <li>コピー</li>\n    <li>名前を変える</li>\n    <li>削除</li>\n  </ul>\n</div>\n\n<p>この文は、うしろにあってもさわれます。</p>",
  "missions": [
   "結果のボタンを押す → 外をクリック、または <kbd>Esc</kbd> で閉じる",
   "<code>popover</code> を <code>popover=\"manual\"</code> にすると、外をクリックしても閉じない"
  ]
 },
 "ui-toast": {
  "title": "自動で消える通知",
  "lang": "js",
  "height": 130,
  "baseCss": "button{font:inherit;cursor:pointer} #toast{border:none;border-radius:10px;background:#212529;color:#fff;padding:10px 16px;inset:auto 12px 12px auto;margin:0}",
  "html": "<button type=\"button\" id=\"save\">保存する</button>\n<div id=\"toast\" popover=\"manual\"></div>",
  "js": "const toast = document.getElementById('toast');\nlet hideTimer = null;\n\ndocument.getElementById('save').addEventListener('click', () => {\n    toast.textContent = '保存しました ✔';\n    if (!toast.matches(':popover-open')) {\n        toast.showPopover();\n    }\n    clearTimeout(hideTimer);\n    hideTimer = setTimeout(() => {\n        toast.hidePopover();\n    }, 2000);\n});",
  "missions": [
   "結果の「保存する」を押そう。2秒で消える",
   "<code>2000</code> を <code>500</code> にすると？"
  ],
  "dom": true
 },
 "ui-modal": {
  "title": "ステップ2：押した作品の説明を入れる・暗いところで閉じる（完成）",
  "lang": "js",
  "height": 220,
  "stack": true,
  "baseCss": "button{font:inherit;cursor:pointer} .works button{padding:20px 16px;margin:4px;border:none;border-radius:10px;color:#fff;font-weight:bold} dialog{border:none;border-radius:12px;padding:0;max-width:300px} .dialog-body{padding:16px 20px} dialog::backdrop{background:rgb(0 0 0 / .6)}",
  "html": "<div class=\"works\" id=\"works\">\n  <button type=\"button\" data-title=\"メモ帳アプリ\" data-text=\"Flaskで作ったメモ帳\" style=\"background:#3f6fd1\">メモ帳アプリ</button>\n  <button type=\"button\" data-title=\"タイピング\" data-text=\"JavaScriptのゲーム\" style=\"background:#7a5af8\">タイピング</button>\n</div>\n\n<dialog id=\"work-dialog\">\n  <div class=\"dialog-body\">\n    <h2 id=\"dialog-title\"></h2>\n    <p id=\"dialog-text\"></p>\n    <button type=\"button\" id=\"dialog-close\">閉じる</button>\n  </div>\n</dialog>",
  "js": "const dialog = document.getElementById('work-dialog');\n\ndocument.getElementById('works').addEventListener('click', (event) => {\n    const button = event.target.closest('button');\n    if (!button) {\n        return;\n    }\n    document.getElementById('dialog-title').textContent = button.dataset.title;\n    document.getElementById('dialog-text').textContent = button.dataset.text;\n    dialog.showModal();\n});\n\ndocument.getElementById('dialog-close').addEventListener('click', () => dialog.close());\n\ndialog.addEventListener('click', (event) => {\n    if (event.target === dialog) {\n        dialog.close();\n    }\n});",
  "missions": [
   "結果の作品を押す → 閉じるボタン・<kbd>Esc</kbd>・暗いところ、のどれでも閉じる",
   "<code>showModal()</code> を <code>show()</code> にすると？（暗くならず、うしろもさわれる）"
  ],
  "dom": true
 },
 "ui-tabs-1": {
  "title": "ステップ1：押したタブに色をつける",
  "lang": "js",
  "height": 150,
  "stack": true,
  "baseCss": "button{font:inherit;cursor:pointer} .tab-list button{padding:6px 14px;border:none;border-bottom:3px solid transparent;background:none} .panel{border:2px solid #dee2e6;border-radius:8px;padding:10px;margin-top:4px}",
  "html": "<div class=\"tab-list\" id=\"tab-list\">\n  <button type=\"button\" data-panel=\"panel-skills\" class=\"active\">スキル</button>\n  <button type=\"button\" data-panel=\"panel-history\">経歴</button>\n  <button type=\"button\" data-panel=\"panel-hobby\">趣味</button>\n</div>\n<div class=\"panel\" id=\"panel-skills\">HTML / CSS / JavaScript</div>\n<div class=\"panel\" id=\"panel-history\" hidden>2026年：Webの勉強を始めた</div>\n<div class=\"panel\" id=\"panel-hobby\" hidden>マイクラ・ゲームづくり</div>",
  "js": "const tabList = document.getElementById('tab-list');\nconst tabs = tabList.querySelectorAll('button');\n\ntabList.addEventListener('click', (event) => {\n    const selected = event.target.closest('button');   // 押されたタブ\n    if (!selected) {\n        return;   // タブのすき間なら、何もしない\n    }\n    tabs.forEach((tab) => {\n        tab.classList.toggle('active', tab === selected);\n    });\n});",
  "missions": [
   "タブを押すと色（<code>active</code>）は動く。でも、中身はまだ変わらない",
   "「いまのHTML」で、<code>class=\"active\"</code> が移動するのを見よう"
  ],
  "dom": true,
  "css": ".tab-list button.active {\n    border-bottom-color: #4263eb;\n    color: #4263eb;\n    font-weight: bold;\n}"
 },
 "ui-modal-1": {
  "title": "ステップ1：開く・閉じる",
  "lang": "js",
  "height": 200,
  "stack": true,
  "baseCss": "button{font:inherit;cursor:pointer} .works button{padding:20px 16px;margin:4px;border:none;border-radius:10px;color:#fff;font-weight:bold} dialog{border:none;border-radius:12px;padding:0;max-width:300px} .dialog-body{padding:16px 20px} dialog::backdrop{background:rgb(0 0 0 / .6)}",
  "html": "<button type=\"button\" id=\"open\" style=\"background:#3f6fd1;color:#fff;border:none;border-radius:8px;padding:10px 16px\">作品を見る</button>\n\n<dialog id=\"work-dialog\">\n  <div class=\"dialog-body\">\n    <h2>メモ帳アプリ</h2>\n    <p>Flaskで作ったメモ帳</p>\n    <button type=\"button\" id=\"dialog-close\">閉じる</button>\n  </div>\n</dialog>",
  "js": "const dialog = document.getElementById('work-dialog');\n\ndocument.getElementById('open').addEventListener('click', () => {\n    dialog.showModal();   // 開く\n});\n\ndocument.getElementById('dialog-close').addEventListener('click', () => {\n    dialog.close();       // 閉じる\n});",
  "missions": [
   "「作品を見る」→ 閉じる。<kbd>Esc</kbd> でも閉じる",
   "「いまのHTML」で、開くと <code>&lt;dialog open&gt;</code> になる"
  ],
  "dom": true
 }
});
