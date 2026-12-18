/* 05_js_basics：（WB）変数の箱・関数の呼び出し・繰り返しを、1行ずつ動かして見る */
(function () {
  const { put, stepper } = WB;
  put(1, stepper({
    title: "👣 1行ずつ動かして確かめる：変数は「名前をつけた箱」",
    code: ["let count = 0;", "count = count + 1;", "const name = '太郎';", "console.log(name + count);"],
    steps: [
      { line: 0, vars: { count: 0 }, note: "<code>let count = 0;</code> … <b>count という名前の箱</b>を作り、<code>0</code> を入れる" },
      { line: 1, vars: { count: 1 }, note: "<code>count + 1</code> を計算し（0 + 1）、<b>count の箱の中身を 1 に入れ替える</b>" },
      { line: 2, vars: { count: 1, name: "太郎" }, note: "<code>const</code> も箱。ただし、あとから<b>中身を入れ替えられない</b>（定数）" },
      { line: 3, vars: { count: 1, name: "太郎" }, out: ["太郎1"], note: "<code>name + count</code> は、文字と数を<b>つなげた</b>文字列 <code>'太郎1'</code>。それを画面（コンソール）に出す" }
    ]
  }), { after: "変数：let と const", tag: ".tl" });
  put(2, stepper({
    title: "👣 1行ずつ動かして確かめる：関数を呼ぶと、何が起きる？",
    code: ["function add(a, b) {", "  return a + b;", "}", "const result = add(2, 3);", "console.log(result);"],
    steps: [
      { line: 3, vars: {}, note: "<code>add(2, 3)</code> … 関数を<b>呼ぶ</b>。<b>2</b> と <b>3</b> を持って、関数の中へジャンプする（0〜2行目の定義は、呼ばれるまで動かない）" },
      { line: 0, vars: { a: 2, b: 3 }, note: "関数の中では、受け取った値が <b>a = 2、b = 3</b>（引数）という箱に入る" },
      { line: 1, vars: { a: 2, b: 3 }, note: "<code>return a + b</code> … 2 + 3 = <b>5</b> を、呼び出し元に<b>返す</b>" },
      { line: 3, vars: { result: 5 }, note: "返ってきた <b>5</b> が、<code>result</code> の箱に入る（a, b の箱は、関数が終わったので消える）" },
      { line: 4, vars: { result: 5 }, out: ["5"], note: "<code>console.log(result)</code> で、<b>5</b> を出力する" }
    ]
  }), "top");
  put(3, stepper({
    title: "👣 1行ずつ動かして確かめる：for で繰り返す",
    code: ["for (let i = 0; i < 3; i++) {", "  console.log(i);", "}", "console.log('おわり');"],
    steps: [
      { line: 0, vars: { i: 0 }, note: "<b>最初に1回だけ</b> <code>let i = 0</code>。次に条件 <code>i &lt; 3</code>（0 &lt; 3）を確かめる → <b>true</b>なので、中へ" },
      { line: 1, vars: { i: 0 }, out: ["0"], note: "<code>console.log(i)</code> → <b>0</b> を出力" },
      { line: 0, vars: { i: 1 }, out: ["0"], note: "中が終わると、<code>i++</code> で <b>i が 1 増える</b>。<code>1 &lt; 3</code> → true なので、また中へ" },
      { line: 1, vars: { i: 1 }, out: ["0", "1"], note: "<b>1</b> を出力" },
      { line: 0, vars: { i: 2 }, out: ["0", "1"], note: "<code>i++</code> で i = 2。<code>2 &lt; 3</code> → true" },
      { line: 1, vars: { i: 2 }, out: ["0", "1", "2"], note: "<b>2</b> を出力" },
      { line: 0, vars: { i: 3 }, out: ["0", "1", "2"], note: "<code>i++</code> で i = 3。<code>3 &lt; 3</code> → <b>false</b>。繰り返しを<b>抜ける</b>" },
      { line: 3, vars: { i: 3 }, out: ["0", "1", "2", "おわり"], note: "繰り返しの後ろの行に進む → <b>おわり</b>（0, 1, 2 の 3 回だけ回った）" }
    ]
  }), { after: "繰り返し：for", tag: ".tl" });
})();

