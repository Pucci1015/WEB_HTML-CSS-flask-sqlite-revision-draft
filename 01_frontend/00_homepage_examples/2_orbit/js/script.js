/*
script.js：このサイトの動き（全ページ共通の1ファイル）

    1. ハンバーガーメニュー     … 07_js_events 1節・10_js_render 制作課題
    2. 制作実績の表示           … data/works.json を fetch() で読み込む（12_js_data）
    3. 絞り込み                 … data-tags を split(' ') と includes() で判定（10_js_render 3節）
    4. 作品の詳細（モーダル）   … <dialog> と showModal()（11_js_ui 3節）
    5. お問い合わせの入力チェック … submit と preventDefault()（08_js_forms）
    6. このサイトだけの動き     … ファイルの最後

ページによっては対象の要素が無いので、if (要素) で存在を確認してから使う。

【バックエンド編との対応】
    2〜4 … 06_flask_sqlalchemy で works.json を DB（Work テーブル）に移し、api 章で /api/works から fetch する
    5    … 04_form でサーバー側の入力チェックに、06 で Contact テーブルへの保存に作り替える
*/

// ============================================================
// 1. ハンバーガーメニュー
// ============================================================
const navToggle = document.getElementById('nav-toggle');
if (navToggle) {
    const navLinks = document.getElementById('nav-links');
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
}


// ============================================================
// 2. 制作実績の表示
// ============================================================
const worksList = document.getElementById('works-list');
const worksStatus = document.getElementById('works-status');
let works = [];

// '2026-09' → '2026年9月'
const formatMonth = (date) => {
    const [year, month] = date.split('-');
    return `${year}年${Number(month)}月`;
};

const fillList = (ul, items) => {
    ul.textContent = '';
    items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.append(li);
    });
};

const createWorkCard = (work, index) => {
    const li = document.createElement('li');
    li.className = 'work-card';
    li.dataset.tags = work.tags.join(' ');   // CSS の [data-tags~="ゲーム"] で、タグごとに見た目を変えている
    li.style.setProperty('--i', index);       // CSS で、カードごとに少しずつ遅らせて表示するのに使う

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'work-open';
    button.dataset.index = index;

    const number = document.createElement('span');
    number.className = 'work-number';
    number.textContent = String(index + 1).padStart(2, '0');

    const title = document.createElement('h2');
    title.textContent = work.title;

    const date = document.createElement('time');
    date.className = 'work-date';
    date.setAttribute('datetime', work.date);
    date.textContent = formatMonth(work.date);

    const description = document.createElement('p');
    description.className = 'work-description';
    description.textContent = work.description;

    const tags = document.createElement('ul');
    tags.className = 'tag-list';
    fillList(tags, work.tags);

    button.append(number, title, date, description, tags);
    li.append(button);
    return li;
};

const loadWorks = async () => {
    worksStatus.textContent = "> データを受信中…";
    try {
        const response = await fetch('data/works.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        works = await response.json();
        works.sort((a, b) => b.date.localeCompare(a.date));   // 新しい順
        works.forEach((work, index) => worksList.append(createWorkCard(work, index)));
        worksStatus.textContent = '';
    } catch (error) {
        worksStatus.textContent = "> 通信エラー：ミッションログを受信できませんでした（python -m http.server で開いているか確認してください）";
        worksStatus.classList.add('error');
        console.error(error);
    }
};


// ============================================================
// 3. 絞り込み
// ============================================================
const filters = document.getElementById('filters');

const applyFilter = (selected) => {
    document.querySelectorAll('.work-card').forEach((card) => {
        const match = selected === 'all' || card.dataset.tags.split(' ').includes(selected);
        card.classList.toggle('hidden', !match);
    });
};


// ============================================================
// 4. 作品の詳細（モーダルウィンドウ）
// ============================================================
const dialog = document.getElementById('work-dialog');

const openDetail = (work) => {
    document.getElementById('dialog-title').textContent = work.title;
    document.getElementById('dialog-date').textContent = formatMonth(work.date);
    document.getElementById('dialog-detail').textContent = work.detail;
    fillList(document.getElementById('dialog-tags'), work.tags);
    fillList(document.getElementById('dialog-points'), work.points);
    dialog.showModal();
};

if (worksList) {
    loadWorks();

    filters.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) {
            return;
        }
        filters.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        applyFilter(button.dataset.tag);
    });

    worksList.addEventListener('click', (event) => {
        const button = event.target.closest('.work-open');
        if (button) {
            openDetail(works[Number(button.dataset.index)]);
        }
    });

    document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}


