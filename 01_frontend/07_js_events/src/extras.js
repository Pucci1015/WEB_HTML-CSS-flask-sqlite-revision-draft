/* 07_js_events：クリックしたとき、イベントは「内側 → 外側」へ伝わる（バブリング） */
(function () {
  const { h, sleep, put } = WB;
  const el = h(`<div class="wb"><div class="wb-title">🫧 動かして確かめる：イベントは、親へ伝わっていく（バブリング）</div>
    <div class="wb-pg"><div class="bub" style="padding:10px"></div><div><div class="wb-pg-out bub-log" style="min-height:120px;font-size:14px">👆 左の「ボタン」「中の箱」「外の箱」のどれかをクリックしてください</div>
    <label style="display:block;margin-top:8px"><input type="checkbox" class="bub-stop"> 中の箱のイベントで <code>event.stopPropagation()</code> を呼ぶ</label></div></div></div>`);
  const box = el.querySelector(".bub"); box.style.cssText = "padding:10px";
  box.innerHTML = `<div data-n="外の箱（div#outer）" class="bub-n" style="border:3px solid #868e96;border-radius:10px;padding:14px;background:#f8f9fa">外の箱
    <div data-n="中の箱（div#inner）" class="bub-n" style="border:3px solid #4c6ef5;border-radius:10px;padding:14px;margin-top:6px;background:#edf2ff">中の箱
      <div style="margin-top:6px"><button data-n="ボタン（button#btn）" class="bub-n" style="padding:4px 12px;border:3px solid #e8590c;border-radius:8px;background:#fff4e6;cursor:pointer">ボタン</button></div></div></div>`;
  const log = el.querySelector(".bub-log"), stop = el.querySelector(".bub-stop");
  let busy = false;
  box.addEventListener("click", async (e) => {
    const target = e.target.closest(".bub-n"); if (!target || busy) return; busy = true;
    log.innerHTML = `<b>${target.dataset.n}</b> をクリック！<br>`;
    const path = []; for (let n = target; n; n = n.parentElement && n.parentElement.closest(".bub-n")) path.push(n);
    for (const n of path) {
      const old = n.style.boxShadow; n.style.boxShadow = "0 0 0 6px #ffe066"; log.innerHTML += `➡️ ${n.dataset.n} の <code>click</code> イベントが起きた<br>`;
      await sleep(700); n.style.boxShadow = old;
      if (stop.checked && n.dataset.n.startsWith("中の箱")) { log.innerHTML += `✋ <code>stopPropagation()</code> で、ここで<b>止まった</b>（外の箱には伝わらない）<br>`; break; }
    }
    busy = false;
  });
  put(3, el, { after: "イベントオブジェクト", tag: ".tl" });
})();
/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "e-click": {
  "title": "押したら、文字が変わる",
  "lang": "js",
  "height": 110,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<button type=\"button\" id=\"hello-button\">押してみてください</button>\n<p id=\"message\">まだ押されていません</p>",
  "js": "const helloButton = document.getElementById('hello-button');\nconst message = document.getElementById('message');\n\nhelloButton.addEventListener('click', () => {\n    message.textContent = '押されました';\n});",
  "missions": [
   "結果のボタンを押してみよう",
   "<code>'押されました'</code> を書きかえて、もう一度押そう",
   "<code>console.log('押した！');</code> を { } の中に足すと？"
  ],
  "dom": true
 },
 "e-count": {
  "title": "押した回数を数える",
  "lang": "js",
  "height": 110,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<button type=\"button\" id=\"count-button\">押してみてください</button>\n<p id=\"count-output\">まだ押されていません</p>",
  "js": "const countButton = document.getElementById('count-button');\nconst countOutput = document.getElementById('count-output');\nlet count = 0;\n\ncountButton.addEventListener('click', () => {\n    count++;\n    countOutput.textContent = `${count}回押されました`;\n});",
  "buttons": [
   {
    "label": "let を中に入れると？",
    "code": "const countButton = document.getElementById('count-button');\nconst countOutput = document.getElementById('count-output');\n\ncountButton.addEventListener('click', () => {\n    let count = 0;   // 押すたびに 0 から\n    count++;\n    countOutput.textContent = `${count}回押されました`;\n});"
   }
  ],
  "missions": [
   "何回か押そう",
   "ボタン：<code>let count = 0;</code> を中に入れると、ずっと「1回」のまま"
  ],
  "dom": true
 },
 "e-toggle": {
  "title": "クラスをつけ外しする",
  "lang": "js",
  "height": 130,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<button type=\"button\" id=\"toggle-button\">色を切り替える</button>\n<p class=\"box\" id=\"box\">このボックスの色が切り替わります</p>",
  "css": ".highlight { background: #fff3bf; font-weight: bold; }\n\n.highlight {\n    background: #fff3bf;\n    font-weight: bold;\n}",
  "js": "const toggleButton = document.getElementById('toggle-button');\nconst box = document.getElementById('box');\n\ntoggleButton.addEventListener('click', () => {\n    box.classList.toggle('highlight');\n});",
  "missions": [
   "押すたびに、黄色になったり、もどったりする",
   "色はCSSの <code>.highlight</code> が決めている（JavaScriptはクラスをつけるだけ）"
  ],
  "dom": true
 },
 "e-input": {
  "title": "打つたびに表示する",
  "lang": "js",
  "height": 100,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<label>名前 <input id=\"name-input\" type=\"text\"></label>\n<p>こんにちは、<span id=\"name-output\"></span>さん</p>",
  "js": "const nameInput = document.getElementById('name-input');\nconst nameOutput = document.getElementById('name-output');\n\nnameInput.addEventListener('input', () => {\n    nameOutput.textContent = nameInput.value;\n});",
  "buttons": [
   {
    "label": "'change' にすると？",
    "code": "const nameInput = document.getElementById('name-input');\nconst nameOutput = document.getElementById('name-output');\n\nnameInput.addEventListener('change', () => {\n    nameOutput.textContent = nameInput.value;\n});"
   }
  ],
  "missions": [
   "結果の入力欄に名前を打とう",
   "ボタン：<code>'change'</code> だと、Enter を押すか、外をクリックしたときだけ変わる"
  ],
  "dom": true
 },
 "e-counter": {
  "title": "文字数カウンター",
  "lang": "js",
  "height": 130,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<textarea id=\"body\" rows=\"2\" cols=\"30\"></textarea>\n<p><span id=\"count\">0</span>文字（10文字まで）</p>",
  "css": ".over { color: #d14343; font-weight: bold; }\n\n.over {\n    color: #d14343;\n    font-weight: bold;\n}",
  "js": "const textarea = document.getElementById('body');\nconst counter = document.getElementById('count');\n\ntextarea.addEventListener('input', () => {\n    const length = textarea.value.length;\n    counter.textContent = length;\n    counter.classList.toggle('over', length > 10);\n});",
  "missions": [
   "11文字打つと、数字が赤くなる。消すと、もどる",
   "<code>10</code> を <code>5</code> にしてみよう"
  ],
  "dom": true
 },
 "e-types": {
  "title": "イベント名を変えてみよう",
  "lang": "js",
  "height": 120,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<button type=\"button\" id=\"btn\">ここをさわる</button>\n<p id=\"log\">（ここに出ます）</p>",
  "js": "const btn = document.getElementById('btn');\nconst log = document.getElementById('log');\nlet n = 0;\n\nbtn.addEventListener('click', () => {\n    n++;\n    log.textContent = `click が起きた（${n}回目）`;\n});",
  "buttons": [
   {
    "label": "click",
    "code": "const btn = document.getElementById('btn');\nconst log = document.getElementById('log');\nlet n = 0;\n\nbtn.addEventListener('click', () => {\n    n++;\n    log.textContent = `click が起きた（${n}回目）`;\n});"
   },
   {
    "label": "mouseenter",
    "code": "const btn = document.getElementById('btn');\nconst log = document.getElementById('log');\nlet n = 0;\n\nbtn.addEventListener('mouseenter', () => {\n    n++;\n    log.textContent = `mouseenter が起きた（${n}回目）`;\n});"
   },
   {
    "label": "dblclick",
    "code": "const btn = document.getElementById('btn');\nconst log = document.getElementById('log');\nlet n = 0;\n\nbtn.addEventListener('dblclick', () => {\n    n++;\n    log.textContent = `dblclick が起きた（${n}回目）`;\n});"
   }
  ],
  "missions": [
   "ボタンでイベント名を変えて、結果のボタンをさわってみよう（dblclick ＝ ダブルクリック）"
  ],
  "dom": true
 },
 "e-key": {
  "title": "押したキーを調べる",
  "lang": "js",
  "height": 100,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<input id=\"key-input\" type=\"text\" placeholder=\"ここでキーを押してみる\">\n<p id=\"key-output\"></p>",
  "js": "const keyInput = document.getElementById('key-input');\nconst keyOutput = document.getElementById('key-output');\n\nkeyInput.addEventListener('keydown', (event) => {\n    keyOutput.textContent = `押されたキー：${event.key}`;\n    console.log(event.type, event.key);\n});",
  "missions": [
   "結果の入力欄で、Enter・矢印キー・Shift を押してみよう",
   "ボタン「Enter のときだけ」：<code>if (event.key === 'Enter') { … }</code> で、Enter を押したときだけ文字を出す"
  ],
  "buttons": [
   {
    "label": "Enter のときだけ",
    "code": "const keyInput = document.getElementById('key-input');\nconst keyOutput = document.getElementById('key-output');\n\nkeyInput.addEventListener('keydown', (event) => {\n    if (event.key === 'Enter') {\n        keyOutput.textContent = `送信：${keyInput.value}`;\n        keyInput.value = '';\n    }\n});"
   }
  ],
  "dom": true
 },
 "e-hover": {
  "title": "乗せると説明が出る",
  "lang": "js",
  "height": 110,
  "baseCss": "button{font:inherit;padding:6px 14px;border-radius:8px;border:2px solid #4263eb;background:#fff;color:#4263eb;cursor:pointer} p{margin:8px 0} .highlight{background:#fff3bf;font-weight:bold} .over{color:#d14343;font-weight:bold} .box{padding:12px;border:2px solid #ced4da;border-radius:8px;transition:.2s} input,textarea{font:inherit;padding:4px 8px} #tip{background:#343a40;color:#fff;display:inline-block;padding:4px 10px;border-radius:6px} #tip:empty{display:none}",
  "html": "<button type=\"button\" id=\"tip-button\">新規作成</button>\n<p id=\"tip\"></p>",
  "js": "const tipButton = document.getElementById('tip-button');\nconst tip = document.getElementById('tip');\n\ntipButton.addEventListener('mouseenter', () => {\n    tip.textContent = 'メモを新しく作ります';\n});\ntipButton.addEventListener('mouseleave', () => {\n    tip.textContent = '';\n});",
  "missions": [
   "結果のボタンにマウスを乗せる・外す",
   "ボタン「focus／blur も足す」→ 結果の白いところをクリックしてから <kbd>Tab</kbd> キーで選ぶと、マウスなしでも説明が出る"
  ],
  "buttons": [
   {
    "label": "focus／blur も足す",
    "code": "const tipButton = document.getElementById('tip-button');\nconst tip = document.getElementById('tip');\n\nconst showTip = () => {\n    tip.textContent = 'メモを新しく作ります';\n};\nconst hideTip = () => {\n    tip.textContent = '';\n};\n\ntipButton.addEventListener('mouseenter', showTip);   // マウスを乗せた\ntipButton.addEventListener('mouseleave', hideTip);   // マウスを外した\ntipButton.addEventListener('focus', showTip);        // Tab キーで選んだ\ntipButton.addEventListener('blur', hideTip);         // ほかへ移った"
   }
  ],
  "dom": true
 },
 "e-move": {
  "title": "🎮 矢印キーでネコを動かそう",
  "lang": "js",
  "height": 190,
  "stack": true,
  "html": "<p>↓ 結果のどこかをクリックしてから、矢印キー（← ↑ → ↓）を押してね</p>\n<div id=\"stage\">\n  <div id=\"player\">🐱</div>\n</div>",
  "css": "#stage {\n    position: relative;\n    height: 130px;\n    background: #d3f9d8;\n    border-radius: 8px;\n    overflow: hidden;\n}\n\n#player {\n    position: absolute;\n    font-size: 32px;\n    transition: left 0.1s, top 0.1s;\n}",
  "js": "const player = document.getElementById('player');\nlet x = 20;\nlet y = 40;\n\n// x と y の場所に、ネコをかく\nconst draw = () => {\n    player.style.left = `${x}px`;\n    player.style.top = `${y}px`;\n};\n\ndocument.addEventListener('keydown', (event) => {\n    if (event.key === 'ArrowRight') {\n        x += 20;\n    } else if (event.key === 'ArrowLeft') {\n        x -= 20;\n    } else if (event.key === 'ArrowUp') {\n        y -= 20;\n    } else if (event.key === 'ArrowDown') {\n        y += 20;\n    }\n    draw();\n});\n\ndraw();",
  "buttons": [
   {
    "label": "スペースでジャンプ",
    "code": "const player = document.getElementById('player');\nlet x = 20;\nlet y = 80;\n\nconst draw = () => {\n    player.style.left = `${x}px`;\n    player.style.top = `${y}px`;\n};\n\ndocument.addEventListener('keydown', (event) => {\n    if (event.key === 'ArrowRight') {\n        x += 20;\n    } else if (event.key === 'ArrowLeft') {\n        x -= 20;\n    } else if (event.key === ' ') {\n        y = 20;                 // とび上がる\n        setTimeout(() => {\n            y = 80;             // 0.3秒後に、もどる\n            draw();\n        }, 300);\n    }\n    draw();\n});\n\ndraw();"
   }
  ],
  "missions": [
   "<code>20</code> を <code>50</code> にすると、1回で動くはばが大きくなる",
   "<code>'🐱'</code> を HTML で別の絵文字にしてみよう",
   "「いまのHTML」で、<code>style=\"left: …\"</code> が変わっていくのを見よう"
  ],
  "dom": true
 }
});
