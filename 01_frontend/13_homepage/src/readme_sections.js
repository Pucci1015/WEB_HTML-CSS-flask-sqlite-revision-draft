/* この章のページの文章データ。このファイルを直接編集する。2026-12：見て・さわって覚える形に書き直した。ページの中のライブエディタは extras.js（_shared/teach.js）で作る */
const README_TITLE = "13 オリジナルHPを仕上げる";
const README_NAV = "フロントエンド編 ／ 前の章：<a href=\"../../12_js_data/src/index.html\">12_js_data</a> ／ 次の章：<a href=\"../../../02_backend/01_server/\">01_server</a>（バックエンド編）";
const README_LEAD = "<p>ここまでの制作課題で育ててきた<b>自分のHP</b>（00_my_homepage）を、<b>人に見せられる形</b>に仕上げます。新しい文法はほとんどありません。最後に、インターネットに公開する方法も紹介します。</p>\n";
const README_SECTIONS = [
 {
  "title": "ファビコンとOGP",
  "label": "1. ",
  "html": "<a class=\"anchor\" id=\"1-ファビコンとogp\"></a>\n<a class=\"anchor\" id=\"ファビコン\"></a><h3>ファビコン</h3>\n<div class=\"t-one\">💡 ファビコンは、ブラウザの<b>タブに出る小さなアイコン</b>です。SVGなら、文字で絵が書けます。</div>\n<div class=\"tl\" data-demo=\"fv-svg\"></div>\n<pre class=\"snippet lang-html\">&lt;!-- 全ページの &lt;head&gt; に --&gt;\n&lt;link rel=\"icon\" href=\"img/favicon.svg\" type=\"image/svg+xml\"&gt;</pre>\n<a class=\"anchor\" id=\"ogp\"></a><h3>OGP</h3>\n<div class=\"t-one\">💡 OGPは、URLを<b>チャットやSNSで送ったときに出るカード</b>（タイトル・説明・画像）を決める <code>&lt;meta&gt;</code> です。</div>\n<div class=\"tl\" data-demo=\"ogp\"></div>\n<table><tr><th>プロパティ</th><th>中身</th></tr><tr><td><code>og:title</code></td><td>カードのタイトル（<code>&lt;title&gt;</code> と同じでOK）</td></tr><tr><td><code>og:description</code></td><td>説明文</td></tr><tr><td><code>og:image</code></td><td>カードの画像。<code>https://</code> から始まる完全なURLで書く（公開したあとで書きかえる）</td></tr></table>\n<div class=\"t-remember\"><b class=\"h\">📝 おぼえること</b><ul><li><code>img/favicon.svg</code> を作り、全ページで <code>&lt;link rel=\"icon\"&gt;</code></li><li>全ページに <code>og:title</code>・<code>og:description</code>・<code>og:image</code></li></ul></div>\n",
  "subs": [
   "ファビコン",
   "OGP"
  ]
 },
 {
  "title": "画像の扱い",
  "label": "2. ",
  "html": "<a class=\"anchor\" id=\"2-画像の扱い\"></a>\n<div class=\"t-one\">💡 画像は、<b>小さく軽く</b>。そして <code>width</code>・<code>height</code>・<code>alt</code> を必ず書きます。</div>\n<table><tr><th>やること</th><th>わけ</th></tr><tr><td>1枚を数百KB以下に（スマホの写真はそのまま使わない）</td><td>大きいと、表示がおそい</td></tr><tr><td>表示する大きさの2倍くらいに縮める（300px で出すなら 600px）</td><td>大きすぎてもむだ</td></tr><tr><td>写真は <code>.jpg</code>／<code>.webp</code>、イラストや図は <code>.png</code>／<code>.svg</code></td><td>得意な画像がちがう</td></tr><tr><td><code>width</code>・<code>height</code> を書く</td><td>読みこみ中に場所をとっておき、ガタつかない</td></tr><tr><td><code>alt</code> に中身を書く（かざりだけなら <code>alt=\"\"</code>）</td><td>見えない人にも伝わる</td></tr><tr><td>ページの下のほうの画像に <code>loading=\"lazy\"</code></td><td>近づいてから読みこむので、はじめの表示が速い</td></tr></table>\n<pre class=\"snippet lang-html\">&lt;img src=\"img/work-memo.webp\" alt=\"メモ帳アプリの一覧画面\" width=\"600\" height=\"400\" loading=\"lazy\"&gt;</pre>\n<p>縮めるには、Windowsなら<b>フォト</b>アプリの「サイズ変更」、ラズパイなら画像ビューアーや <b>GIMP</b> を使います。</p>\n",
  "subs": []
 },
 {
  "title": "品質チェック",
  "label": "3. ",
  "html": "<a class=\"anchor\" id=\"3-品質チェック\"></a>\n<a class=\"anchor\" id=\"htmlの文法\"></a><h3>HTMLの文法</h3>\n<p><a href=\"https://validator.w3.org/#validate_by_input\">W3C Markup Validation Service</a> に各ページのHTMLをはりつけて、エラーが<b>0件</b>になるまで直します。</p>\n<a class=\"anchor\" id=\"lighthouse\"></a><h3>Lighthouse</h3>\n<div class=\"t-one\">💡 Lighthouse は、Chromeの開発者ツールについている<b>ページの採点</b>機能です。4つのカテゴリで<b>90点以上</b>をめざします。</div>\n<ol><li>ページを開いて <kbd>F12</kbd> → <b>Lighthouse</b> タブ</li><li>Mode は「Navigation」、Device は「Mobile」</li><li>「Analyze page load」を押す</li></ol>\n<table><tr><th>カテゴリ</th><th>見ているもの</th><th>よくある指摘</th></tr><tr><td>Performance</td><td>表示の速さ</td><td>画像が大きすぎる（2節）</td></tr><tr><td>Accessibility</td><td>だれでも使えるか</td><td><code>alt</code> がない・文字と背景の色が近い・<code>label</code> がない</td></tr><tr><td>Best Practices</td><td>安全な作りか</td><td>Console にエラー</td></tr><tr><td>SEO</td><td>検索で見つかるか</td><td>どのページも同じ <code>&lt;title&gt;</code>・リンクの文字が「こちら」</td></tr></table>\n<p>指摘を押すと、どの部品が原因かが出ます。</p>\n<a class=\"anchor\" id=\"いろいろな環境で見る\"></a><h3>いろいろな環境で見る</h3>\n<table><tr><th>確かめること</th><th>やり方</th></tr><tr><td>画面の幅</td><td><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>M</kbd> で 375px・768px・1100px。横にはみ出さない</td></tr><tr><td>別のブラウザ</td><td>Chrome のほかに Edge や Firefox でも開く</td></tr><tr><td>キーボードだけ</td><td><kbd>Tab</kbd> だけで全部のリンク・ボタン・入力欄に行けて、いまどこかが見える</td></tr><tr><td>スマホ</td><td>パソコンとスマホを同じWi-Fiにつなぎ、<code>python -m http.server 8000 --bind 0.0.0.0</code> で起動。スマホで <code>http://（パソコンのIPアドレス）:8000</code>（00_docs/web_basic）</td></tr></table>\n",
  "subs": [
   "HTMLの文法",
   "Lighthouse",
   "いろいろな環境で見る"
  ]
 },
 {
  "title": "最終チェックリスト",
  "label": "4. ",
  "html": "<a class=\"anchor\" id=\"4-最終チェックリスト\"></a>\n<div class=\"t-one\">💡 ぜんぶ ☐ → ☑ になったら、<b>オリジナルHPの完成</b>です。</div>\n<a class=\"anchor\" id=\"内容\"></a><h3>内容</h3>\n<div class=\"t-remember\"><ul><li>☐ 4ページ以上あり、それぞれのページの目的がはっきりしている</li><li>☐ 知られて困る個人情報をのせていない（00_my_homepage の注意をもう一度）</li><li>☐ 誤字・リンク切れがない</li></ul></div>\n<a class=\"anchor\" id=\"html0102章\"></a><h3>HTML（01・02章）</h3>\n<div class=\"t-remember\"><ul><li>☐ 全ページに <code>&lt;title&gt;</code>・<code>lang=\"ja\"</code>・viewport</li><li>☐ セマンティックタグで組み立て、見出しのレベルを飛ばさない</li><li>☐ W3C Validator のエラーが0件</li></ul></div>\n<a class=\"anchor\" id=\"css0304章\"></a><h3>CSS（03・04章）</h3>\n<div class=\"t-remember\"><ul><li>☐ 1つの style.css を全ページで使い、色はCSS変数</li><li>☐ 375px・768px・1100px でくずれない</li><li>☐ <code>:hover</code> と <code>:focus-visible</code> の見た目がある</li></ul></div>\n<a class=\"anchor\" id=\"javascript0512章\"></a><h3>JavaScript（05〜12章）</h3>\n<div class=\"t-remember\"><ul><li>☐ ☰メニュー・一覧のしぼりこみ・お問い合わせのチェックが動く</li><li>☐ 一覧はJSONから作り、失敗したときのメッセージがある</li><li>☐ どのページでも Console にエラーが出ない</li></ul></div>\n<a class=\"anchor\" id=\"仕上げこの章\"></a><h3>仕上げ（この章）</h3>\n<div class=\"t-remember\"><ul><li>☐ ファビコンとOGP</li><li>☐ 画像を小さくし、<code>width</code>・<code>height</code>・<code>alt</code> をつけた</li><li>☐ Lighthouse の4カテゴリが90点以上</li></ul></div>\n",
  "subs": [
   "内容",
   "HTML（01・02章）",
   "CSS（03・04章）",
   "JavaScript（05〜12章）",
   "仕上げ（この章）"
  ]
 },
 {
  "title": "制作課題：オリジナルHP（ステップ5）",
  "label": "",
  "html": "<a class=\"anchor\" id=\"制作課題オリジナルhpステップ5\"></a>\n<div class=\"callout\"><a href=\"../challenge/\">challenge/</a>（練習用） ｜ <a href=\"../challenge/answer/\">challenge/answer/</a>（完成例） ｜ 自分のHP：<a href=\"../../00_my_homepage/src/index.html\">00_my_homepage/</a></div>\n<a class=\"anchor\" id=\"challenge-の内容\"></a><h3>challenge/ の内容</h3>\n<table><tr><th>ファイル</th><th>中身</th></tr><tr><td><code>*.html</code></td><td>12章の完成例。<code>&lt;head&gt;</code> にファビコンとOGPの TODO がある</td></tr><tr><td><code>img/</code></td><td><code>avatar.png</code> だけ。<code>favicon.svg</code> は1節を見て自分で作る</td></tr><tr><td><code>css/</code>・<code>js/</code>・<code>data/</code></td><td>完成ずみ</td></tr></table>\n<a class=\"anchor\" id=\"やること\"></a><h3>やること</h3>\n<ol><li><code>img/favicon.svg</code> を作って、全ページの <code>&lt;head&gt;</code> で読みこむ（1節）</li><li>全ページに OGP の <code>&lt;meta&gt;</code> を書く（1節）</li><li>自分のHPで、2節の画像と3節の品質チェックをする</li><li>4節のチェックリストがぜんぶ ☑ になったら完成！</li></ol>\n<a class=\"anchor\" id=\"動作確認challenge\"></a><h3>動作確認：challenge/</h3>\n<table><tr><th>さわること</th><th>こうなればOK</th></tr><tr><td>サーバーを起動して challenge/ を開く</td><td>タブに自分のファビコンが出る</td></tr><tr><td><kbd>F12</kbd> の Elements で <code>&lt;head&gt;</code> を開く</td><td>4ページすべてに <code>og:title</code> などがある</td></tr><tr><td>challenge/answer/ と見くらべる</td><td>同じ種類のタグが入っている</td></tr></table>\n",
  "subs": [
   "challenge/ の内容",
   "やること",
   "動作確認：challenge/"
  ]
 },
 {
  "title": "完成版の作例：フロントエンド編の機能をすべて盛り込んだHP",
  "label": "",
  "html": "<a class=\"anchor\" id=\"完成版の作例フロントエンド編の機能をすべて盛り込んだhp\"></a>\n<div class=\"callout\"><a href=\"../sample/index.html\">sample/</a></div>\n<div class=\"t-one\">💡 <code>sample/</code> は、この編で学んだ機能を<b>ぜんぶ入れた</b>作例です。自分のHPに機能を足すときの見本にします。</div>\n<div class=\"t-pair\"><figure><figcaption>ホーム（スライドショー）</figcaption><iframe src=\"../sample/index.html\" style=\"height:420px\" loading=\"lazy\"></iframe></figure><figure><figcaption>制作実績（しぼりこみ・モーダル）</figcaption><iframe src=\"../sample/works.html\" style=\"height:420px\" loading=\"lazy\"></iframe></figure></div>\n<p>作品の一覧は JSON から作るので、ちゃんと動かすには<b>サーバーを起動</b>して <code>http://localhost:8000/</code> で開きます（13_homepage/sample フォルダで <code>python -m http.server 8000</code>）。</p>\n<a class=\"anchor\" id=\"盛り込んだ機能\"></a><h3>盛り込んだ機能</h3>\n<table><tr><th>機能</th><th>ページ</th><th>ファイル</th><th>学んだ章</th></tr><tr><td>表示設定（ライト・ダーク・OSに合わせる）。設定は localStorage に保存</td><td>全ページ（⚙）</td><td>js/common.js</td><td>11・12・04章</td></tr><tr><td>☰メニュー・ツールチップ</td><td>全ページ</td><td>js/common.js</td><td>07章</td></tr><tr><td>ヘッダーの影・読んだ量のバー・上へもどるボタン・ふわっと表示</td><td>全ページ</td><td>js/common.js・CSS</td><td>作例のコードを読む</td></tr><tr><td>作品のスライドショー（自動・マウスを乗せると止まる）</td><td>ホーム</td><td>js/home.js</td><td>12章</td></tr><tr><td>基本情報・スキル・経歴のタブ（← → キーも）</td><td>プロフィール</td><td>js/about.js</td><td>11章</td></tr><tr><td>works.json からカード・しぼりこみ・くわしく見るモーダル</td><td>制作実績</td><td>js/works.js</td><td>10・11・12章</td></tr><tr><td>文字数カウンター・入力チェック・自動で消える通知</td><td>お問い合わせ</td><td>js/contact.js</td><td>07・08・11章</td></tr><tr><td>ファビコン・OGP</td><td>全ページ</td><td><code>&lt;head&gt;</code></td><td>この章</td></tr></table>\n<a class=\"anchor\" id=\"ファイルの分け方\"></a><h3>ファイルの分け方</h3>\n<p>全ページ共通の動きは <code>common.js</code>、ページごとの動きは <code>home.js</code>・<code>about.js</code>・<code>works.js</code>・<code>contact.js</code> に分けています。各ページは <code>common.js</code> と自分のページのファイルの2つを読みこみます。どこに何があるか分かりやすくなります。</p>\n<a class=\"anchor\" id=\"動作確認\"></a><h3>動作確認</h3>\n<table><tr><th>さわること</th><th>こうなればOK</th></tr><tr><td>⚙ で「ダーク」→ 別のページへ・読みこみ直す</td><td>暗いまま（localStorage に保存されている）</td></tr><tr><td>ホームで待つ・スライドにマウスを乗せる</td><td>5秒ごとに切りかわる。乗せている間は止まる</td></tr><tr><td>制作実績で「Python」→ カードを押す</td><td>2件にしぼられ、くわしい説明のモーダルが開く</td></tr><tr><td>お問い合わせで、空のまま送信 → 正しく送信</td><td>エラーが出る → 右下に通知が出て3秒で消える</td></tr><tr><td>幅375pxで全ページ</td><td>☰ が開け閉めでき、横にはみ出さない</td></tr></table>\n",
  "subs": [
   "盛り込んだ機能",
   "ファイルの分け方",
   "動作確認"
  ]
 },
 {
  "title": "補足：GitHub Pagesで公開する",
  "label": "",
  "html": "<a class=\"anchor\" id=\"補足github-pagesで公開する\"></a>\n<div class=\"t-one\">💡 GitHub Pages を使うと、HTML・CSS・JavaScriptだけのサイトを<b>無料でインターネットに公開</b>できます。公開は<b>しなくてもOK</b>。したい人は、まず下の注意を読みます。</div>\n<a class=\"anchor\" id=\"公開する前の注意\"></a><h3>公開する前の注意</h3>\n<div class=\"t-remember\"><ul><li>☐ 公開したページは<b>世界中のだれでも</b>見られる。個人情報がないか、もう一度確かめる</li><li>☐ GitHubのファイルも公開される。HP以外のもの（メモ・パスワードなど）を入れない</li><li>☐ お問い合わせフォームは本当には送られない（本当に受けつけるなら、Googleフォームなどへのリンクにする）</li><li>☐ 消しても、検索エンジンやだれかの保存で残ることがある</li><li>☐ <b>先生やおうちの人に相談してから</b>公開する</li></ul></div>\n<a class=\"anchor\" id=\"手順\"></a><h3>手順</h3>\n<p>Git と GitHub の使い方は 00_docs/github にあります。はじめての人は先に読みます。</p>\n<ol><li>GitHubで新しいリポジトリを作る（名前は <code>my-homepage</code> など。<b>Public</b> を選ぶ）</li><li><code>00_my_homepage</code> フォルダを、エクスプローラー（ラズパイはファイルマネージャー）で<b>カリキュラムのフォルダの外</b>（ドキュメントなど）にコピーし、名前を <code>my-homepage</code> にする</li><li>コピーした <code>my-homepage</code> を VS Code で開き、ターミナルで下のコマンドを打つ</li><li>GitHubのリポジトリのページで <b>Settings → Pages</b>。Source を <b>Deploy from a branch</b>、Branch を <b>main</b>・<b>/ (root)</b> にして Save</li><li>1〜2分まって読みこみ直すと、<code>https://（ユーザー名）.github.io/my-homepage/</code> が出る。これがHPのアドレス！</li></ol>\n<pre class=\"snippet\">git init\ngit add .\ngit commit -m \"Initial commit\"\ngit branch -M main\ngit remote add origin https://github.com/（ユーザー名）/my-homepage.git\ngit push -u origin main</pre>\n<p>あとで直したいときは、コピーした <code>my-homepage</code> のほうを直して、<code>git add</code>・<code>git commit</code>・<code>git push</code> します（数分で反映）。</p>\n<a class=\"anchor\" id=\"公開後に確認すること\"></a><h3>公開後に確認すること</h3>\n<table><tr><th>確かめること</th><th>わけ</th></tr><tr><td>全ページが出て、リンクで行ける</td><td>ファイル名の大文字・小文字のちがいで動かないことがある（<code>About.html</code> と <code>about.html</code> は別もの）</td></tr><tr><td>制作実績が出る</td><td>公開先は https のサーバーなので <code>fetch()</code> も動く</td></tr><tr><td><code>og:image</code> を完全なURLに直す</td><td><code>https://（ユーザー名）.github.io/my-homepage/img/avatar.png</code> にして、もう一度 push</td></tr><tr><td>スマホで開く</td><td>自分のスマホから見られる</td></tr></table>\n",
  "subs": [
   "公開する前の注意",
   "手順",
   "公開後に確認すること"
  ]
 },
 {
  "title": "次のステップ",
  "label": "",
  "html": "<a class=\"anchor\" id=\"次のステップ\"></a>\n<p>これでフロントエンド編はおしまいです！ 次はバックエンド編の <a href='../../../02_backend/01_server/'>01_server</a>。このHPをFlaskのサーバーで動かし、作品・お知らせ・お問い合わせを自分で更新できるサイトにしていきます。</p>\n",
  "subs": []
 }
];
