/* 02_html_semantic_form：ページの中で HTML を書きかえて試す（_shared/teach.js） */
const MAP_CSS = `header,nav,main,article,section,aside,footer{display:block;border:2px dashed #74c0fc;border-radius:8px;padding:18px 8px 6px;margin:6px 0;position:relative}
header::before,nav::before,main::before,article::before,section::before,aside::before,footer::before{position:absolute;top:-1px;left:6px;font:bold 11px monospace;color:#fff;padding:0 5px;border-radius:0 0 4px 4px}
header::before{content:"<header>";background:#1c7ed6}nav::before{content:"<nav>";background:#0c8599}main::before{content:"<main>";background:#2f9e44}
article::before{content:"<article>";background:#e8590c}section::before{content:"<section>";background:#c2255c}aside::before{content:"<aside>";background:#7048e8}footer::before{content:"<footer>";background:#495057}
h1,h2,p{margin:4px 0}ul{margin:2px 0}`;
const FORM_JS = `document.querySelectorAll("form").forEach((f) => f.addEventListener("submit", (e) => {
  e.preventDefault();
  const pairs = [...new FormData(f)].map(([k, v]) => k + "=" + v);
  document.getElementById("sent").textContent = "📮 送られる内容：" + (pairs.join("&") || "（なにもない）");
}));`;
const SENT = `\n<p id="sent" style="background:#fff3bf;padding:4px 8px;border-radius:6px">（まだ送信していません）</p>`;
const FORM_CSS = "label{display:block;margin:6px 0}input,select,textarea{font-size:16px;padding:4px}fieldset{border-radius:6px}button{font-size:16px;padding:4px 14px}";
TL.mount({
  "sm-map": {
    lang: "html",
    title: "🗺 ページの地図：どの箱が、何の場所？",
    note: "それぞれの箱に、タグの名前を色つきで出しています。",
    baseCss: MAP_CSS,
    html: `<header>\n    <p><b>🎮 ゲーム部</b></p>\n    <nav>\n        <a href="#">ホーム</a>\n        <a href="#">作品</a>\n    </nav>\n</header>\n<main>\n    <article>\n        <h1>ブロック崩しを作った話</h1>\n        <p><time datetime="2026-10-01">2026年10月1日</time></p>\n        <section>\n            <h2>作り方</h2>\n            <p>まずボールを動かしました。</p>\n        </section>\n    </article>\n    <aside>関連記事：シューティングの作り方</aside>\n</main>\n<footer><small>&copy; 2026 ゲーム部</small></footer>`,
    buttons: [{ label: "記事をもう1つ増やす", code: `<header>\n    <p><b>🎮 ゲーム部</b></p>\n    <nav>\n        <a href="#">ホーム</a>\n        <a href="#">作品</a>\n    </nav>\n</header>\n<main>\n    <article>\n        <h2>ブロック崩しを作った話</h2>\n    </article>\n    <article>\n        <h2>シューティングを作った話</h2>\n    </article>\n</main>\n<footer><small>&copy; 2026 ゲーム部</small></footer>` }],
    missions: ["上から header → main → footer の3つの大きな箱", "main の中に、記事（article）とおまけ（aside）", "記事の中の、見出しのついたまとまりが section"],
    height: 430
  },
  "sm-div": {
    lang: "html",
    title: "🤔 div で書いても、見た目は同じ…",
    note: "左の div を、ボタンでセマンティックタグにしてみよう。<b>見た目は変わらない</b>けれど、地図の色ラベルが付きます。",
    baseCss: MAP_CSS + "div{border:2px dashed #ced4da;border-radius:8px;padding:6px 8px;margin:6px 0}",
    html: `<div>\n    <b>🎮 ゲーム部</b>\n</div>\n<div>\n    <p>今日の記事</p>\n</div>\n<div>&copy; 2026 ゲーム部</div>`,
    buttons: [{ label: "セマンティックタグにする", code: `<header>\n    <b>🎮 ゲーム部</b>\n</header>\n<main>\n    <p>今日の記事</p>\n</main>\n<footer>&copy; 2026 ゲーム部</footer>` }],
    missions: ["人間の目には同じでも、ブラウザや読み上げソフトには「どこが何か」が伝わるようになる"],
    height: 200
  },
  "fm-send": {
    lang: "html",
    title: "📮 送信すると、何が届く？",
    note: "入力して「送信」を押すと、下の黄色い所に、サーバーに届く内容が出ます。",
    js: FORM_JS, baseCss: FORM_CSS,
    html: `<form>\n    <label>なまえ <input type="text" name="name"></label>\n    <label>好きなゲーム <input type="text" name="game"></label>\n    <button type="submit">送信</button>\n</form>` + SENT,
    buttons: [{ label: "name を消すと？", code: `<form>\n    <label>なまえ <input type="text" name="name"></label>\n    <label>好きなゲーム <input type="text"></label>\n    <button type="submit">送信</button>\n</form>` + SENT }],
    missions: ["<code>name=入力した値</code> が、<code>&amp;</code> でつながって届く", "<code>name</code> が無い欄は、送られない"],
    height: 220
  },
  "fm-label": {
    lang: "html",
    title: "🏷 文字をクリックしてみよう",
    note: "「label あり」と「label なし」の文字を、それぞれクリックしてみよう。",
    baseCss: FORM_CSS,
    html: `<label>label あり <input type="text"></label>\n\n<p>label なし <input type="text"></p>`,
    missions: ["label でかこむと、文字をクリックしただけで入力欄が選ばれる", "読み上げソフトも「label あり、入力欄」と読んでくれる"],
    height: 140
  },
  "fm-types": {
    lang: "html",
    title: "🎛 type を変えると、入力欄が変身する",
    note: "ボタンを押して、いろいろな入力欄を見てみよう。",
    baseCss: FORM_CSS,
    html: `<label>文字 <input type="text"></label>\n<label>パスワード <input type="password"></label>\n<label>数 <input type="number" min="1" max="10"></label>\n<label>日付 <input type="date"></label>`,
    buttons: [
      { label: "色・スライダー", code: `<label>色 <input type="color" value="#1c7ed6"></label>\n<label>音量 <input type="range" min="0" max="100"></label>` },
      { label: "えらぶ（select）", code: `<label>好きなゲーム\n    <select>\n        <option>Minecraft</option>\n        <option>マリオ</option>\n        <option selected>ポケモン</option>\n    </select>\n</label>` },
      { label: "長い文章（textarea）", code: `<label>感想\n    <textarea rows="4"></textarea>\n</label>` }
    ],
    missions: ["<code>password</code>：入力が ●●● になる", "<code>number</code>・<code>date</code>・<code>color</code>：ブラウザが専用の入力の部品を出す", "<code>select</code> は <code>option</code> から選ぶ。<code>textarea</code> は何行も書ける"],
    height: 220
  },
  "fm-radio": {
    lang: "html",
    title: "🔘 1つだけ選ぶ・いくつでも選ぶ",
    js: FORM_JS, baseCss: FORM_CSS,
    html: `<form>\n    <fieldset>\n        <legend>連絡方法（1つだけ）</legend>\n        <label><input type="radio" name="contact" value="email" checked> メール</label>\n        <label><input type="radio" name="contact" value="tel"> 電話</label>\n    </fieldset>\n    <label><input type="checkbox" name="news" value="yes"> お知らせを受け取る</label>\n    <button type="submit">送信</button>\n</form>` + SENT,
    buttons: [{ label: "name をばらばらにすると？", code: `<form>\n    <fieldset>\n        <legend>連絡方法（1つだけ…のはず）</legend>\n        <label><input type="radio" name="contact1" value="email"> メール</label>\n        <label><input type="radio" name="contact2" value="tel"> 電話</label>\n    </fieldset>\n    <button type="submit">送信</button>\n</form>` + SENT }],
    missions: ["ラジオボタンは、同じ <code>name</code> のもの同士で1つだけ選べる", "送られるのは画面の文字（メール）ではなく <code>value</code>（email）", "チェックボックスは、チェックしたときだけ送られる"],
    height: 260
  },
  "fm-check": {
    lang: "html",
    title: "🚫 まちがった入力を、ブラウザが止めてくれる",
    note: "空のまま、または <code>abc</code> と入れて「送信」を押してみよう。",
    js: FORM_JS, baseCss: FORM_CSS,
    html: `<form>\n    <label>なまえ（必須） <input type="text" name="name" required></label>\n    <label>メール <input type="email" name="email" required></label>\n    <label>ひとこと（10文字以上） <input type="text" name="msg" minlength="10"></label>\n    <button type="submit">送信</button>\n</form>` + SENT,
    missions: ["<code>required</code>：空だと送信できない", "<code>type=\"email\"</code>：@ が無いと送信できない", "<code>minlength</code>・<code>maxlength</code>：文字数のチェック"],
    height: 230
  }
});