/* ライブエディタ（_shared/teach.js）：コードを書きかえると、すぐ結果が出る */
TL.mount({
 "js-first": {
  "title": "ボタンを押してみよう",
  "lang": "js",
  "height": 110,
  "stack": true,
  "html": "<button type=\"button\" id=\"hello-button\">押してみてください</button>\n<p id=\"message\"></p>",
  "js": "document.getElementById('hello-button').addEventListener('click', () => {\n    document.getElementById('message').textContent = 'JavaScriptが動きました！';\n});",
  "missions": [
   "<code>'JavaScriptが動きました！'</code> を、自分の好きな言葉に書きかえて、もう一度押してみよう"
  ],
  "dom": true
 },
 "js-console": {
  "title": "console.log で出してみよう",
  "lang": "js",
  "frame": false,
  "js": "console.log('こんにちは');\nconsole.log(1 + 2);\nconsole.log(10 * 3);",
  "buttons": [
   {
    "label": "文字",
    "code": "console.log('こんにちは');\nconsole.log('山田' + '太郎');"
   },
   {
    "label": "計算",
    "code": "console.log(1 + 2);\nconsole.log(7 / 2);\nconsole.log(2 * (3 + 4));"
   }
  ],
  "missions": [
   "<code>'こんにちは'</code> の中を書きかえてみよう",
   "<code>'1' + 2</code> は何になる？ 予想してから書いてみよう"
  ]
 },
 "js-error": {
  "title": "わざとまちがえてみよう",
  "lang": "js",
  "frame": false,
  "js": "const name = '太郎';\nconsole.log('1行目は動いた');\nconsole.log(nmae);\nconsole.log('ここは動かない');",
  "buttons": [
   {
    "label": "名前のまちがい",
    "code": "const name = '太郎';\nconsole.log('1行目は動いた');\nconsole.log(nmae);\nconsole.log('ここは動かない');"
   },
   {
    "label": "カッコの閉じわすれ",
    "code": "console.log('こんにちは';"
   },
   {
    "label": "直したもの",
    "code": "const name = '太郎';\nconsole.log('1行目は動いた');\nconsole.log(name);\nconsole.log('ここも動いた');"
   }
  ],
  "missions": [
   "エラーのあとの <code>'ここは動かない'</code> が出ないことを確かめよう",
   "<code>nmae</code> を <code>name</code> に直すと？"
  ]
 },
 "v-let": {
  "title": "箱の中身を入れかえる",
  "lang": "js",
  "frame": false,
  "js": "let count = 0;\nconsole.log(count);\n\ncount = count + 1;\nconsole.log(count);\n\nconst name = '太郎';\nconsole.log(name);",
  "buttons": [
   {
    "label": "const を入れかえると？",
    "code": "const name = '太郎';\nname = '花子';\nconsole.log(name);"
   },
   {
    "label": "let なら？",
    "code": "let name = '太郎';\nname = '花子';\nconsole.log(name);"
   }
  ],
  "missions": [
   "<code>count = count + 1;</code> の行を、もう1つふやすと？",
   "ボタンで、const と let のちがいを見よう"
  ]
 },
 "v-types": {
  "title": "値の種類（データ型）",
  "lang": "js",
  "frame": false,
  "js": "console.log(typeof '山田');       // 文字列\nconsole.log(typeof 42);          // 数値\nconsole.log(typeof true);        // 真偽値（はい / いいえ）\n\nconst tags = ['仕事', '重要'];   // 配列\nconsole.log(tags[0], tags.length);\n\n// オブジェクト\nconst memo = { title: '会議', pinned: false };\nconsole.log(memo.title);\nmemo.pinned = true;\nconsole.log(memo);",
  "missions": [
   "<code>tags[0]</code> を <code>tags[1]</code> にすると？",
   "<code>memo.title</code> を <code>'買い物'</code> に書きかえてみよう"
  ]
 },
 "v-tmpl": {
  "title": "文字に変数を入れる",
  "lang": "js",
  "frame": false,
  "js": "const name = '山田';\nconst tags = ['仕事', '重要'];\n\nconsole.log(`${name}さん、こんにちは`);\nconsole.log(`タグは${tags.length}個です`);\nconsole.log(`1 + 2 は ${1 + 2}`);",
  "buttons": [
   {
    "label": "' で囲むと？",
    "code": "const name = '山田';\nconsole.log('${name}さん、こんにちは');"
   }
  ],
  "missions": [
   "<code>name</code> を自分の名前にしよう",
   "ボタン：<code>`</code> ではなく <code>'</code> で囲むと、${ } はそのまま出てしまう"
  ]
 },
 "f-add": {
  "title": "3つの書き方",
  "lang": "js",
  "frame": false,
  "js": "// ① function\nfunction add(a, b) {\n    return a + b;\n}\n\n// ② アロー関数\nconst add2 = (a, b) => {\n    return a + b;\n};\n\n// ③ 1行のアロー関数\nconst add3 = (a, b) => a + b;\n\nconsole.log(add(1, 2), add2(1, 2), add3(1, 2));",
  "missions": [
   "<code>add(1, 2)</code> の数を変えてみよう",
   "<code>const greet = (name) =&gt; `こんにちは、${name}さん`;</code> を作って呼んでみよう"
  ]
 },
 "f-return": {
  "title": "return を忘れると？",
  "lang": "js",
  "frame": false,
  "js": "const double = (n) => {\n    return n * 2;\n};\nconsole.log(double(5));",
  "buttons": [
   {
    "label": "return を消す",
    "code": "const double = (n) => {\n    n * 2;\n};\nconsole.log(double(5));"
   },
   {
    "label": "1行の書き方",
    "code": "const double = (n) => n * 2;\nconsole.log(double(5));"
   }
  ],
  "missions": [
   "ボタンで return を消すと <code>undefined</code>（答えが無い）になる"
  ]
 },
 "c-if": {
  "title": "点数で分ける",
  "lang": "js",
  "frame": false,
  "js": "const score = 95;\n\nif (score >= 80) {\n    console.log('合格');\n} else if (score >= 50) {\n    console.log('もう少し');\n} else {\n    console.log('不合格');\n}",
  "buttons": [
   {
    "label": "score = 95",
    "code": "const score = 95;\n\nif (score >= 80) {\n    console.log('合格');\n} else if (score >= 50) {\n    console.log('もう少し');\n} else {\n    console.log('不合格');\n}"
   },
   {
    "label": "score = 60",
    "code": "const score = 60;\n\nif (score >= 80) {\n    console.log('合格');\n} else if (score >= 50) {\n    console.log('もう少し');\n} else {\n    console.log('不合格');\n}"
   },
   {
    "label": "score = 30",
    "code": "const score = 30;\n\nif (score >= 80) {\n    console.log('合格');\n} else if (score >= 50) {\n    console.log('もう少し');\n} else {\n    console.log('不合格');\n}"
   }
  ],
  "missions": [
   "score を 80 と 79 にすると？（ぎりぎりはどっち？）"
  ]
 },
 "c-eq": {
  "title": "=== で比べる",
  "lang": "js",
  "frame": false,
  "js": "console.log(80 === 80);     // 同じ？\nconsole.log(80 !== 80);     // ちがう？\nconsole.log(1 === '1');     // 数の1と、文字の'1'",
  "missions": [
   "<code>1 === '1'</code> が false なのは、<b>種類（型）がちがう</b>から"
  ]
 },
 "c-for": {
  "title": "くり返す",
  "lang": "js",
  "frame": false,
  "js": "for (let i = 0; i < 3; i++) {\n    console.log(`${i} 回目`);\n}\n\nlet total = 0;\nfor (let i = 1; i <= 3; i++) {\n    total += i;\n}\nconsole.log('合計', total);",
  "missions": [
   "<code>i &lt; 3</code> を <code>i &lt; 5</code> にすると？",
   "<code>i &lt;= 3</code> を <code>i &lt;= 10</code> にすると、合計は？"
  ]
 },
 "c-arr": {
  "title": "配列に足す・1つずつ取り出す",
  "lang": "js",
  "frame": false,
  "js": "const categories = ['家事', '仕事', '趣味'];\nconsole.log(categories.length);\n\ncategories.push('勉強');\nconsole.log(categories);\n\ncategories.forEach((category) => {\n    console.log(`・${category}`);\n});",
  "missions": [
   "<code>push</code> の行をふやして、好きなものを足そう",
   "<code>forEach</code> の中の <code>`・${category}`</code> を書きかえよう"
  ]
 },
 "cb-value": {
  "title": "() のある・なし",
  "lang": "js",
  "frame": false,
  "js": "const greet = (name) => `こんにちは、${name}さん`;\n\nconsole.log(typeof greet);        // () なし\nconsole.log(typeof greet('山田')); // () あり\nconsole.log(greet('山田'));",
  "missions": [
   "<code>typeof greet</code> は function（関数そのもの）、<code>typeof greet('山田')</code> は string（答えの文字）"
  ]
 },
 "cb-click": {
  "title": "押されたら、呼んでもらう",
  "lang": "js",
  "height": 70,
  "stack": true,
  "html": "<button type=\"button\">押してね</button>",
  "js": "const sayHi = () => {\n    console.log('やあ！');\n};\n\nconst button = document.querySelector('button');\nbutton.addEventListener('click', sayHi);   // 押されたら sayHi を呼んでね",
  "buttons": [
   {
    "label": "その場で作ってわたす",
    "code": "const button = document.querySelector('button');\nbutton.addEventListener('click', () => {\n    console.log('押された！');\n});"
   },
   {
    "label": "() をつけてしまうと？",
    "code": "const sayHi = () => {\n    console.log('やあ！');\n};\n\nconst button = document.querySelector('button');\nbutton.addEventListener('click', sayHi());  // () をつけた"
   }
  ],
  "missions": [
   "ボタンを何回か押してみよう。押した回数だけ「やあ！」が出る",
   "ボタン「() をつけてしまうと？」：開いたとたんに1回だけ出て、<b>押しても出なくなる</b>。<code>sayHi()</code> は「いま呼ぶ」という意味だから",
   "<code>document.querySelector</code> と <code>addEventListener</code> は、06・07章でくわしくやります"
  ]
 },
 "cb-timer": {
  "title": "2秒たったら、呼んでもらう",
  "lang": "js",
  "frame": false,
  "js": "console.log('① タイマーをセット');\n\nsetTimeout(() => {\n    console.log('③ 2秒たった！');\n}, 2000);   // 2000ミリ秒 ＝ 2秒\n\nconsole.log('② 待っているあいだに、ほかのことをする');",
  "buttons": [
   {
    "label": "爆弾ゲーム",
    "code": "console.log('💣 3秒後に爆発します');\n\nsetTimeout(() => {\n    console.log('…1');\n}, 2000);\n\nsetTimeout(() => {\n    console.log('💥 ドカーン！');\n}, 3000);"
   }
  ],
  "missions": [
   "出てくる順番は ①→②→③。③は<b>あとで</b>呼ばれる",
   "「↻ 結果を最初から」で、もう一度見てみよう",
   "<code>2000</code> を <code>5000</code> にすると？"
  ]
 },
 "cb-pick": {
  "title": "えらび方をわたす",
  "lang": "js",
  "frame": false,
  "stack": true,
  "js": "const memos = [\n    { title: '算数の宿題', category: '勉強', done: false },\n    { title: '部屋のそうじ', category: '家', done: true },\n    { title: '漢字ドリル', category: '勉強', done: true },\n    { title: 'ゲームの練習', category: '遊び', done: false },\n];\n\n// えらぶ係：test(m) が true のものだけ集める\nconst pick = (list, test) => {\n    const result = [];\n    list.forEach((m) => {\n        if (test(m)) {\n            result.push(m.title);\n        }\n    });\n    return result;\n};\n\nconsole.log(pick(memos, (m) => m.category === '勉強'));\nconsole.log(pick(memos, (m) => m.done === true));",
  "buttons": [
   {
    "label": "まだ終わっていないもの",
    "code": "const memos = [\n    { title: '算数の宿題', category: '勉強', done: false },\n    { title: '部屋のそうじ', category: '家', done: true },\n    { title: '漢字ドリル', category: '勉強', done: true },\n    { title: 'ゲームの練習', category: '遊び', done: false },\n];\n\n// えらぶ係：test(m) が true のものだけ集める\nconst pick = (list, test) => {\n    const result = [];\n    list.forEach((m) => {\n        if (test(m)) {\n            result.push(m.title);\n        }\n    });\n    return result;\n};\n\nconsole.log(pick(memos, (m) => m.done === false));"
   },
   {
    "label": "遊び のもの",
    "code": "const memos = [\n    { title: '算数の宿題', category: '勉強', done: false },\n    { title: '部屋のそうじ', category: '家', done: true },\n    { title: '漢字ドリル', category: '勉強', done: true },\n    { title: 'ゲームの練習', category: '遊び', done: false },\n];\n\n// えらぶ係：test(m) が true のものだけ集める\nconst pick = (list, test) => {\n    const result = [];\n    list.forEach((m) => {\n        if (test(m)) {\n            result.push(m.title);\n        }\n    });\n    return result;\n};\n\nconsole.log(pick(memos, (m) => m.category === '遊び'));"
   },
   {
    "label": "名前のある関数をわたす",
    "code": "const memos = [\n    { title: '算数の宿題', category: '勉強', done: false },\n    { title: '部屋のそうじ', category: '家', done: true },\n    { title: '漢字ドリル', category: '勉強', done: true },\n    { title: 'ゲームの練習', category: '遊び', done: false },\n];\n\n// えらぶ係：test(m) が true のものだけ集める\nconst pick = (list, test) => {\n    const result = [];\n    list.forEach((m) => {\n        if (test(m)) {\n            result.push(m.title);\n        }\n    });\n    return result;\n};\n\nconst isHome = (m) => m.category === '家';\n\nconsole.log(pick(memos, isHome));   // () をつけない"
   }
  ],
  "missions": [
   "<code>pick</code> は1回も書きかえていないのに、<b>わたす関数</b>を変えるだけで、えらばれるものが変わる",
   "「家」のメモをえらぶ1行を、自分で書いてみよう"
  ]
 },
 "c-of": {
  "title": "for...of と for...in をくらべる",
  "lang": "js",
  "frame": false,
  "js": "const items = ['剣', '盾', 'ポーション'];\n\nfor (const item of items) {\n    console.log(item);\n}",
  "buttons": [
   {
    "label": "break で途中でやめる",
    "code": "const items = ['剣', '盾', 'ポーション'];\n\nfor (const item of items) {\n    if (item === '盾') {\n        break;   // ここでやめる\n    }\n    console.log(item);\n}"
   },
   {
    "label": "forEach で書くと",
    "code": "const items = ['剣', '盾', 'ポーション'];\n\nitems.forEach((item) => {\n    console.log(item);\n});"
   },
   {
    "label": "in にしてしまうと？",
    "code": "const items = ['剣', '盾', 'ポーション'];\n\nfor (const item in items) {\n    console.log(item);   // 中身ではなく番号が出る\n}"
   }
  ],
  "missions": [
   "<code>of</code> は中身（剣・盾・ポーション）が出る",
   "ボタン「in にしてしまうと？」：0・1・2 が出る（Pythonの in とちがう！）"
  ]
 }
});
