/* Mindoza demo2 · Maths world 9 (WORLDS[11], "Collecting like terms") story pack: story + 5 candy mini-games, AZ/EN/RU.
   Opens instead of the old Play / Lesson first / Not now popup, like the story packs of worlds 1-7. */
(function () {
  if (window.__w9pack) return; window.__w9pack = 1;
  var LV = 11, KEY = 'w9';
  var LANG = function () { try { var l = localStorage.getItem('mz_lang'); return l === 'ru' || l === 'en' ? l : (l === 'az' ? 'az' : 'en'); } catch (e) { return 'en'; } };
  var T = function (a) { var l = LANG(); return l === 'az' ? a[0] : l === 'ru' ? a[2] : a[1]; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* ---------- text ---------- */
  var TX = {
    eye: ['RİYAZİYYAT · 7-Cİ SİNİF', 'MATHS · YEAR 7', 'МАТЕМАТИКА · 7 КЛАСС'],
    title: ['🍬 Oxşar hədlərin toplanması', '🍬 Collecting like terms', '🍬 Приведение подобных слагаемых'],
    exit: ['← Çıx', '← Exit', '← Выйти'], back: ['← Geri', '← Back', '← Назад'],
    games: ['oyun', 'games', 'игр'], story: ['📖 Hekayə', '📖 Story', '📖 История'],
    start: ['Oyuna başla ▶', 'Start the game ▶', 'Начать игру ▶'], next: ['Davam et →', 'Next →', 'Дальше →'],
    toGames: ['Oyunlara keç →', 'Go to the games →', 'К играм →'], again: ['Yenidən oyna', 'Play again', 'Сыграть ещё'],
    list: ['Oyunlara qayıt', 'Back to the games', 'Вернуться к играм'],
    finish: ['🏁 Səviyyəni bitir', '🏁 Finish the level', '🏁 Завершить уровень'],
    finishHint: ['Səviyyəni bitirmək üçün 5 oyunun hamısını oyna.', 'Play all 5 games to finish the level.', 'Сыграй все 5 игр, чтобы завершить уровень.'],
    done: ['Əla! Səviyyə tamamlandı', 'Great! Level complete', 'Отлично! Уровень пройден'],
    right: ['Düzdür!', 'Correct!', 'Верно!'], wrong: ['Səhvdir', 'Not quite', 'Неверно'],
    rule: ['<b>Oxşar hədlər</b> eyni hərflərə eyni dərəcədə malikdir. Onları toplayanda yalnız <b>əmsallar</b> toplanır: <b>3x + 5x = 8x</b>. Fərqli hədlər ayrı qalır: <b>3x + 2y</b>.',
      '<b>Like terms</b> have the same letters to the same powers. To collect them, add only the <b>coefficients</b>: <b>3x + 5x = 8x</b>. Different terms stay apart: <b>3x + 2y</b>.',
      '<b>Подобные слагаемые</b> имеют одинаковые буквы в одинаковых степенях. Складываем только <b>коэффициенты</b>: <b>3x + 5x = 8x</b>. Разные слагаемые остаются отдельно: <b>3x + 2y</b>.'],
    res: ['Nəticə', 'Result', 'Результат'], ok: ['düz', 'right', 'верно'], bad: ['səhv', 'wrong', 'ошибок']
  };
  var STORY = [
    { e: '🏪🍬🦹', t: ['Qarışmış dükan', 'The mixed-up shop', 'Перепутанный магазин'],
      b: ['Nigar və Murad “Şirin Dükan”da işləyirlər. Bir gecə Dr. Xaos içəri girdi və bütün konfet bankalarını bir qutuya boşaltdı! Səhər müştərilər gələcək, amma heç kim nəyin nə qədər olduğunu bilmir.',
        'Nigar and Murad work at the “Sweet Shop”. One night Dr. Chaos sneaked in and tipped every candy jar into one big box! Customers arrive in the morning, and nobody knows how many of each candy there are.',
        'Нигяр и Мурад работают в «Сладкой лавке». Однажды ночью Доктор Хаос пробрался внутрь и высыпал все банки с конфетами в одну коробку! Утром придут покупатели, а никто не знает, сколько каких конфет.'] },
    { e: '🍭🍭🍭 + 🍭🍭🍭🍭🍭', t: ['Eyni konfetlər birlikdə', 'Same candies go together', 'Одинаковые конфеты — вместе'],
      b: ['Murad sayır: “3 lolipop və 5 lolipop = 8 lolipop.” Cəbrdə də belədir: <b>3x + 5x = 8x</b>. Eyni hərf, eyni dərəcə — bunlar <b>oxşar hədlərdir</b>. Yalnız qarşıdakı ədədlər, yəni əmsallar toplanır.',
        'Murad counts: “3 lollipops and 5 lollipops = 8 lollipops.” Algebra works the same way: <b>3x + 5x = 8x</b>. Same letter, same power: these are <b>like terms</b>. Only the numbers in front, the coefficients, are added.',
        'Мурад считает: «3 леденца и 5 леденцов = 8 леденцов». В алгебре так же: <b>3x + 5x = 8x</b>. Одинаковая буква, одинаковая степень — это <b>подобные слагаемые</b>. Складываются только числа впереди — коэффициенты.'] },
    { e: '🍭 ≠ 🍫   x ≠ x²', t: ['Fərqli konfetlər qarışmır', 'Different candies don’t mix', 'Разные конфеты не смешиваем'],
      b: ['Nigar xəbərdarlıq edir: “3 lolipop + 2 şokolad 5 lolipop deyil!” Eləcə də <b>3x + 2y</b> sadələşmir. <b>x</b> və <b>x²</b> də fərqlidir — biri tək konfet, o biri bütöv qutu. Adi ədədlər isə öz aralarında oxşardır: <b>4 + 3 = 7</b>. Gəl, bankaları düzəldək!',
        'Nigar warns: “3 lollipops + 2 chocolates is not 5 lollipops!” In the same way <b>3x + 2y</b> can’t be simplified. <b>x</b> and <b>x²</b> are different too: one is a single candy, the other a whole box. Plain numbers are like terms with each other: <b>4 + 3 = 7</b>. Let’s fix the jars!',
        'Нигяр предупреждает: «3 леденца + 2 шоколадки — это не 5 леденцов!» Так и <b>3x + 2y</b> не упрощается. <b>x</b> и <b>x²</b> тоже разные: одна конфета и целая коробка. А обычные числа подобны друг другу: <b>4 + 3 = 7</b>. Давай разложим конфеты по банкам!'] }
  ];
  var GAMES = [
    { id: 'jars', icon: '🫙', t: ['Konfet bankaları', 'Candy jars', 'Банки с конфетами'], d: ['Hər konfeti öz bankasına at: x, y, x² və ya ədəd', 'Drop each candy in its jar: x, y, x² or number', 'Положи каждую конфету в свою банку: x, y, x² или число'] },
    { id: 'like', icon: '🍬', t: ['Oxşar, yoxsa yox?', 'Like or not?', 'Подобные или нет?'], d: ['İki həd oxşardırmı? Tez qərar ver!', 'Are the two terms like terms? Decide fast!', 'Подобны ли два слагаемых? Решай быстро!'] },
    { id: 'catch', icon: '🧺', t: ['Konfet tutan səbət', 'Candy catcher', 'Корзинка для конфет'], d: ['Sadələşdirilmiş cavabı səbətlə tut', 'Catch the simplified answer in the basket', 'Поймай упрощённый ответ корзинкой'] },
    { id: 'match', icon: '🍭', t: ['Üçü bir sırada konfet', 'Match-3 candy', 'Три в ряд'], d: ['Oxşar konfetləri topla və cəmi tap', 'Collect the like candies and find the total', 'Собери подобные конфеты и найди сумму'] },
    { id: 'pairs', icon: '🃏', t: ['Konfet kartları', 'Candy cards', 'Конфетные карточки'], d: ['Hər ifadəni sadə cavabı ilə cütləşdir', 'Match each expression with its simplified form', 'Найди пару: выражение и его упрощение'] }
  ];

  /* ---------- question data ---------- */
  var JAR = [['x-lər', 'x terms', 'с x'], ['y-lər', 'y terms', 'с y'], ['x²-lər', 'x² terms', 'с x²'], ['ədədlər', 'numbers', 'числа']];
  var JAR_ITEMS = [['4x', 0], ['−2y', 1], ['7', 3], ['x²', 2], ['9y', 1], ['−x', 0], ['3x²', 2], ['12', 3], ['y', 1], ['5x', 0], ['−4x²', 2], ['−6', 3], ['0.5x', 0], ['2y', 1]];
  var LIKE_ITEMS = [['3a, 7a', 1], ['2x, 2x²', 0], ['5ab, 3ba', 1], ['4y, 4', 0], ['−m, 6m', 1], ['x²y, xy²', 0], ['8, −3', 1], ['2p, 2q', 0], ['6t², −t²', 1], ['9k, 9', 0]];
  var LIKE_WHY = {
    '5ab, 3ba': ['ab = ba, ona görə oxşardır', 'ab = ba, so they are like terms', 'ab = ba, значит подобны'],
    '2x, 2x²': ['x və x² fərqli dərəcədir', 'x and x² have different powers', 'x и x² — разные степени'],
    'x²y, xy²': ['dərəcələr fərqli yerdədir', 'the powers are on different letters', 'степени у разных букв'],
    '8, −3': ['ədədlər öz aralarında oxşardır', 'numbers are like terms with each other', 'числа подобны друг другу'],
    '4y, 4': ['biri hərflidir, o biri yox', 'one has a letter, the other doesn’t', 'у одного есть буква, у другого нет'],
    '9k, 9': ['biri hərflidir, o biri yox', 'one has a letter, the other doesn’t', 'у одного есть буква, у другого нет']
  };
  var CATCH = [
    ['3a + 5a', '8a', ['15a', '8a²']], ['7x − 2x', '5x', ['9x', '5']], ['4y + y − 3y', '2y', ['8y', '1y²']],
    ['2m + 3n + 5m', '7m + 3n', ['10mn', '5m + 5n']], ['6p − p + 2', '5p + 2', ['7p', '6p + 2']], ['x² + 3x + 2x²', '3x² + 3x', ['6x²', '3x² + 2x']],
    ['5b + 4 − 2b − 1', '3b + 3', ['6b', '3b + 5']]
  ];
  var MATCH = [
    { tgt: 'a', like: ['2a', '5a', '−a', '3a'], sum: '9a', opts: ['9a', '11a', '8a'], dis: ['4b', 'a²', '6', '2ab', '3b', '−2a²', '7', 'b'] },
    { tgt: 'x²', like: ['x²', '4x²', '−2x²', '6x²'], sum: '9x²', opts: ['9x²', '13x²', '9x'], dis: ['3x', 'x', '5', '2y²', '−4x', 'xy', '8', 'y'] },
    { tgt: 'xy', like: ['3xy', '2yx', '−xy', '5xy'], sum: '9xy', opts: ['9xy', '11xy', '9x²y²'], dis: ['4x', '2y', 'x²y', '6', '−3y', 'x', 'y²', '5x'] }
  ];
  var PAIRS = [['4a + 3a', '7a'], ['5x + 2y + x', '6x + 2y'], ['9m − 4m', '5m'], ['2b + 6 + 3b', '5b + 6'], ['y² + y² + y', '2y² + y'], ['8k − k − 2k', '5k']];

  /* ---------- save ---------- */
  var Q = {};
  function load() { try { Q = Object.assign({ g: {} }, (window.S && S.ayx && S.ayx[KEY]) || {}); Q.g = Object.assign({}, Q.g || {}); } catch (e) { Q = { g: {} }; } }
  function store() { try { if (window.__AYX9_NOSAVE) return; S.ayx = S.ayx || {}; S.ayx[KEY] = JSON.parse(JSON.stringify(Q)); save(); } catch (e) { } }
  var starsOf = function (id) { return Q.g[id] || 0; };
  var totalStars = function () { return GAMES.reduce(function (s, g) { return s + starsOf(g.id); }, 0); };
  var played = function () { return GAMES.filter(function (g) { return starsOf(g.id) > 0; }).length; };

  /* ---------- styles ---------- */
  var CSS = '#ayx9{position:fixed;inset:0;z-index:60;background:#0f111a;color:#f8fafc;font-family:"Atkinson Hyperlegible",Nunito,system-ui,sans-serif;overflow-y:auto;-webkit-font-smoothing:antialiased}' +
    '#ayx9 *{box-sizing:border-box;min-width:0}#ayx9 .w{max-width:820px;margin:0 auto;padding:14px 16px 40px}' +
    '#ayx9 button{font:inherit;cursor:pointer;color:inherit}#ayx9 :focus-visible{outline:3px solid #facc15;outline-offset:2px}' +
    '#ayx9 .hd{display:flex;align-items:center;gap:14px;padding:6px 0 14px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:18px;flex-wrap:wrap}' +
    '#ayx9 .ex{background:#1b1f2d;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:8px 14px;font-weight:700;font-size:14px;min-height:40px}' +
    '#ayx9 .ico{width:42px;height:42px;border-radius:12px;background:#232838;display:grid;place-items:center;font-size:22px;flex:none}' +
    '#ayx9 .eye{font-size:12px;color:#94a3b8;letter-spacing:.08em;font-weight:700}#ayx9 h1{margin:2px 0 0;font:800 clamp(20px,3.4vw,26px)/1.1 "Atkinson Hyperlegible",Nunito,sans-serif}' +
    '#ayx9 .prog{margin-left:auto;text-align:right;font-size:13px;color:#cbd5e1;font-weight:700;min-width:150px}#ayx9 .prog i{display:block;height:6px;border-radius:9px;background:#232838;margin-top:6px;overflow:hidden}#ayx9 .prog i b{display:block;height:100%;background:#22c55e;border-radius:9px}' +
    '#ayx9 .rule{background:#171a26;border:1px solid rgba(255,255,255,.08);border-left:5px solid #f472b6;border-radius:14px;padding:14px 16px;margin-bottom:16px;line-height:1.55;font-size:15.5px}' +
    '#ayx9 .cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))}' +
    '#ayx9 .card{background:#171a26;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:18px;text-align:left;display:grid;gap:8px;align-content:start;transition:transform .15s,border-color .15s;min-height:150px}' +
    '#ayx9 .card:hover{transform:translateY(-2px);border-color:rgba(244,114,182,.5)}#ayx9 .card .ic{width:48px;height:48px;border-radius:12px;background:#232838;display:grid;place-items:center;font-size:24px}' +
    '#ayx9 .card b{font-size:17px}#ayx9 .card span{color:#94a3b8;font-size:14px;line-height:1.4}#ayx9 .st{color:#475569;letter-spacing:2px;font-size:14px}#ayx9 .st .on{color:#facc15}' +
    '#ayx9 .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}#ayx9 .pri{background:#10b981;color:#06281d!important;border:0;border-radius:12px;padding:12px 22px;font-weight:800;font-size:16px;min-height:46px}#ayx9 .pri:disabled{opacity:.4;cursor:not-allowed}' +
    '#ayx9 .gho{background:#1b1f2d;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:12px 18px;font-weight:700;min-height:46px}' +
    '#ayx9 .story{background:#171a26;border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:22px;text-align:center}#ayx9 .story .em{font-size:clamp(40px,8vw,64px);line-height:1.2;margin:6px 0 10px}#ayx9 .story h2{margin:0 0 10px;font-size:22px}#ayx9 .story p{font-size:17px;line-height:1.6;color:#e2e8f0;max-width:620px;margin:0 auto}' +
    '#ayx9 .dots{display:flex;gap:6px;justify-content:center;margin-top:16px}#ayx9 .dots i{width:8px;height:8px;border-radius:9px;background:#334155}#ayx9 .dots i.on{background:#f472b6;width:22px}' +
    '#ayx9 .gh{display:flex;align-items:center;gap:10px;margin-bottom:12px}#ayx9 .gh h2{flex:1;text-align:center;margin:0;font-size:16px}#ayx9 .sc{background:#171a26;border:1px solid rgba(255,255,255,.1);border-radius:99px;padding:5px 12px;font-size:13px;font-weight:800;white-space:nowrap}#ayx9 .sc .g{color:#22c55e}#ayx9 .sc .r{color:#f87171}' +
    '#ayx9 .ask{background:#171a26;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 14px;margin-bottom:12px;font-size:16px;font-weight:700}' +
    '#ayx9 .stage{position:relative;height:min(52vh,420px);background:#141722;border:1px solid rgba(255,255,255,.08);border-radius:16px;overflow:hidden}' +
    '#ayx9 .fall{position:absolute;left:50%;transform:translateX(-50%);background:#232838;border:2px solid #f472b6;border-radius:18px;padding:12px 20px;font:800 26px/1 "Atkinson Hyperlegible",sans-serif;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,.35)}#ayx9 .fall small{display:block;font-size:22px;text-align:center;margin-bottom:4px}' +
    '#ayx9 .floor{position:absolute;left:0;right:0;bottom:0;height:8px;background:#be123c}' +
    '#ayx9 .bins{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}#ayx9 .bin{background:#171a26;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 16px;min-width:110px;min-height:64px;font-weight:800;font-size:16px;display:grid;gap:2px;justify-items:center}#ayx9 .bin em{font-style:normal;font-size:24px}' +
    '#ayx9 .bin.ok{background:#14532d;border-color:#22c55e}#ayx9 .bin.no{background:#7f1d1d;border-color:#f87171}' +
    '#ayx9 .fb{min-height:26px;text-align:center;margin-top:8px;font-weight:700;color:#cbd5e1}' +
    '#ayx9 .lane{position:absolute;top:0;bottom:0;width:33.33%}#ayx9 .ans{position:absolute;top:0;transform:translate(-50%,0);background:#232838;border:2px solid #60a5fa;border-radius:16px;padding:10px 14px;font:800 20px/1.1 "Atkinson Hyperlegible",sans-serif;white-space:nowrap;text-align:center}' +
    '#ayx9 .bask{position:absolute;bottom:10px;transform:translateX(-50%);font-size:46px;transition:left .15s}' +
    '#ayx9 .grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:12px;max-width:470px;margin:0 auto}#ayx9 .cd{aspect-ratio:1;border-radius:16px;border:0;font:800 clamp(15px,3vw,22px)/1 "Atkinson Hyperlegible",sans-serif;color:#1e1b4b!important;box-shadow:inset 0 -5px 0 rgba(0,0,0,.18);transition:transform .2s,opacity .3s}' +
    '#ayx9 .cd.sel{outline:4px solid #fff;transform:scale(.92)}#ayx9 .cd.pop{opacity:0;transform:scale(1.4)}#ayx9 .cd.shake{animation:ay9s .35s}@keyframes ay9s{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '#ayx9 .mem{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:12px}#ayx9 .mc{min-height:86px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:#232838;font:800 clamp(14px,2.6vw,19px)/1.2 "Atkinson Hyperlegible",sans-serif;padding:8px}' +
    '#ayx9 .mc.up{background:#312e81;border-color:#818cf8}#ayx9 .mc.got{background:#14532d;border-color:#22c55e;cursor:default}' +
    '#ayx9 .opts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}#ayx9 .opts button{background:#171a26;border:2px solid rgba(255,255,255,.16);border-radius:14px;padding:12px 22px;font:800 20px/1 "Atkinson Hyperlegible",sans-serif;min-height:52px}' +
    '#ayx9 .opts button.ok{background:#14532d;border-color:#22c55e}#ayx9 .opts button.no{background:#7f1d1d;border-color:#f87171}' +
    '#ayx9 .ctl{display:flex;gap:12px;justify-content:center;margin-top:12px}#ayx9 .ctl button{width:80px;height:52px;border-radius:14px;background:#171a26;border:1px solid rgba(255,255,255,.14);font-size:22px}' +
    '#ayx9 .big{font:800 54px/1 "Atkinson Hyperlegible",sans-serif;color:#facc15;letter-spacing:6px;margin:8px 0}' +
    '#ayx9 .modal{max-width:440px;margin:12vh auto 0;background:#171a26;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:22px;text-align:center}#ayx9 .modal h2{margin:4px 0 8px}#ayx9 .modal p{color:#cbd5e1}' +
    '@media(max-width:560px){#ayx9 .mem{grid-template-columns:repeat(3,minmax(0,1fr))}#ayx9 .prog{margin-left:0;text-align:left}}' +
    '@media (prefers-reduced-motion:reduce){#ayx9 *{transition:none!important;animation:none!important}}';

  /* ---------- shell ---------- */
  var root = null, timers = [], keyH = null;
  function stopAll() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); cancelAnimationFrame(t); }); timers = []; if (keyH) { removeEventListener('keydown', keyH); keyH = null; } }
  function open() {
    load(); stopAll();
    if (!$('#ayx9-css')) { var st = document.createElement('style'); st.id = 'ayx9-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!$('link[href*="Atkinson+Hyperlegible"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap'; document.head.appendChild(l); }
    var old = $('#ayx9'); if (old) old.remove();
    root = document.createElement('div'); root.id = 'ayx9'; root.className = 'notr'; root.setAttribute('lang', LANG());
    document.body.appendChild(root); document.body.classList.add('ayx-open');
    try { if (window.NET && NET.track) NET.track('start', { game: 'algebra', stage: LV }); } catch (e) { }
    if (!Q.story) storyView(0); else mapView();
  }
  function close(go2) {
    stopAll(); if (root) root.remove(); root = null; document.body.classList.remove('ayx-open');
    try { go('map'); } catch (e) { }
  }
  function head() {
    var n = played(), s = totalStars();
    return '<div class="hd"><button class="ex" data-x="exit">' + T(TX.exit) + '</button><div class="ico">🍬</div><div><div class="eye">' + T(TX.eye) + '</div><h1>' + T(TX.title) + '</h1></div>' +
      '<div class="prog">' + n + '/5 ' + T(TX.games) + ' · ' + s + '/15 <span style="color:#facc15">★</span><i><b style="width:' + (n / 5 * 100) + '%"></b></i></div></div>';
  }
  function stars(k) { return '<span class="st">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= k ? 'on' : '') + '">★</span>'; }).join('') + '</span>'; }
  function bindExit() { var b = $('[data-x="exit"]', root); if (b) b.onclick = function () { close(); }; }

  function storyView(i) {
    stopAll(); var p = STORY[i];
    root.innerHTML = '<div class="w">' + head() + '<div class="story"><div class="em">' + p.e + '</div><h2>' + T(p.t) + '</h2><p>' + T(p.b) + '</p>' +
      '<div class="dots">' + STORY.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center">' + (i > 0 ? '<button class="gho" data-x="prev">' + T(TX.back) + '</button>' : '') +
      '<button class="pri" data-x="next">' + (i < STORY.length - 1 ? T(TX.next) : T(TX.toGames)) + '</button></div></div></div>';
    bindExit();
    $('[data-x="next"]', root).onclick = function () { if (i < STORY.length - 1) storyView(i + 1); else { Q.story = 1; store(); mapView(); } };
    var pv = $('[data-x="prev"]', root); if (pv) pv.onclick = function () { storyView(i - 1); };
    $('[data-x="next"]', root).focus();
  }

  function mapView() {
    stopAll(); var all = played() === 5;
    root.innerHTML = '<div class="w">' + head() + '<div class="rule">' + T(TX.rule) + '</div><div class="cards">' +
      GAMES.map(function (g, i) { return '<button class="card" data-g="' + i + '"><div class="ic">' + g.icon + '</div><b>' + T(g.t) + '</b><span>' + T(g.d) + '</span>' + stars(starsOf(g.id)) + '</button>'; }).join('') +
      '</div><div class="row"><button class="pri" data-x="fin" ' + (all ? '' : 'disabled') + '>' + T(TX.finish) + '</button><button class="gho" data-x="story">' + T(TX.story) + '</button></div>' +
      (all ? '' : '<p style="color:#94a3b8;margin-top:8px">' + T(TX.finishHint) + '</p>') + '</div>';
    bindExit();
    root.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { intro(+b.dataset.g); }; });
    $('[data-x="story"]', root).onclick = function () { storyView(0); };
    $('[data-x="fin"]', root).onclick = complete;
  }

  function intro(gi) {
    stopAll(); var g = GAMES[gi];
    root.innerHTML = '<div class="w"><div class="gh"><button class="ex" data-x="back">' + T(TX.back) + '</button><h2>' + g.icon + ' ' + T(g.t) + '</h2></div>' +
      '<div class="modal"><div style="font-size:42px">' + g.icon + '</div><h2>' + T(g.t) + '</h2><p>' + T(g.d) + '</p><button class="pri" style="width:100%" data-x="go">' + T(TX.start) + '</button></div></div>';
    $('[data-x="back"]', root).onclick = mapView; $('[data-x="go"]', root).onclick = function () { RUN[g.id](gi); }; $('[data-x="go"]', root).focus();
  }

  function gameFrame(gi, ask, score) {
    var g = GAMES[gi];
    root.innerHTML = '<div class="w"><div class="gh"><button class="ex" data-x="back">' + T(TX.back) + '</button><h2>' + g.icon + ' ' + T(g.t) + '</h2><span class="sc" id="a9sc">' + score + '</span></div>' +
      '<div class="ask" id="a9ask">' + ask + '</div><div class="stage" id="a9st"></div><div id="a9ui"></div><div class="fb" id="a9fb" aria-live="polite"></div></div>';
    $('[data-x="back"]', root).onclick = mapView;
  }
  var scoreTxt = function (i, n, ok, bad) { return (i + 1 > n ? n : i + 1) + '/' + n + ' · <span class="g">✓ ' + ok + '</span> · <span class="r">✗ ' + bad + '</span>'; };
  function result(gi, mistakes, ok, n) {
    stopAll(); var g = GAMES[gi], st = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    var best = Math.max(starsOf(g.id), st); Q.g[g.id] = best; store();
    try { if (window.NET && NET.track) NET.track('answer', { game: 'algebra', stage: LV, tag: 'w9-' + g.id, ok: st >= 2 }); } catch (e) { }
    root.innerHTML = '<div class="w"><div class="modal"><div style="font-size:42px">' + g.icon + '</div><h2>' + T(TX.res) + '</h2><div class="big">' + '★'.repeat(st) + '<span style="color:#334155">' + '★'.repeat(3 - st) + '</span></div>' +
      '<p>' + ok + ' / ' + n + ' ' + T(TX.ok) + ' · ' + mistakes + ' ' + T(TX.bad) + '</p><div class="row" style="justify-content:center"><button class="pri" data-x="list">' + T(TX.list) + '</button><button class="gho" data-x="again">' + T(TX.again) + '</button></div></div></div>';
    $('[data-x="list"]', root).onclick = mapView; $('[data-x="again"]', root).onclick = function () { RUN[g.id](gi); }; $('[data-x="list"]', root).focus();
    try { if (window.sfx) sfx(st === 3 ? 'crystal' : 'level'); } catch (e) { }
  }
  function say(t, good) { var f = $('#a9fb', root); if (f) { f.innerHTML = t; f.style.color = good ? '#4ade80' : '#f87171'; } try { if (window.sfx) sfx(good ? 'ok' : 'bad'); } catch (e) { } }

  /* ---------- game 1 & 2: falling sort ---------- */
  function fallingSort(gi, items, bins, label, why) {
    var list = shuf(items).slice(0, 8), i = 0, ok = 0, bad = 0, y = 0, busy = false, el;
    gameFrame(gi, T(GAMES[gi].d), scoreTxt(0, list.length, 0, 0));
    var st = $('#a9st', root); st.innerHTML = '<div class="floor"></div>';
    var ui = $('#a9ui', root);
    ui.innerHTML = '<div class="bins">' + bins.map(function (b, k) { return '<button class="bin" data-b="' + k + '"><em>' + b[0] + '</em>' + b[1] + '</button>'; }).join('') + '</div>';
    function next() {
      if (i >= list.length) return result(gi, bad, ok, list.length);
      busy = false; y = 0; if (el) el.remove();
      el = document.createElement('div'); el.className = 'fall'; el.style.top = '0px'; el.innerHTML = '<small>🍬</small>' + esc(label(list[i])); st.appendChild(el);
      $('#a9sc', root).innerHTML = scoreTxt(i, list.length, ok, bad);
    }
    function answer(k) {
      if (busy) return; busy = true; var right = list[i][1], good = k === right;
      var b = ui.querySelector('[data-b="' + k + '"]'), rb = ui.querySelector('[data-b="' + right + '"]');
      if (good) { ok++; b.classList.add('ok'); say(T(TX.right) + ' ' + (why ? why(list[i], good) : ''), true); }
      else { bad++; if (b) b.classList.add('no'); rb.classList.add('ok'); say(T(TX.wrong) + ' · ' + (why ? why(list[i], good) : ''), false); }
      timers.push(setTimeout(function () { ui.querySelectorAll('.bin').forEach(function (x) { x.classList.remove('ok', 'no'); }); i++; next(); }, good ? 700 : 1500));
    }
    ui.querySelectorAll('[data-b]').forEach(function (b) { b.onclick = function () { answer(+b.dataset.b); }; });
    keyH = function (e) { var n = +e.key; if (n >= 1 && n <= bins.length) answer(n - 1); }; addEventListener('keydown', keyH);
    var last = performance.now();
    var tick = function (now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!busy && el) { y += dt * (st.clientHeight - 90) / 7; el.style.top = y + 'px'; if (y > st.clientHeight - 80) answer(-1); }
      timers.push(requestAnimationFrame(tick));
    };
    next(); timers.push(requestAnimationFrame(tick));
  }
  var whyJar = function (it) { return ['x', 'y', 'x²', T(['ədəd', 'number', 'число'])][it[1]] + ' ✓'; };
  var RUN = {
    jars: function (gi) { fallingSort(gi, JAR_ITEMS, JAR.map(function (j, k) { return [['🍭', '🍫', '🎁', '🔢'][k], T(j)]; }), function (it) { return it[0]; }, function (it) { return '→ ' + T(JAR[it[1]]); }); },
    like: function (gi) {
      fallingSort(gi, LIKE_ITEMS, [['✅', T(['Oxşar', 'Like', 'Подобные'])], ['❌', T(['Oxşar deyil', 'Not like', 'Не подобные'])]],
        function (it) { return it[0]; },
        function (it) { var w = LIKE_WHY[it[0]]; return w ? T(w) : (it[1] ? T(['eyni hərf, eyni dərəcə', 'same letter, same power', 'та же буква, та же степень']) : T(['hərflər fərqlidir', 'the letters are different', 'буквы разные'])); });
    },
    catch: function (gi) { catchGame(gi); },
    match: function (gi) { matchGame(gi); },
    pairs: function (gi) { pairsGame(gi); }
  };
  // Like/not bins: item[1]=1 means like -> bin 0; convert data once
  LIKE_ITEMS = LIKE_ITEMS.map(function (it) { return [it[0], it[1] ? 0 : 1]; });

  /* ---------- game 3: catcher ---------- */
  function catchGame(gi) {
    var list = shuf(CATCH).slice(0, 6), i = 0, ok = 0, bad = 0, lane = 1, busy = false, y = 0, items = [];
    gameFrame(gi, '', scoreTxt(0, list.length, 0, 0));
    var st = $('#a9st', root), ui = $('#a9ui', root);
    ui.innerHTML = '<div class="ctl"><button data-m="-1" aria-label="Left">◀</button><button data-m="1" aria-label="Right">▶</button></div>';
    var bask = document.createElement('div'); bask.className = 'bask'; bask.textContent = '🧺'; st.appendChild(bask);
    var setLane = function (l) { lane = Math.max(0, Math.min(2, l)); bask.style.left = (16.66 + lane * 33.33) + '%'; };
    ui.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { setLane(lane + +b.dataset.m); }; });
    st.onclick = function (e) { var r = st.getBoundingClientRect(); setLane(Math.floor((e.clientX - r.left) / r.width * 3)); };
    keyH = function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); setLane(lane - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); setLane(lane + 1); } }; addEventListener('keydown', keyH);
    function next() {
      if (i >= list.length) return result(gi, bad, ok, list.length);
      items.forEach(function (x) { x.remove(); }); items = []; busy = false; y = 0;
      var q = list[i], ans = shuf([q[1]].concat(q[2]));
      $('#a9ask', root).innerHTML = T(['Sadələşdir: ', 'Simplify: ', 'Упрости: ']) + '<b style="font-size:20px">' + esc(q[0]) + '</b>';
      ans.forEach(function (a, k) { var d = document.createElement('div'); d.className = 'ans'; d.style.left = (16.66 + k * 33.33) + '%'; d.innerHTML = '🍬<br>' + esc(a); d.dataset.v = a; st.appendChild(d); items.push(d); });
      $('#a9sc', root).innerHTML = scoreTxt(i, list.length, ok, bad);
    }
    var last = performance.now();
    var tick = function (now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!busy && items.length) {
        y += dt * (st.clientHeight - 140) / 6.5; items.forEach(function (d) { d.style.top = y + 'px'; });
        if (y >= st.clientHeight - 150) {
          busy = true; var got = items[lane].dataset.v, q = list[i], good = got === q[1];
          if (good) { ok++; say(T(TX.right) + ' ' + esc(q[0]) + ' = <b>' + esc(q[1]) + '</b>', true); items[lane].style.borderColor = '#22c55e'; }
          else { bad++; say(T(TX.wrong) + ' · ' + esc(q[0]) + ' = <b>' + esc(q[1]) + '</b>', false); items[lane].style.borderColor = '#f87171'; }
          timers.push(setTimeout(function () { i++; next(); }, good ? 900 : 1800));
        }
      }
      timers.push(requestAnimationFrame(tick));
    };
    setLane(1); next(); timers.push(requestAnimationFrame(tick));
  }

  /* ---------- game 4: match-3 candy board ---------- */
  var CANDY = ['#f9a8d4', '#fde68a', '#a7f3d0', '#bfdbfe', '#ddd6fe', '#fed7aa'];
  function matchGame(gi) {
    var rounds = MATCH.slice(), r = 0, bad = 0, ok = 0;
    gameFrame(gi, '', scoreTxt(0, rounds.length, 0, 0));
    var st = $('#a9st', root); st.style.height = 'auto';
    function round() {
      if (r >= rounds.length) return result(gi, bad, ok, rounds.length);
      var R = rounds[r], terms = shuf(R.like.concat(R.dis));
      while (terms.length < 25) terms.push(shuf(R.dis)[0]);
      terms = shuf(terms.slice(0, 25)); var need = 0, found = 0;
      // ensure all like terms are on the board
      R.like.forEach(function (t) { if (terms.indexOf(t) < 0) terms[Math.floor(Math.random() * 25)] = t; });
      need = terms.filter(function (t) { return R.like.indexOf(t) >= 0; }).length;
      $('#a9ask', root).innerHTML = T(['<b>' + R.tgt + '</b> ilə oxşar olan bütün hədlərə toxun', 'Tap every term that is like <b>' + R.tgt + '</b>', 'Нажми на все слагаемые, подобные <b>' + R.tgt + '</b>']) + ' (' + need + ')';
      st.innerHTML = '<div class="grid">' + terms.map(function (t, k) { return '<button class="cd" data-t="' + esc(t) + '" style="background:' + CANDY[(k * 7 + r) % CANDY.length] + '">' + esc(t) + '</button>'; }).join('') + '</div>';
      $('#a9ui', root).innerHTML = ''; $('#a9sc', root).innerHTML = scoreTxt(r, rounds.length, ok, bad);
      var picked = [];
      st.querySelectorAll('.cd').forEach(function (b) {
        b.onclick = function () {
          if (b.classList.contains('sel') || found >= need) return;
          if (R.like.indexOf(b.dataset.t) >= 0) { b.classList.add('sel'); picked.push(b.dataset.t); found++; try { if (window.sfx) sfx('click'); } catch (e) { }
            if (found === need) { timers.push(setTimeout(function () { st.querySelectorAll('.cd.sel').forEach(function (x) { x.classList.add('pop'); }); askSum(R, picked); }, 400)); } }
          else { bad++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); say(T(TX.wrong) + ' · ' + esc(b.dataset.t) + ' ' + T(['oxşar deyil', 'is not like', 'не подобно']) + ' ' + R.tgt, false); $('#a9sc', root).innerHTML = scoreTxt(r, rounds.length, ok, bad); }
        };
      });
    }
    function askSum(R, picked) {
      $('#a9ask', root).innerHTML = T(['Cəmi nədir? ', 'What is the total? ', 'Чему равна сумма? ']) + '<b style="font-size:20px">' + esc(picked.join(' + ').replace(/\+ −/g, '− ')) + '</b>';
      var ui = $('#a9ui', root); ui.innerHTML = '<div class="opts">' + shuf(R.opts).map(function (o) { return '<button data-o="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      var done = false;
      ui.querySelectorAll('[data-o]').forEach(function (b) {
        b.onclick = function () {
          if (done) return; done = true; var good = b.dataset.o === R.sum;
          if (good) { ok++; b.classList.add('ok'); say(T(TX.right) + ' = <b>' + R.sum + '</b>', true); }
          else { bad++; b.classList.add('no'); ui.querySelector('[data-o="' + R.sum + '"]').classList.add('ok'); say(T(TX.wrong) + ' · ' + T(['yalnız əmsalları topla', 'add only the coefficients', 'складывай только коэффициенты']) + ': <b>' + R.sum + '</b>', false); }
          timers.push(setTimeout(function () { r++; say('', true); round(); }, good ? 1000 : 2000));
        };
      });
    }
    round();
  }

  /* ---------- game 5: memory pairs ---------- */
  function pairsGame(gi) {
    var cards = shuf(PAIRS.reduce(function (a, p, k) { return a.concat([{ k: k, t: p[0] }, { k: k, t: p[1] }]); }, [])), open = [], got = 0, moves = 0, bad = 0, lock = false;
    gameFrame(gi, T(GAMES[gi].d), '');
    var upd = function () { $('#a9sc', root).innerHTML = T(['Cüt', 'Pairs', 'Пары']) + ' ' + got + '/' + PAIRS.length + ' · ' + T(['Gediş', 'Moves', 'Ходы']) + ' ' + moves; };
    var st = $('#a9st', root); st.style.height = 'auto';
    st.innerHTML = '<div class="mem">' + cards.map(function (c, i) { return '<button class="mc" data-i="' + i + '" aria-label="card">🍬</button>'; }).join('') + '</div>';
    upd();
    st.querySelectorAll('.mc').forEach(function (b) {
      b.onclick = function () {
        var c = cards[+b.dataset.i]; if (lock || b.classList.contains('up') || b.classList.contains('got')) return;
        b.classList.add('up'); b.textContent = c.t; open.push([b, c]);
        if (open.length === 2) {
          moves++; lock = true; var a = open[0], z = open[1];
          if (a[1].k === z[1].k) { a[0].classList.add('got'); z[0].classList.add('got'); got++; say(T(TX.right) + ' ' + esc(PAIRS[a[1].k][0]) + ' = <b>' + esc(PAIRS[a[1].k][1]) + '</b>', true); open = []; lock = false; upd();
            if (got === PAIRS.length) timers.push(setTimeout(function () { result(gi, Math.max(0, moves - PAIRS.length - 2) >> 1, PAIRS.length, PAIRS.length); }, 900)); }
          else { bad++; timers.push(setTimeout(function () { [a, z].forEach(function (x) { x[0].classList.remove('up'); x[0].textContent = '🍬'; }); open = []; lock = false; upd(); }, 1000)); }
        }
      };
    });
  }

  /* ---------- finish the level ---------- */
  function complete() {
    if (played() < 5) return;
    var a = totalStars(), mx = 15, e = a >= mx * .8 ? 3 : a >= mx * .55 ? 2 : 1, first = false;
    try {
      S.cleared = S.cleared || []; S.stars = S.stars || []; first = !S.cleared[LV]; S.cleared[LV] = true; S.stars[LV] = Math.max(S.stars[LV] || 0, e);
      if (S.learned) S.learned[LV] = true; S.coins = (S.coins || 0) + (first ? 30 : 10); try { addXP(first ? 100 : 30); } catch (x) { }
      if (!window.__AYX9_NOSAVE) save();
      if (window.NET && NET.track) NET.track('clear', { game: 'algebra', stage: LV, data: { stars: e } });
    } catch (x) { }
    stopAll();
    root.innerHTML = '<div class="w"><div class="modal"><div style="font-size:48px">🏆🍬</div><h2>' + T(TX.done) + '</h2><div class="big">' + '★'.repeat(e) + '<span style="color:#334155">' + '★'.repeat(3 - e) + '</span></div>' +
      '<p>+' + (first ? 30 : 10) + ' 🪙 · +' + (first ? 100 : 30) + ' XP</p><button class="pri" data-x="exit" style="width:100%">' + T(TX.exit).replace('← ', '') + ' →</button></div></div>';
    bindExit();
    try { if (window.FX && FX.burst) FX.burst(innerWidth / 2, innerHeight / 2.4, 120, ['#f472b6', '#facc15']); } catch (x) { }
  }

  /* ---------- hook into the world map ---------- */
  function isW9(i) { return +i === LV && i !== '' && i !== null && i !== undefined; }
  function unlockedOK() { try { return typeof isLevelUnlocked !== 'function' || isLevelUnlocked('algebra', LV); } catch (e) { return true; } }
  function hook() {
    ['stageIntro', 'startStage'].forEach(function (name) {
      var o = window[name]; if (typeof o !== 'function' || o.__w9) return;
      var w = function (i) { if (isW9(i) && unlockedOK()) { try { if (typeof closeModal === 'function') closeModal(); } catch (e) { } open(); return; } return o.apply(this, arguments); };
      Object.keys(o).forEach(function (k) { try { w[k] = o[k]; } catch (e) { } }); w.__w9 = 1; window[name] = w;
    });
  }
  hook(); var tries = 0, iv = setInterval(function () { hook(); if (++tries > 30) clearInterval(iv); }, 1000);
  window.AY9W_open = open;
})();