// ============================================================
// 5. お問い合わせの入力チェック
// ============================================================
const contactForm = document.getElementById('contact-form');

const showError = (id, message) => {
    const input = document.getElementById(id);
    document.getElementById(`${id}-error`).textContent = message;
    input.classList.toggle('invalid', message !== '');
};

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();   // 静的なサイトなので、送信はしない（バックエンド編でサーバーに送るようにする）

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        showError('name', name === '' ? 'お名前を入力してください' : '');
        showError('email', !email.includes('@') ? 'メールアドレスを正しく入力してください' : '');
        showError('message', message.length < 10 ? 'メッセージは10文字以上で書いてください' : '');

        if (contactForm.querySelector('.invalid')) {
            return;
        }
        onSent(name);   // 送れたときの演出（ファイルの最後で、サイトごとに書いている）
        contactForm.reset();
    });
}


// ============================================================
// 6. このサイトだけの動き
// ============================================================
// 6-1. カウントダウン：次の 12月14日（ふたご座流星群）まで、あと何日・何時間か（毎秒書きかえる）
const countdown = document.getElementById('countdown');
if (countdown) {
    const getTarget = () => {
        const now = new Date();
        let target = new Date(now.getFullYear(), 11, 14, 21, 0, 0);   // 月は 0 から数えるので 11 が 12月
        if (target < now) {
            target = new Date(now.getFullYear() + 1, 11, 14, 21, 0, 0);
        }
        return target;
    };
    const update = () => {
        const diff = Math.floor((getTarget() - new Date()) / 1000);   // 残りの秒数
        document.getElementById('cd-days').textContent = Math.floor(diff / 86400);
        document.getElementById('cd-hours').textContent = String(Math.floor(diff / 3600) % 24).padStart(2, '0');
        document.getElementById('cd-minutes').textContent = String(Math.floor(diff / 60) % 60).padStart(2, '0');
        document.getElementById('cd-seconds').textContent = String(diff % 60).padStart(2, '0');
    };
    update();
    setInterval(update, 1000);
}

// 6-2. 数字を 0 から数え上げる：画面に入ったときに1回だけ（IntersectionObserver）
const counters = document.querySelectorAll('[data-count]');
const countUp = (element) => {
    const goal = Number(element.dataset.count);
    let value = 0;
    const timer = setInterval(() => {
        value += Math.ceil(goal / 40);
        if (value >= goal) {
            value = goal;
            clearInterval(timer);
        }
        element.textContent = value;
    }, 30);
};
if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    counters.forEach((counter) => observer.observe(counter));
}

// 6-3. 送れたときの演出：3・2・1 と数えてから、ロケットを飛ばす
function onSent(name) {
    const result = document.getElementById('contact-result');
    const rocket = document.getElementById('rocket');
    let count = 3;
    result.textContent = count;
    const timer = setInterval(() => {
        count -= 1;
        if (count > 0) {
            result.textContent = count;
            return;
        }
        clearInterval(timer);
        result.textContent = `LIFT OFF! ${name}さんのメッセージを送信しました`;
        rocket.classList.remove('launch');
        void rocket.offsetWidth;   // アニメーションをもう一度最初から動かすためのおまじない
        rocket.classList.add('launch');
    }, 800);
}
