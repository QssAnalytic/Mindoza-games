/* Mindoza demo2: new home + subject screen + mission rule (2 games at 90%+).
   Loads after the other layers. Reads subjects and topics from the side menu,
   opens topics through it, and reads answers from S.mzstats.t (a = answered, c = correct). */
(function () {
  if (window.__mzxHome) return;
  window.__mzxHome = 1;

  var REPO = 'https://raw.githubusercontent.com/QssAnalytic/Mindoza-games/01d80699cf2a0c0e7a85a2ac255ccdb5458cf479/deploy/demo2/mzx-icons/';
  var ICON = { Maths: 'abacus', Science: 'magnet', ICT: 'desktop_computer', Physics: 'light_bulb', Chemistry: 'flying_saucer',
    Biology: 'microscope', Spanish: 'shallow_pan_of_food', English: 'open_book', History: 'castle', Geography: 'compass',
    Music: 'guitar', French: 'croissant', German: 'pretzel' };
  var MIN_Q = 5, PASS = 0.9, NEED = 2;
  function gS() { try { return S; } catch (e) { return window.S; } }
  function gN() { try { return NET; } catch (e) { return window.NET; } }

  var T = {
    az: { hi: 'Salam', lessons: 'DƏRSLƏR', today: 'Bu gün hansı fənni davam etdirək?', cont: 'QALDIĞIN YERDƏN DAVAM ET',
      go: 'Davam et →', left: 'missiya qalıb', lvl: 'səviyyə', subject: 'FƏNN', pick: 'Oyun seç', back: '← Dərslər',
      mission: '{n}-cü missiya', start: '{n}-cü missiyaya başla ▶', rule: 'Bir oyun seç. 2 oyunu ən azı 90%-lə bitirəndə missiya tamamlanır və növbəti açılır.',
      none: 'Hələ oyun seçilməyib', chosen: 'Seçildi: ', open: 'Bu missiyanın oyunları öz ekranında açılır.', grade: '{n}-ci sinif',
      done: 'Missiya tamamlandı! Növbəti missiya açıldı.', run: 'Nəticə: {p}% ({ok}/2 uğurlu oyun)', locked: 'Əvvəlki missiyanı tamamla',
      allDone: 'Bütün missiyalar tamamlandı', light: 'Açıq', dark: 'Tünd', played: 'oynanmayıb', best: 'ən yaxşı {p}%',
      empty: 'Bu sinif üçün fənlər tezliklə', shop: 'Mağaza', prog: 'İrəliləyiş', friends: 'Dostlar', admin: 'Admin', loading: 'Yüklənir…' },
    en: { hi: 'Hello', lessons: 'LESSONS', today: 'Which subject shall we continue today?', cont: 'CONTINUE WHERE YOU LEFT OFF',
      go: 'Continue →', left: 'missions left', lvl: 'levels', subject: 'SUBJECT', pick: 'Choose a game', back: '← Lessons',
      mission: 'Mission {n}', start: 'Start mission {n} ▶', rule: 'Choose a game. Finish 2 games with at least 90% correct to complete the mission and open the next one.',
      none: 'No game chosen yet', chosen: 'Chosen: ', open: "This mission's games open on their own screen.", grade: 'Grade {n}',
      done: 'Mission complete! The next mission is open.', run: 'Result: {p}% ({ok}/2 good games)', locked: 'Finish the previous mission first',
      allDone: 'All missions complete', light: 'Light', dark: 'Dark', played: 'not played', best: 'best {p}%',
      empty: 'Subjects for this grade are coming soon', shop: 'Shop', prog: 'Progress', friends: 'Friends', admin: 'Admin', loading: 'Loading…' },
    ru: { hi: 'Привет', lessons: 'УРОКИ', today: 'Какой предмет продолжим сегодня?', cont: 'ПРОДОЛЖИ С ТОГО МЕСТА',
      go: 'Продолжить →', left: 'миссий осталось', lvl: 'уровней', subject: 'ПРЕДМЕТ', pick: 'Выбери игру', back: '← Уроки',
      mission: 'Миссия {n}', start: 'Начать миссию {n} ▶', rule: 'Выбери игру. Пройди 2 игры минимум на 90%, чтобы завершить миссию и открыть следующую.',
      none: 'Игра ещё не выбрана', chosen: 'Выбрано: ', open: 'Игры этой миссии открываются на отдельном экране.', grade: '{n} класс',
      done: 'Миссия завершена! Следующая открыта.', run: 'Результат: {p}% ({ok}/2 удачных игр)', locked: 'Сначала заверши предыдущую миссию',
      allDone: 'Все миссии завершены', light: 'Светлая', dark: 'Тёмная', played: 'не сыграно', best: 'лучший {p}%',
      empty: 'Предметы для этого класса скоро появятся', shop: 'Магазин', prog: 'Прогресс', friends: 'Друзья', admin: 'Админ', loading: 'Загрузка…' }
  };
  function L() { var l = (localStorage.getItem('mz_lang') || 'en').slice(0, 2); return T[l] ? l : 'en'; }
  function t(k, v) { var s = (T[L()][k] || T.en[k] || k); if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]); return s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- store ---------- */
  function M() {
    var st = gS(); if (!st) return { m: {} };
    if (!st.mzm || st.mzm.v !== 1) st.mzm = { v: 1, m: {}, last: null };
    return st.mzm;
  }
  function persist() {
    try { var n = gN(); if (n && n.queueSave) n.queueSave(); } catch (e) {}
    try { localStorage.setItem('mzx_m_v1', JSON.stringify(M())); } catch (e) {}
  }
  function theme() { return localStorage.getItem('mzx_theme') === 'dark' ? 'dark' : 'light'; }

  /* ---------- reading the side menu ---------- */
  function subjects() {
    return $$('#sidenav .mzsb-go').map(function (b) {
      var txt = (b.innerText || '').replace(/\s+/g, ' ').trim();
      var m = txt.match(/^(.*?)\s*(\d+)\s*\/\s*(\d+)/);
      var tot = m ? +m[3] : 0; return { s: b.dataset.s, v: b.dataset.v, name: m ? m[1] : txt, done: Math.min(tot, (m ? +m[2] : 0) + extra(b.dataset.s)), total: tot };
    });
  }
  var TOP = {};
  async function topics(s) {
    var ex = $('#sidenav [data-exp="' + s + '"]');
    if (ex && ex.getAttribute('aria-expanded') !== 'true') { ex.click(); await wait(180); }
    var list = $$('#sidenav .mzsb-lv').map(function (b, k) {
      return { s: s, g: b.dataset.g, v: b.dataset.v, i: b.dataset.i, n: k, name: (b.innerText || '').replace(/^\s*\d+\s*/, '').replace(/\s+/g, ' ').trim(), was: /\bdn\b/.test(b.className) };
    });
    TOP[s] = list;
    return list;
  }
  function key(m) { return m.g + ':' + m.i; }
  function rec(m) { var r = M().m[key(m)]; if (!r) r = M().m[key(m)] = { ok: 0, runs: [], s: m.s, was: !!m.was }; return r; }
  function extra(s) { var n = 0, mm = M().m; for (var k in mm) if (mm[k].s === s && !mm[k].was && mm[k].ok >= NEED) n++; return n; }
  function passed(m) { var r = M().m[key(m)]; return m.was || (r && r.ok >= NEED); }
  function states(list) {
    var open = true;
    return list.map(function (m) {
      var st = passed(m) ? 'done' : open ? 'now' : 'lock';
      if (st === 'now') open = false;
      if (st === 'done') { /* keep open */ }
      return st;
    });
  }
  function current(list) { var st = states(list); var k = st.indexOf('now'); return k < 0 ? null : list[k]; }

  /* ---------- styles ---------- */
  var css = '\
body.mzx-nonav{padding-left:0!important}body.mzx-nonav #sidenav{display:none!important}\
#mzx{position:fixed;inset:0;z-index:2147482000;overflow:auto;font-family:Montserrat,system-ui,sans-serif;-webkit-font-smoothing:antialiased}\
#mzx.light{background:#f2f4f8;color:#0E0D2B}#mzx.dark{background:#0E0D2B;color:#fff}\
#mzx *{box-sizing:border-box}#mzx svg{display:inline-block;flex:none;max-width:none}#mzx small{display:inline}#mzx .x-gi svg{width:26px;height:26px;color:#fff}#mzx button{font-family:inherit;cursor:pointer}\
#mzx .x-w{max-width:1180px;margin:0 auto;padding:28px 32px 64px;display:flex;flex-direction:column;gap:28px}\
#mzx .x-hd{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\
#mzx .x-logo{display:flex;align-items:center;gap:10px;background:none;border:0;color:inherit;padding:0}\
#mzx .x-logo i{position:relative;width:34px;height:34px;border-radius:50%;border:2px solid #e8776b;display:grid;place-items:center;color:#c94a3d;font:800 17px Montserrat,sans-serif;font-style:normal}\
#mzx.dark .x-logo i{color:#f08b80}#mzx .x-logo b{font-weight:700;font-size:21px}\
#mzx .x-pill{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:99px;font-weight:700;font-size:14px;border:1px solid;text-decoration:none}\
#mzx.light .x-pill{background:#fff;border-color:#e3e5ee;color:#0E0D2B}#mzx.dark .x-pill{background:#16153a;border-color:#25234d;color:#fff}\
#mzx .x-sp{flex:1}#mzx .x-links{display:flex;gap:6px;flex-wrap:wrap}\
#mzx .x-lk{background:none;border:0;color:inherit;opacity:.75;font-weight:600;font-size:14px;padding:8px 10px;border-radius:10px}#mzx .x-lk:hover{opacity:1}\
#mzx .x-tg{display:inline-flex;padding:3px;border-radius:99px;border:1px solid}#mzx.light .x-tg{background:#fff;border-color:#e3e5ee}#mzx.dark .x-tg{background:#16153a;border-color:#25234d}\
#mzx .x-tg button{border:0;background:none;color:inherit;font-weight:700;font-size:13px;height:32px;padding:0 14px;border-radius:99px}\
#mzx .x-tg button[aria-pressed=true]{background:#14C2DC;color:#0E0D2B}\
#mzx .x-eb{font-size:13px;font-weight:700;letter-spacing:.4em}#mzx.light .x-eb{color:#0a7f93}#mzx.dark .x-eb{color:#14C2DC}\
#mzx h1{margin:0;font:200 60px/1.05 Raleway,Montserrat,sans-serif}#mzx h1 b{font-family:Montserrat,sans-serif;font-weight:800;letter-spacing:-.02em}\
#mzx .x-sub{font-size:16px;opacity:.75}\
#mzx .x-ban{position:relative;overflow:hidden;display:flex;align-items:center;gap:26px;padding:28px 32px;border-radius:24px;color:#fff;border:0;text-align:left;width:100%}\
#mzx.light .x-ban{background:linear-gradient(100deg,#0E0D2B 0%,#1d3c7a 55%,#14C2DC 100%)}\
#mzx.dark .x-ban{background:#16153a;border:1px solid #25234d}\
#mzx.dark .x-ban:before{content:"";position:absolute;right:-80px;top:-100px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(20,194,220,.32),rgba(20,194,220,0) 70%)}\
#mzx .x-ban img{position:relative;width:90px;height:90px;object-fit:contain}\
#mzx .x-ban .x-tx{position:relative;flex:1;display:flex;flex-direction:column;gap:6px}\
#mzx .x-ban .x-k{font-size:12px;font-weight:700;letter-spacing:.32em;color:#8fe9f6}#mzx.dark .x-ban .x-k{color:#14C2DC}\
#mzx .x-ban .x-h{font:300 30px Raleway,Montserrat,sans-serif}#mzx .x-ban .x-h b{font-family:Montserrat,sans-serif;font-weight:800}\
#mzx .x-ban .x-s{font-size:15px;opacity:.85}\
#mzx .x-cta{position:relative;height:58px;padding:0 28px;border-radius:14px;border:0;font-weight:800;font-size:17px;display:grid;place-items:center;white-space:nowrap}\
#mzx.light .x-cta{background:#fff;color:#0E0D2B}#mzx.dark .x-cta{background:#14C2DC;color:#0E0D2B}\
#mzx .x-cta[disabled]{background:rgba(255,255,255,.16)!important;color:rgba(255,255,255,.75)!important;cursor:default}\
#mzx .x-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}\
#mzx .x-card{display:flex;flex-direction:column;gap:14px;padding:22px;text-align:left;color:inherit;border:1px solid;font:inherit}\
#mzx.light .x-card{background:#fff;border-color:#e3e5ee;border-radius:16px;box-shadow:0 1px 0 #e3e5ee}\
#mzx.dark .x-card{background:#16153a;border-color:#25234d;border-radius:20px}\
#mzx .x-card:hover{border-color:#14C2DC}\
#mzx .x-card .x-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}\
#mzx .x-card img{width:56px;height:56px;object-fit:contain}\
#mzx.dark .x-card .x-ic{width:64px;height:64px;border-radius:18px;background:rgba(20,194,220,.14);display:grid;place-items:center}#mzx.dark .x-card .x-ic img{width:44px;height:44px}\
#mzx .x-card .x-nm{font-size:21px;font-weight:800;letter-spacing:-.01em}\
#mzx .x-badge{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 15px;border-radius:99px;background:#0E0D2B;color:#fff;font-size:18px;font-weight:800}\
#mzx .x-badge small{color:#a3a1c4;font-size:16px}\
#mzx .x-meta{font-size:13px;font-weight:600;opacity:.7}\
#mzx .x-cnt{display:flex;gap:18px;font-size:21px;font-weight:800}#mzx .x-cnt span{display:inline-flex;align-items:center;gap:6px}\
#mzx .x-cnt .x-g{color:#14C2DC}#mzx .x-cnt .x-e{color:#b3b1cf}\
#mzx .x-seg{display:flex;gap:4px}#mzx .x-seg.x-many{gap:2px}#mzx .x-seg i{flex:1;height:6px;border-radius:9px}\
#mzx.light .x-seg i{background:#ececf3}#mzx.dark .x-seg i{background:#2a2852}#mzx .x-seg i.x-on{background:#14C2DC}\
#mzx .x-shd{display:flex;align-items:flex-end;gap:22px;flex-wrap:wrap}#mzx .x-shd img{width:84px;height:84px;object-fit:contain}\
#mzx .x-shd .x-tt{flex:1;display:flex;flex-direction:column;gap:8px;min-width:220px}\
#mzx h2{margin:6px 0 0;font-size:26px;font-weight:800;letter-spacing:-.01em}\
#mzx .x-gg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\
#mzx .x-gc{display:flex;align-items:center;gap:14px;padding:20px;text-align:left;color:inherit;border:2px solid;font:inherit}\
#mzx.light .x-gc{background:#fff;border-color:#e3e5ee;border-radius:16px}#mzx.dark .x-gc{background:#16153a;border-color:#25234d;border-radius:20px}\
#mzx .x-gc[aria-pressed=true]{border-color:#14C2DC;box-shadow:0 0 0 4px rgba(20,194,220,.18)}#mzx.light .x-gc[aria-pressed=true]{background:#e9fafc}#mzx.dark .x-gc[aria-pressed=true]{background:#0f2f45}\
#mzx .x-gc .x-gi{width:54px;height:54px;flex:none;border-radius:16px;display:grid;place-items:center;font-size:26px;background:rgba(20,194,220,.14)}\
#mzx .x-gc .x-gt{flex:1;display:flex;flex-direction:column;gap:3px}#mzx .x-gc .x-gt b{font-size:17px}#mzx .x-gc .x-gt span{font-size:13px;font-weight:600;opacity:.7}\
#mzx .x-gc .x-ck{width:30px;height:30px;border-radius:50%;background:#14C2DC;color:#0E0D2B;display:grid;place-items:center;font-weight:900}\
#mzx .x-pan{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:18px;padding:28px 32px;border-radius:24px;color:#fff}\
#mzx.light .x-pan{background:linear-gradient(100deg,#0E0D2B 0%,#1d3c7a 55%,#14C2DC 100%)}#mzx.dark .x-pan{background:#16153a;border:1px solid #25234d}\
#mzx.dark .x-pan:before{content:"";position:absolute;right:-80px;top:-100px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(20,194,220,.32),rgba(20,194,220,0) 70%)}\
#mzx .x-pan>*{position:relative}#mzx .x-pan .x-row{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}\
#mzx .x-steps{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\
#mzx .x-st{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;border:0;padding:0}\
#mzx .x-st.x-done{background:#14C2DC;color:#0E0D2B}#mzx .x-st.x-now{background:#fff;color:#0E0D2B;box-shadow:0 0 0 4px rgba(20,194,220,.45)}\
#mzx .x-st.x-lock{background:rgba(255,255,255,.18);color:rgba(255,255,255,.8)}#mzx .x-ln{width:18px;height:3px;border-radius:3px;background:rgba(255,255,255,.25)}#mzx .x-ln.x-on{background:#14C2DC}\
#mzx .x-rule{font-size:15px;line-height:1.5;opacity:.85}#mzx .x-note{font-size:14px;font-weight:700}\
#mzx .x-grs{display:flex;gap:6px;flex-wrap:wrap}#mzx .x-grs button{height:36px;min-width:44px;padding:0 12px;border-radius:99px;border:1px solid;font-weight:700;background:none;color:inherit}\
#mzx.light .x-grs button{border-color:#e3e5ee;background:#fff}#mzx.dark .x-grs button{border-color:#25234d;background:#16153a}\
#mzx .x-grs button[aria-pressed=true]{background:#14C2DC!important;color:#0E0D2B;border-color:#14C2DC}\
#mzx-toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;background:#0E0D2B;color:#fff;border:1px solid #14C2DC;padding:14px 22px;border-radius:14px;font:700 15px Montserrat,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)}\
@media (max-width:900px){#mzx .x-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#mzx .x-gg{grid-template-columns:1fr}#mzx h1{font-size:40px}#mzx .x-ban{flex-wrap:wrap}}\
@media (max-width:520px){#mzx .x-grid{grid-template-columns:1fr}#mzx .x-w{padding:20px 16px 48px}}\
@media (prefers-reduced-motion:reduce){#mzx *{transition:none!important}}';

  function star(fill, stroke, s) { return '<svg width="' + s + '" height="' + s + '" style="width:' + s + 'px;height:' + s + 'px" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/></svg>'; }
  function segs(d, n) { var h = ''; for (var k = 0; k < n; k++) h += '<i class="' + (k < d ? 'x-on' : '') + '"></i>'; return '<span class="x-seg' + (n > 8 ? ' x-many' : '') + '">' + h + '</span>'; }
  function ord(n) { return n; }

  var RUN = null, EXITING = false;
  var root, view = null, curS = null, picked = null, hubGames = [];
  function ensure() {
    if (!$('#mzx-css')) {
      var st = document.createElement('style'); st.id = 'mzx-css'; st.textContent = css; document.head.appendChild(st);
      var lk = document.createElement('link'); lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800;900&family=Raleway:wght@200;300&display=swap';
      document.head.appendChild(lk);
    }
    document.body.classList.add('mzx-nonav');
    if (!root) { root = document.createElement('div'); root.id = 'mzx'; root.setAttribute('role', 'main'); document.body.appendChild(root); }
    root.className = theme();
    root.style.display = '';
  }
  function hide() { if (root) root.style.display = 'none'; view = null; }

  function header(extra) {
    var tot = subjects().reduce(function (a, s) { return [a[0] + s.done, a[1] + s.total]; }, [0, 0]);
    var nav = [['shop', t('shop')], ['progress', t('prog')], ['friends', t('friends')]];
    var nu = gN(); if (nu && nu.user && nu.user.admin) nav.push(['admin', t('admin')]);
    return '<div class="x-hd"><button class="x-logo" data-x="home" aria-label="Mindoza"><i>M</i><b>Mindoza</b></button>' + (extra || '') +
      '<span class="x-sp"></span><nav class="x-links" aria-label="Mindoza">' + nav.map(function (n) { return '<button class="x-lk" data-nav="' + n[0] + '">' + esc(n[1]) + '</button>'; }).join('') + '</nav>' +
      '<span class="x-tg" role="group" aria-label="Theme"><button data-th="light" aria-pressed="' + (theme() === 'light') + '">' + t('light') + '</button><button data-th="dark" aria-pressed="' + (theme() === 'dark') + '">' + t('dark') + '</button></span>' +
      '<span class="x-pill">' + tot[0] + ' / ' + tot[1] + ' ' + star('#14C2DC', '#14C2DC', 16) + '</span></div>';
  }
  function icon(s) { return REPO + (ICON[s] || 'open_book') + '.png'; }

  function card(s) {
    var d = s.done, n = s.total, dark = theme() === 'dark';
    if (dark) return '<button class="x-card" data-sub="' + esc(s.s) + '"><span class="x-top"><span class="x-ic"><img src="' + icon(s.s) + '" alt=""></span><span class="x-meta">' + d + '/' + n + ' ' + t('lvl') + '</span></span>' +
      '<span class="x-nm">' + esc(s.name) + '</span><span class="x-cnt"><span class="x-g">' + d + ' ' + star('#14C2DC', '#14C2DC', 22) + '</span><span class="x-e">' + (n - d) + ' ' + star('none', '#7a78a0', 22) + '</span></span>' + segs(d, n) + '</button>';
    return '<button class="x-card" data-sub="' + esc(s.s) + '"><span class="x-top"><img src="' + icon(s.s) + '" alt=""><span class="x-badge">' + d + ' ' + star('#14C2DC', '#14C2DC', 19) + '<small>/ ' + n + '</small></span></span>' +
      '<span class="x-nm">' + esc(s.name) + '</span><span class="x-meta">' + (n - d) + ' ' + t('left') + '</span>' + segs(d, n) + '</button>';
  }

  async function home() {
    if (RUN) { settle(); RUN = null; }
    ensure(); view = 'home';
    var subs = subjects();
    var lastS = (M().last && M().last.s) || (subs.filter(function (s) { return s.done > 0 && s.done < s.total; })[0] || subs[0] || {}).s;
    var ls = subs.filter(function (s) { return s.s === lastS; })[0];
    var bn = '';
    if (ls) {
      var list = TOP[ls.s] || await topics(ls.s), cm = current(list);
      if (cm) bn = '<button class="x-ban" data-sub="' + esc(ls.s) + '"><img src="' + icon(ls.s) + '" alt=""><span class="x-tx"><span class="x-k">' + t('cont') + '</span><span class="x-h">' + esc(ls.name) + ' · <b>' + t('mission', { n: cm.n + 1 }) + '</b></span><span class="x-s">' + esc(cm.name) + '</span></span><span class="x-cta">' + t('go') + '</span></button>';
    }
    var nn = gN(), name = (nn && nn.user && (nn.user.name || nn.user.username)) || '';
    root.innerHTML = '<div class="x-w">' + header() + '<div style="display:flex;flex-direction:column;gap:10px"><span class="x-eb">' + t('lessons') + '</span><h1>' + t('hi') + (name ? ', <b>' + esc(name) + '!</b>' : '!') + '</h1><span class="x-sub">' + t('today') + '</span></div>' +
      bn + (subs.length ? '<div class="x-grid">' + subs.map(card).join('') + '</div>' : '<p class="x-sub">' + t('empty') + '</p>') + '</div>';
    wire();
  }

  async function subject(s, keepPick) {
    ensure(); view = 'subject'; curS = s; if (!keepPick) picked = null;
    var sub = subjects().filter(function (x) { return x.s === s; })[0]; if (!sub) return home();
    var list = await topics(s), st = states(list), cm = current(list);
    var gr = (gS() && gS().grade) || 7;
    var grades = [5, 6, 7, 8, 9, 10, 11];
    var hd = header('<button class="x-pill" data-x="home">' + t('back') + '</button>');
    var stepsH = list.map(function (m, k) { return (k ? '<span class="x-ln' + (st[k] !== 'lock' ? ' x-on' : '') + '"></span>' : '') + '<button class="x-st x-' + st[k] + '" data-m="' + k + '" title="' + esc(m.name) + '" aria-label="' + esc((k + 1) + '. ' + m.name) + '">' + (st[k] === 'done' ? '✓' : st[k] === 'lock' ? '🔒︎' : (k + 1)) + '</button>'; }).join('');
    var d = list.filter(passed).length;
    var games = '';
    if (cm) {
      hubGames = await harvest(cm);
      if (hubGames.length) games = '<h2>' + t('pick') + '</h2><div class="x-gg">' + hubGames.map(function (g) {
        return '<button class="x-gc" data-g="' + esc(g.id) + '" aria-pressed="' + (picked === g.id) + '"><span class="x-gi" aria-hidden="true"' + (g.bg ? ' style="background:' + esc(g.bg) + '"' : '') + '>' + (g.svg || '🎮') + '</span><span class="x-gt"><b>' + esc(g.name) + '</b><span>' + esc(g.sub || '') + '</span></span>' + (picked === g.id ? '<span class="x-ck">✓</span>' : '') + '</button>';
      }).join('') + '</div>';
      else games = '<h2>' + t('pick') + '</h2><p class="x-sub">' + t('open') + '</p>';
    }
    var r = cm ? rec(cm) : null;
    var pick = hubGames.filter(function (g) { return g.id === picked; })[0];
    var need = hubGames.length > 0 && !pick;
    var panel = cm ? '<section class="x-pan"><div class="x-row"><span style="display:flex;flex-direction:column;gap:6px"><span class="x-ban x-k" style="all:unset;font-size:12px;font-weight:700;letter-spacing:.32em;color:' + (theme() === 'dark' ? '#14C2DC' : '#8fe9f6') + '">' + t('cont') + '</span><span style="font:300 28px Raleway,Montserrat,sans-serif">' + t('mission', { n: cm.n + 1 }) + ' · <b style="font-family:Montserrat,sans-serif;font-weight:800">' + esc(cm.name) + '</b></span></span><span class="x-steps" aria-label="' + (cm.n + 1) + ' / ' + list.length + '">' + stepsH + '</span></div>' +
      '<div class="x-row"><span style="flex:1;display:flex;flex-direction:column;gap:4px;min-width:240px"><span class="x-rule">' + t('rule') + '</span><span class="x-note">' + (r && r.runs.length ? t('run', { p: Math.round(100 * r.runs[r.runs.length - 1].acc), ok: r.ok }) + ' · ' : '') + (hubGames.length ? (pick ? t('chosen') + esc(pick.name) : t('none')) : '') + '</span></span>' +
      '<button class="x-cta" data-x="start"' + (need ? ' disabled' : '') + '>' + t('start', { n: cm.n + 1 }) + '</button></div></section>'
      : '<section class="x-pan"><div class="x-row"><b style="font-size:24px">' + t('allDone') + '</b><span class="x-steps">' + stepsH + '</span></div></section>';
    root.innerHTML = '<div class="x-w">' + hd +
      '<div class="x-shd"><img src="' + icon(s) + '" alt=""><div class="x-tt"><span class="x-eb">' + t('subject') + '</span><h1>' + esc(sub.name) + '</h1></div>' +
      '<span class="x-cnt" style="padding-bottom:6px"><span class="x-g">' + d + ' ' + star('#14C2DC', '#14C2DC', 24) + '</span><span class="x-e">' + (list.length - d) + ' ' + star('none', '#8f8db0', 24) + '</span></span></div>' +
      '<div class="x-grs" role="group" aria-label="Grade">' + grades.map(function (g) { return '<button data-gr="' + g + '" aria-pressed="' + (g === gr) + '">' + t('grade', { n: g }) + '</button>'; }).join('') + '</div>' +
      games + panel + '</div>';
    wire();
  }

  /* open the mission's own screen behind our layer and read its game cards.
     Game screens are #mzx<N>-hub (mzx19 = KS3 subjects, mzx18 = Maths); cards are .mzx<N>-c buttons. */
  function vis(h) { var cs = getComputedStyle(h), r = h.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; }
  function hubs() { return $$('[id^="mzx"][id$="-hub"]').filter(vis); }
  function hub() { return hubs()[0] || null; }
  function hubVisible() { return !!hub(); }
  function hubOnTop() {
    var h = hub(); if (!h) return false;
    var pts = [[0.5, 0.5], [0.3, 0.4], [0.7, 0.6]];
    for (var k = 0; k < pts.length; k++) { var e = document.elementFromPoint(innerWidth * pts[k][0], innerHeight * pts[k][1]); if (e && h.contains(e)) return true; }
    return false;
  }
  function cards(h) { return $$('button', h).filter(function (b) { return /\bmzx\d+-c\b/.test(b.className) && !b.hasAttribute('data-a'); }); }
  async function closeHubs() {
    var hs = hubs(); if (!hs.length) return;
    EXITING = true;
    hs.forEach(function (h) { var x = $('[data-a="exit"]', h); if (x) x.click(); });
    await wait(450); EXITING = false;
  }
  async function openMission(m) {
    await closeHubs();
    var ex = $('#sidenav [data-exp="' + m.s + '"]');
    if (ex && ex.getAttribute('aria-expanded') !== 'true') { ex.click(); await wait(180); }
    var b = $('#sidenav .mzsb-lv[data-g="' + m.g + '"][data-i="' + m.i + '"]');
    if (b) b.click();
    for (var k = 0; k < 12 && !hubVisible(); k++) await wait(150);
    await wait(250);
  }
  async function harvest(m) {
    if (!(M().hubFor === key(m) && hubVisible())) { await openMission(m); M().hubFor = key(m); }
    var h = hub(); if (!h) return [];
    return cards(h).map(function (c, k) {
      var nm = c.querySelector('b,strong,h3,h4,.t,.n'), sb = c.querySelector('p,small,.d,.s');
      var lines = (c.innerText || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var name = nm ? nm.textContent.trim() : (lines[0] || ('#' + (k + 1)));
      var sub = sb ? sb.textContent.trim() : (lines[1] || '');
      if (/★/.test(sub)) sub = '';
      var ico = c.querySelector('svg'), svg = '', bg = '';
      if (ico) { svg = ico.outerHTML.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, ''); bg = getComputedStyle(ico.parentElement).backgroundColor; }
      var stars = (c.innerText.match(/★/g) || []).length;
      return { id: h.id + '#' + k, k: k, name: name, sub: sub, svg: svg, bg: bg };
    });
  }

  /* ---------- runs and the 2 x 90% rule ---------- */
    function snap() { var o = {}, g = gS(), s = (g && g.mzstats && g.mzstats.t) || {}; for (var k in s) o[k] = { a: s[k].a || 0, c: s[k].c || 0 }; return o; }
  function settle() {
    if (!RUN) return;
    var now = snap(), da = 0, dc = 0;
    for (var k in now) { var b = RUN.snap[k] || { a: 0, c: 0 }; if (now[k].a > b.a) { da += now[k].a - b.a; dc += now[k].c - b.c; } }
    RUN.snap = now;
    if (da < MIN_Q) return;
    var m = RUN.m, r = rec(m), acc = dc / da;
    r.runs.push({ acc: Math.round(acc * 100) / 100, q: da, ts: Date.now() }); if (r.runs.length > 20) r.runs.shift();
    var before = r.ok >= NEED;
    if (acc >= PASS) r.ok++;
    persist();
    if (!before && r.ok >= NEED) toast(t('done')); else toast(t('run', { p: Math.round(acc * 100), ok: Math.min(r.ok, NEED) }));
  }
  function toast(msg) { var e = $('#mzx-toast'); if (e) e.remove(); e = document.createElement('div'); e.id = 'mzx-toast'; e.setAttribute('role', 'status'); e.textContent = msg; document.body.appendChild(e); setTimeout(function () { e.remove(); }, 4200); }

  async function start() {
    var list = TOP[curS] || await topics(curS), cm = current(list); if (!cm) return;
    M().last = { s: curS, k: key(cm) }; persist();
    if (!hubVisible() || M().hubFor !== key(cm)) { await openMission(cm); M().hubFor = key(cm); }
    RUN = { m: cm, snap: snap(), s: curS };
    hide();
    var p = hubGames.filter(function (g) { return g.id === picked; })[0], h = hub();
    if (p && h) { var c = cards(h)[p.k]; if (c) c.click(); }
  }

  /* ---------- events ---------- */
  function wire() {
    $$('[data-x="home"]', root).forEach(function (b) { b.onclick = function () { M().hubFor = null; home(); }; });
    $$('[data-sub]', root).forEach(function (b) { b.onclick = function () { subject(b.dataset.sub); }; });
    $$('[data-th]', root).forEach(function (b) { b.onclick = function () { localStorage.setItem('mzx_theme', b.dataset.th); view === 'subject' ? subject(curS, true) : home(); }; });
    $$('[data-g]', root).forEach(function (b) { b.onclick = function () { picked = picked === b.dataset.g ? null : b.dataset.g; subject(curS, true); }; });
    $$('[data-x="start"]', root).forEach(function (b) { b.onclick = start; });
    $$('[data-gr]', root).forEach(function (b) { b.onclick = async function () { try { setGrade(+b.dataset.gr); } catch (e) {} TOP = {}; M().hubFor = null; await wait(400); var ok = subjects().some(function (x) { return x.s === curS; }); ok ? subject(curS) : home(); }; });
    $$('[data-nav]', root).forEach(function (b) { b.onclick = function () { var n = $('.top .navb[data-nav="' + b.dataset.nav + '"]'); hide(); if (n) n.click(); }; });
    $$('.x-st.x-lock', root).forEach(function (b) { b.onclick = function () { toast(t('locked')); }; });
  }

  /* back from a game or the hub: settle the run and show our screen again */
  document.addEventListener('click', function (e) {
    var x = e.target.closest && e.target.closest('[id$="-hub"] [data-a="exit"]');
    if (x && RUN && !EXITING) { e.stopPropagation(); e.preventDefault(); settle(); var s = RUN.s; RUN = null; M().hubFor = null; subject(s); }
  }, true);

  var wasHub = false, lastHome = 0;
  setInterval(function () {
    if (!gS() || !$('#sidenav .mzsb-go')) return;
    if (RUN && view === null) {
      var top = hubOnTop();
      if (top && RUN.played) { settle(); var rs = RUN.s; RUN.played = false; subject(rs, true); }
      else if (!top) RUN.played = true;
    }
    var onHome = document.body.classList.contains('ui-home') && !document.body.classList.contains('in-game') && !document.body.classList.contains('ayx-open');
    if (onHome && view === null && Date.now() - lastHome > 600) { lastHome = Date.now(); home(); }
  }, 500);

  /* the site's own logo and "home" buttons land on our home */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.top .logo, [data-home]')) { setTimeout(function () { RUN = null; home(); }, 60); }
  }, true);

  window.MZX = { home: home, subject: subject, store: M, settle: settle };
})();
