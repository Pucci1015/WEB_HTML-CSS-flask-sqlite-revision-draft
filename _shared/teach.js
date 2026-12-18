"use strict";
/* 体感で学ぶための部品：ページの中でコードを書きかえると、すぐ結果が出る（ライブエディタ）。
   使い方：章の readme_sections.js に <div class="tl" data-demo="名前"></div> を置き、
   extras.js で TL.mount({ 名前: { … } }) を呼ぶ。
   オプション：
     title, note（説明）, missions（👀 見るところ）
     lang: "css"（既定：CSSを書きかえる）/ "html"（HTMLを書きかえる）/ "js"（JavaScriptを書きかえる）
     html, css, js：結果に使う中身。lang で選んだものが、エディタに出る
     buttons: [{ label, code }]  押すと、エディタの中身が code になる
     widths: [[px, "ラベル"], …]  画面の幅を切りかえるボタン
     measure: [".box"]  要素の上に幅を表示する
     console: true  console.log の出力を、結果の下に出す（lang: "js" では自動）
     run: "button"  ▶ 実行ボタンを押したときだけ動かす（既定は、書きかえると自動で動く）
     files: { "data/memos.json": [...] }  ページの中で fetch() を試せる（wait: 待つミリ秒）
     storage: true  ページの中で localStorage を試せる（中身を下に表示する）
     dom: true / "セレクタ"  いまのHTMLを結果の下に出し、JavaScriptで変わった行を黄色にする
     showCss: false  lang:"js" で css があるとき、CSSを見せない（既定は見せる）
     frame: false  結果の画面を出さず、console だけを出す（計算だけのJavaScript用）
     height, stack（コードの下に結果を出す）, showHtml（false で「HTMLを見る」を出さない）, baseCss, base */
const TL = (() => {
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const MEASURE = (sels) => `<script>(()=>{const L=[];const up=()=>L.forEach(([e,t])=>{const r=e.getBoundingClientRect();t.textContent="幅 "+Math.round(r.width)+"px";t.style.left=(r.left+scrollX)+"px";t.style.top=(r.top+scrollY-18)+"px"});addEventListener("load",()=>{${JSON.stringify(sels)}.forEach(s=>document.querySelectorAll(s).forEach(e=>{const t=document.createElement("span");t.dataset.tlx=1;t.style.cssText="position:absolute;font:bold 12px sans-serif;background:#e8590c;color:#fff;padding:0 6px;border-radius:4px;z-index:9;pointer-events:none";document.body.append(t);L.push([e,t])}));up();new ResizeObserver(up).observe(document.body)})})()<\/script>`;
  /* console.log とエラーを、親のページに送る */
  const CONSOLE = `<script>(()=>{const send=(k,a)=>parent.postMessage({tlId:window.name,k,t:a.map(x=>typeof x==="string"?x:x===undefined?"undefined":typeof x==="function"?String(x):(()=>{try{return JSON.stringify(x)}catch(e){return String(x)}})()).join(" ")},"*");const o=console.log;console.log=(...a)=>{send("log",a);o.apply(console,a)};addEventListener("error",e=>send("err",[e.message]));addEventListener("unhandledrejection",e=>send("err",["Uncaught (in promise) "+(e.reason&&e.reason.message||e.reason)]))})()<\/script>`;
  /* files: { "data/x.json": データ } … ページの中で fetch() を試せるようにする（少し待ってから返す。無いファイルは 404） */
  const FETCH = (files, ms) => `<script>(()=>{const F=${JSON.stringify(files).replace(/</g, "\\u003c")};window.fetch=(url)=>new Promise((ok)=>setTimeout(()=>{const u=String(url).replace(/^\\.\\//,"");const has=u in F;ok({ok:has,status:has?200:404,url:u,json:async()=>JSON.parse(JSON.stringify(F[u])),text:async()=>has?JSON.stringify(F[u],null,2):"Not Found"})},${ms}))})()<\/script>`;
  /* storage: true … ページの中で localStorage を試せるようにする（中身は親のページが覚えておく） */
  const STORE = (d) => `<script>(()=>{const d=${JSON.stringify(d).replace(/</g, "\\u003c")};const up=()=>parent.postMessage({tlId:window.name,k:"ls",d},"*");const s={getItem:(k)=>Object.prototype.hasOwnProperty.call(d,k)?d[k]:null,setItem:(k,v)=>{d[k]=String(v);up()},removeItem:(k)=>{delete d[k];up()},clear:()=>{Object.keys(d).forEach((k)=>delete d[k]);up()},key:(i)=>Object.keys(d)[i]??null};Object.defineProperty(s,"length",{get:()=>Object.keys(d).length});Object.defineProperty(window,"localStorage",{value:s,configurable:true})})()<\/script>`;
  /* dom … いまのHTMLを親のページに送る（JavaScriptで変わったところが分かるように） */
  const DOMVIEW = (sel) => `<script>(()=>{const S=${JSON.stringify(sel || "body")};const T=(t)=>t.replace(/\\s+/g," ").trim();const at=(e)=>[...e.attributes].filter(a=>a.name!=="style"||a.value).map(a=>a.value===""?" "+a.name:" "+a.name+'="'+a.value+'"').join("");
const ser=(e,d,out)=>{const pad="  ".repeat(d);const kids=[...e.childNodes].filter(n=>n.nodeType===1?!/^(SCRIPT|STYLE)$/.test(n.tagName)&&!n.dataset.tlx:n.nodeType===3&&T(n.textContent));const tag=e.tagName.toLowerCase();const open="<"+tag+at(e)+">";if(/^(input|img|br|hr|meta|link)$/.test(tag)){out.push(pad+open);return}if(kids.every(n=>n.nodeType===3)){const t=T(e.textContent);out.push(pad+open+(t.length>70?t.slice(0,70)+"…":t)+"</"+tag+">");return}out.push(pad+open);kids.forEach(n=>n.nodeType===3?out.push(pad+"  "+T(n.textContent)):ser(n,d+1,out));out.push(pad+"</"+tag+">")};
let q;const send=()=>{q=0;const out=[];document.querySelectorAll(S).forEach(e=>S==="body"?[...e.children].filter(n=>!/^(SCRIPT|STYLE)$/.test(n.tagName)&&!n.dataset.tlx).forEach(n=>ser(n,0,out)):ser(e,0,out));parent.postMessage({tlId:window.name,k:"dom",t:out.join("\\n")},"*")};
addEventListener("load",()=>{send();new MutationObserver(()=>{if(!q){q=1;setTimeout(send,60)}}).observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true})});addEventListener("input",()=>{if(!q){q=1;setTimeout(send,60)}})})()<\/script>`;
  let uid = 0;
  function srcdoc(o, v) {
    const lang = o.lang || "css";
    const html = lang === "html" ? v : o.html || "";
    const css = lang === "css" ? v : o.css || "";
    const js = lang === "js" ? v : o.js || "";
    const full = /<html[\s>]/i.test(html);
    const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${o.base ? `<base href="${o.base}">` : ""}<style>body{font-family:"Noto Sans JP","Yu Gothic UI","Meiryo",sans-serif;margin:14px;color:#262b33;line-height:1.5}${o.baseCss || ""}</style>${o.console || lang === "js" ? CONSOLE : ""}${o.files ? FETCH(o.files, o.wait ?? 600) : ""}${o.storage ? STORE(o._ls || {}) : ""}<style>${css}</style>`;
    const tail = `${o.measure ? MEASURE(o.measure) : ""}${o.dom ? DOMVIEW(o.dom === true ? "" : o.dom) : ""}${js ? `<script>${js.replace(/<\/script/gi, "<\\/script")}<\/script>` : ""}`;
    if (full) return html.replace(/<head[^>]*>/i, (m) => m + head).replace(/<\/body>/i, tail + "</body>");
    return `<!doctype html><html lang="ja"><head>${head}</head><body>${html}${tail}</body></html>`;
  }
  function make(o) {
    const id = "tl" + ++uid;
    const lang = o.lang || "css";
    const w = document.createElement("div");
    w.className = "tl-box" + (o.frame === false ? " noframe" : "");
    const btns = (o.buttons || []).map((b, i) => `<button type="button" data-i="${i}">${b.label}</button>`).join("");
    const widths = o.widths ? `<div class="tl-widths">画面の幅：${o.widths.map((x) => `<button type="button" data-w="${x[0]}">${x[1]}</button>`).join("")}<input type="range" min="300" max="1100" value="${o.widths[o.widths.length - 1][0]}"><b class="tl-wv"></b></div>` : "";
    const useConsole = o.console || lang === "js";
    const label = { css: "CSS", html: "HTML", js: "JavaScript" }[lang];
    w.innerHTML = `<div class="tl-title">${o.title}</div>${o.note ? `<div class="tl-note">${o.note}</div>` : ""}
      ${btns ? `<div class="tl-btns">${btns}</div>` : ""}
      <div class="tl-main${o.stack ? " stack" : ""}"><div class="tl-code"><div class="tl-lab">${label}（書きかえてOK）${o.run === "button" ? ' <button type="button" class="tl-run">▶ 実行</button>' : ""}<button type="button" class="tl-reset" title="コードを最初の形にもどす">↺ コードを最初にもどす</button></div><textarea spellcheck="false" wrap="off"></textarea></div>
      <div class="tl-out"><div class="tl-lab">結果<button type="button" class="tl-again" title="結果を最初の状態から動かしなおす">↻ 結果を最初から</button></div>${widths}<div class="tl-frame"><iframe name="${id}" sandbox="allow-scripts allow-same-origin allow-modals allow-forms" style="height:${o.height || 220}px"></iframe></div>${useConsole ? '<div class="tl-con"><div class="tl-conh">console（console.log の出力）</div><pre></pre></div>' : ""}${o.dom ? '<div class="tl-dom"><div class="tl-conh">🔍 いまのHTML（JavaScriptで変わったところが<mark>黄色</mark>になる）</div><pre></pre></div>' : ""}${o.storage ? '<div class="tl-con tl-ls"><div class="tl-conh">localStorage の中身（ブラウザに保存されているもの）<button type="button" class="tl-reload">↻ ページを読みこみ直す</button><button type="button" class="tl-lsclear">🗑 中身を消す</button></div><pre></pre></div>' : ""}</div></div>
      ${o.missions ? `<div class="tl-missions"><b>👀 見るところ</b><ol>${o.missions.map((m) => `<li>${m}</li>`).join("")}</ol></div>` : ""}
      ${lang === "js" && o.css && o.showCss !== false ? `<details class="tl-css" open><summary>🎨 このページのCSS（クラスの見た目）</summary><pre class="snippet lang-css">${esc(o.css.trim())}</pre></details>` : ""}
      ${o.showHtml === false || lang === "html" || !o.html || o.dom ? "" : `<details class="tl-html"><summary>HTMLを見る</summary><pre class="snippet lang-html">${esc(o.html.trim())}</pre></details>`}`;
    const ta = w.querySelector("textarea"), fr = w.querySelector("iframe"), con = w.querySelector(".tl-con pre");
    const start = o[lang] || "";
    let shown = false;
    const draw = () => { if (!shown) return; if (con) con.textContent = ""; fr.srcdoc = srcdoc(o, ta.value); };
    const set = (code) => { ta.value = code.trim(); ta.rows = Math.max(3, ta.value.split("\n").length + 1); draw(); };
    if (con) addEventListener("message", (e) => { const d = e.data; if (!d || d.tlId !== id || d.k === "ls" || d.k === "dom") return; con.insertAdjacentHTML("beforeend", d.k === "err" ? `<span class="err">⚠ エラー：${esc(d.t)}</span>\n` : esc(d.t) + "\n"); });
    if (o.dom) {
      const dp = w.querySelector(".tl-dom pre"); let prev = null;
      addEventListener("message", (e) => { const d = e.data; if (!d || d.tlId !== id || d.k !== "dom") return;
        const lines = d.t.split("\n"), old = prev ? prev.slice() : null;
        dp.innerHTML = lines.map((l) => { let c = ""; if (old) { const k = old.indexOf(l); if (k >= 0) old.splice(k, 1); else c = ' class="chg"'; } return `<span${c}>${esc(l) || " "}</span>`; }).join("\n");
        prev = lines; });
      fr.addEventListener("load", () => { prev = null; });
    }
    let t; ta.addEventListener("input", () => { if (o.run === "button") return; clearTimeout(t); t = setTimeout(draw, 400); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); } });
    const runBtn = w.querySelector(".tl-run"); if (runBtn) runBtn.addEventListener("click", draw);
    if (o.storage) {
      const key = "tl-ls-" + (o.name || o.title);
      try { o._ls = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { o._ls = {}; }
      const lsPre = w.querySelector(".tl-ls pre");
      const showLs = () => { const k = Object.keys(o._ls); lsPre.textContent = k.length ? k.map((x) => `${x} → ${o._ls[x]}`).join("\n") : "（からっぽ）"; };
      const keep = () => { try { localStorage.setItem(key, JSON.stringify(o._ls)); } catch (e) {} showLs(); };
      addEventListener("message", (e) => { const d = e.data; if (d && d.tlId === id && d.k === "ls") { o._ls = d.d; keep(); } });
      w.querySelector(".tl-reload").addEventListener("click", draw);
      w.querySelector(".tl-lsclear").addEventListener("click", () => { o._ls = {}; keep(); draw(); });
      showLs();
    }
    w.querySelectorAll(".tl-btns [data-i]").forEach((b) => b.addEventListener("click", () => {
      w.querySelectorAll(".tl-btns button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); const B = o.buttons[+b.dataset.i]; set(B.code || B[lang] || "");
    }));
    w.querySelector(".tl-again").addEventListener("click", draw);
    const r = w.querySelector(".tl-reset"); if (r) r.addEventListener("click", () => { w.querySelectorAll(".tl-btns button").forEach((x) => x.classList.remove("on")); set(start); });
    if (o.widths) {
      const frame = w.querySelector(".tl-frame"), rg = w.querySelector(".tl-widths input"), wv = w.querySelector(".tl-wv");
      const sw = (px) => { frame.style.width = px + "px"; rg.value = px; wv.textContent = px + "px"; };
      w.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => sw(+b.dataset.w)));
      rg.addEventListener("input", () => sw(+rg.value));
      sw(+rg.value);
    }
    set(start);
    /* 画面に近づいてから結果を作る（ラズパイなど、性能の低いパソコンでも軽く動くように） */
    const show = () => { if (shown) return; shown = true; draw(); };
    if ("IntersectionObserver" in window && !/[?&]tl-all/.test(location.search)) { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); show(); } }, { rootMargin: "400px" }); io.observe(w); }
    else show();
    return w;
  }
  function mount(demos) {
    document.querySelectorAll(".tl[data-demo]").forEach((h) => {
      const o = demos[h.dataset.demo];
      if (!o) { console.warn("TL: デモが無い", h.dataset.demo); return; }
      o.name = o.name || h.dataset.demo;
      h.replaceWith(make(o));
    });
    if (typeof highlightCode === "function") highlightCode();
    setupPin();
  }
  /* 練習問題を、画面の右（または下）に固定して、テキストと並べて見る */
  function setupPin() {
    const qs = document.querySelectorAll(".doc .t-q");
    if (!qs.length || document.querySelector(".tl-pin")) return;
    const pane = document.createElement("aside");
    pane.className = "tl-pin";
    pane.hidden = true;
    pane.innerHTML = '<div class="tl-pinbar"><b>📌 練習問題</b><span class="tl-pinhint">テキストは左でスクロールできます</span><button type="button" data-m="side">↔ 横に並べる</button><button type="button" data-m="bottom">↕ 下に並べる</button><button type="button" class="tl-unpin">✕ もとにもどす</button></div><div class="tl-pinbody doc"></div><div class="tl-grip" title="ドラッグで大きさを変える"></div>';
    document.body.append(pane);
    const body = pane.querySelector(".tl-pinbody");
    let cur = null, holder = null;
    let mode = localStorage.getItem("tl-pin-mode") || (innerWidth < 900 ? "bottom" : "side");
    let size = { side: +localStorage.getItem("tl-pin-side") || 45, bottom: +localStorage.getItem("tl-pin-bottom") || 45 };
    const layout = () => {
      pane.className = "tl-pin " + mode;
      document.body.classList.toggle("tl-pinned-side", !pane.hidden && mode === "side");
      document.body.classList.toggle("tl-pinned-bottom", !pane.hidden && mode === "bottom");
      document.documentElement.style.setProperty("--tl-pin", size[mode] + (mode === "side" ? "vw" : "vh"));
      pane.querySelectorAll("[data-m]").forEach((b) => b.classList.toggle("on", b.dataset.m === mode));
      pane.querySelector(".tl-pinhint").textContent = `テキストは${mode === "side" ? "左" : "上"}でスクロールできます（ふちをドラッグで大きさを変えられます）`;
    };
    const unpin = () => {
      if (!cur) return;
      holder.replaceWith(cur); cur.classList.remove("pinned");
      const back = cur; cur = holder = null; pane.hidden = true; layout();
      back.scrollIntoView({ block: "start" });
    };
    const pin = (q) => {
      if (cur === q) return unpin();
      if (cur) unpin();
      holder = document.createElement("div");
      holder.className = "tl-pinhole";
      holder.innerHTML = '📌 この練習問題は、画面の' + '<span class="w"></span>に出ています　<button type="button">もとにもどす</button>';
      holder.querySelector("button").onclick = unpin;
      q.replaceWith(holder); body.append(q); q.classList.add("pinned"); cur = q;
      pane.hidden = false; body.scrollTop = 0; layout();
    };
    qs.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "tl-pinbtn"; b.textContent = "📌 テキストとならべて見る";
      b.onclick = () => pin(q);
      q.prepend(b);
    });
    pane.querySelector(".tl-unpin").onclick = unpin;
    pane.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { mode = b.dataset.m; localStorage.setItem("tl-pin-mode", mode); layout(); });
    /* ふちをドラッグして大きさを変える */
    pane.querySelector(".tl-grip").addEventListener("pointerdown", (e) => {
      e.preventDefault(); pane.classList.add("drag");
      const move = (ev) => {
        const v = mode === "side" ? (1 - ev.clientX / innerWidth) * 100 : (1 - ev.clientY / innerHeight) * 100;
        size[mode] = Math.round(Math.min(75, Math.max(25, v))); layout();
      };
      const up = () => { pane.classList.remove("drag"); localStorage.setItem("tl-pin-" + mode, size[mode]); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
      addEventListener("pointermove", move); addEventListener("pointerup", up);
    });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && cur && !document.querySelector("dialog[open]")) unpin(); });
    layout();
  }
  return { mount, make };
})();
