/* ==== Side navigation: classes > games > levels, overall score, stacked progress bars ====
   Open/close with the panel icon (like Claude). On phones it slides over the page.
   Each game plugs in through NAV_GAMES below, so a redesigned game only needs its own entry. */

const NAV_KEY = "mz_nav";
const NAV = (() => {
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem(NAV_KEY) || "{}") || {};
  } catch (e) {}
  return { open: s.open !== false, cls: s.cls || {}, game: s.game || {} };
})();
const navSave = () => {
  try {
    localStorage.setItem(NAV_KEY, JSON.stringify({ open: NAV.open, cls: NAV.cls, game: NAV.game }));
  } catch (e) {}
};
const navPhone = () => matchMedia("(max-width: 900px)").matches;

/* Per-level state: 'mastered' (3 stars), 'cleared', 'progress' (started), 'todo' */
const navState = (cleared, stars, started) => (cleared ? (stars >= 3 ? "mastered" : "cleared") : started ? "progress" : "todo");
const NAV_GAMES = {
  algebra: {
    levels: () =>
      WORLDS.map((w, i) => ({
        name: w.name,
        sub: w.topic,
        state: navState(S.cleared[i], S.stars[i], stageMastery(i) > 0),
        open: unlocked(i),
      })),
    start: (i) => {
      go("map");
      startStage(i);
    },
    views: ["map", "play", "rush"],
  },
  ict: {
    levels: () =>
      XLV.map((L, i) => {
        const x = XS();
        return { name: L.name, state: navState(x.cleared[i], x.stars[i], x.best[i] > 0 || xlMastery(i) > 0), open: xlOpen(i) };
      }),
    start: (i) => {
      go("ict");
      xlStart(i);
    },
    views: ["ict", "ictplay"],
  },
  sci: {
    levels: () =>
      SCV.map((L, i) => {
        const x = SCS();
        return { name: L.name, state: navState(x.cleared[i], x.stars[i], x.best[i] > 0 || scMastery(i) > 0), open: scOpen(i) };
      }),
    start: (i) => {
      go("sci");
      scStart(i);
    },
    views: ["sci", "sciplay"],
  },
};
K3IDS.forEach(
  (g) =>
    (NAV_GAMES[g] = {
      levels: () =>
        K3[g].lv.map((L, i) => {
          const x = K3S(g);
          return { name: L.t, sub: L.n, state: navState(x.cleared[i], x.stars[i], x.best[i] > 0), open: k3Open(g, i) };
        }),
      start: (i) => {
        go("k3" + g);
        k3Start(g, i);
      },
      views: ["k3" + g],
    }),
);

const NAV_SEGS = [
  ["mastered", "Mastered (3 stars)"],
  ["cleared", "Cleared (1–2 stars)"],
  ["progress", "In progress"],
  ["todo", "Not started"],
];
function navCounts(levels) {
  const c = { mastered: 0, cleared: 0, progress: 0, todo: 0 };
  levels.forEach((l) => c[l.state]++);
  return c;
}
function navBar(c, total, label) {
  const segs = NAV_SEGS.filter(([k]) => c[k])
    .map(([k, n]) => `<span class="nb-seg nb-${k}" style="flex:${c[k]}" title="${n}: ${c[k]}"></span>`)
    .join("");
  const done = c.mastered + c.cleared;
  return `<span class="nb-bar" role="img" aria-label="${label}: ${done} of ${total} cleared">${segs}</span>`;
}

/* Overall score, the same formula the leaderboard uses */
function navScore() {
  try {
    const s = NET.summary();
    return (
      (s.xp || 0) +
      50 * ((s.stars || 0) + (s.ictStars || 0) + (s.sciStars || 0) + (s.k3Stars || 0)) +
      200 * ((s.crystals || 0) + (s.ictLevels || 0) + (s.sciLevels || 0) + (s.k3Levels || 0)) +
      10 * (s.boss || 0)
    );
  } catch (e) {
    return S.xp || 0;
  }
}

const NAV_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 4v16" stroke="currentColor" stroke-width="1.8"/></svg>';
const NAV_CHEV = '<svg class="nv-chev" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M4 2.5 7.5 6 4 9.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function navActiveGame() {
  for (const [id, g] of Object.entries(NAV_GAMES)) {
    if (g.views.includes(VIEW)) return id;
    if (VIEW === "k3play" && id === K3G) return id;
  }
  return null;
}

function navHTML() {
  const grade = S.grade || 7;
  const cats = gradeGames(grade);
  const active = navActiveGame();
  let all = { mastered: 0, cleared: 0, progress: 0, todo: 0 },
    allN = 0;
  const games = [];
  cats.forEach((c) =>
    c.games.forEach((g) => {
      const G = NAV_GAMES[g.id];
      const lv = G ? G.levels() : [];
      const cnt = navCounts(lv);
      Object.keys(all).forEach((k) => (all[k] += cnt[k]));
      allN += lv.length;
      games.push({ c, g, lv, cnt });
    }),
  );
  const pct = allN ? Math.round((100 * (all.mastered + all.cleared)) / allN) : 0;
  const score = navScore();
  const rail = cats
    .map((c) => {
      const g = c.games[0];
      return `<button class="nv-railbtn" data-rail="${c.games.length === 1 ? g.view : ""}" data-cls="${esc(c.subject)}" title="${c.subject}" style="--gc:${g.c1}"><span>${c.subject.slice(0, 2)}</span></button>`;
    })
    .join("");
  const tree = cats
    .map((c) => {
      const key = grade + ":" + c.subject;
      const open = NAV.cls[key] !== false;
      const items = games
        .filter((x) => x.c === c)
        .map(({ g, lv, cnt }) => {
          const gOpen = !!NAV.game[g.id] || active === g.id;
          const done = cnt.mastered + cnt.cleared;
          return `<li class="nv-game${active === g.id ? " on" : ""}" style="--gc:${g.c1}">
  <div class="nv-grow"><button class="nv-tog" data-game="${g.id}" aria-expanded="${gOpen}" aria-label="Show levels: ${esc(g.name)}">${NAV_CHEV}</button>
  <button class="nv-gname" data-go="${g.view}"><span class="nv-dot"></span><span class="nv-gt notr">${esc(g.name)}</span><span class="nv-cnt">${done}/${lv.length}</span></button></div>
  ${navBar(cnt, lv.length, g.name)}
  ${
    gOpen
      ? `<ol class="nv-levels">${lv
          .map(
            (l, i) =>
              `<li><button class="nv-lv st-${l.state}${l.open ? "" : " locked"}" data-start="${g.id}" data-i="${i}" ${l.open ? "" : 'aria-disabled="true"'}><span class="nv-ln">${i + 1}</span><span class="nv-lt">${esc(l.name)}</span>${
                l.open ? "" : '<span class="nv-lock" aria-hidden="true">🔒</span>'
              }</button></li>`,
          )
          .join("")}</ol>`
      : ""
  }</li>`;
        })
        .join("");
      return `<li class="nv-cls"><button class="nv-clsbtn" data-clskey="${esc(key)}" aria-expanded="${open}">${NAV_CHEV}<span>${c.subject}</span></button>${open ? `<ul class="nv-games">${items}</ul>` : ""}</li>`;
    })
    .join("");
  return `<div class="nv-head"><button class="nv-toggle" id="navToggle" aria-label="${NAV.open ? "Close sidebar" : "Open sidebar"}" aria-expanded="${NAV.open}" title="${NAV.open ? "Close sidebar" : "Open sidebar"}">${NAV_ICON}</button><b class="nv-title">Classes</b></div>
<div class="nv-body">
 <div class="nv-score">
  <p class="eyebrow">Your overall score</p>
  <div class="nv-big"><b>${score.toLocaleString("en-US")}</b><span>points</span></div>
  ${navBar(all, allN, "All games")}
  <p class="nv-sub">${all.mastered + all.cleared} of ${allN} levels cleared · ${pct}%</p>
  <div class="nv-legend">${NAV_SEGS.map(([k, n]) => `<span><i class="nb-${k}"></i>${n}</span>`).join("")}</div>
 </div>
 <label class="nv-grade"><span>Grade</span><select id="navGrade">${GRADES.map((g) => `<option value="${g}"${g === grade ? " selected" : ""}>Grade ${g}</option>`).join("")}</select></label>
 ${cats.length ? `<ul class="nv-tree">${tree}</ul>` : `<p class="nv-empty">Grade ${grade} games are coming soon</p>`}
 <button class="nv-all" data-go="home">All games</button>
</div>
<div class="nv-rail">${rail}</div>`;
}

function navRender() {
  if (typeof VIEW === "undefined") return;
  let el = $("#sidenav");
  const show = VIEW !== "auth" && !!NET.user;
  document.body.classList.toggle("has-nav", show);
  document.body.classList.toggle("nav-closed", show && !NAV.open);
  document.body.classList.toggle("in-game", show && !!navActiveGame());
  if (!show) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = H('<aside class="sidenav" id="sidenav" aria-label="Classes and games"></aside>');
    document.body.prepend(el);
    el.addEventListener("click", navClick);
    el.addEventListener("change", (e) => {
      if (e.target.id === "navGrade") {
        S.grade = +e.target.value;
        save();
        typeof setGrade === "function" ? setGrade(S.grade) : go("home");
        navRender();
      }
    });
  }
  const st = el.querySelector(".nv-body") ? el.querySelector(".nv-body").scrollTop : 0;
  el.innerHTML = navHTML();
  const b = el.querySelector(".nv-body");
  if (b) b.scrollTop = st;
  navTopBtn();
}

function navSetOpen(v) {
  NAV.open = v;
  navSave();
  navRender();
}

function navClick(e) {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.id === "navToggle") return navSetOpen(!NAV.open);
  if (t.dataset.clskey) {
    const k = t.dataset.clskey;
    NAV.cls[k] = NAV.cls[k] === false;
    navSave();
    return navRender();
  }
  if (t.dataset.game) {
    const id = t.dataset.game;
    NAV.game[id] = !(NAV.game[id] || navActiveGame() === id);
    navSave();
    return navRender();
  }
  if (t.dataset.rail !== undefined) {
    if (t.dataset.rail) {
      go(t.dataset.rail);
      return;
    }
    return navSetOpen(true);
  }
  if (t.dataset.go) {
    AU.init();
    go(t.dataset.go);
    if (navPhone()) navSetOpen(false);
    return;
  }
  if (t.dataset.start) {
    if (t.getAttribute("aria-disabled") === "true") return gtoast("Clear the previous level first");
    AU.init();
    NAV_GAMES[t.dataset.start].start(+t.dataset.i);
    if (navPhone()) navSetOpen(false);
  }
}

/* Small toggle in the top bar: shown on phones, and on desktop when the sidebar is closed */
function navTopBtn() {
  const top = $("#top");
  if (!top || !document.body.classList.contains("has-nav")) return;
  let b = $("#navTop", top);
  if (!b) {
    top.insertAdjacentHTML("afterbegin", `<button class="nav-topbtn" id="navTop" aria-label="Open sidebar" title="Open sidebar">${NAV_ICON}</button>`);
    b = $("#navTop", top);
    b.onclick = () => navSetOpen(!NAV.open);
  }
  b.setAttribute("aria-expanded", NAV.open);
}

/* Keep the sidebar in step with the game */
go = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    navRender();
    return r;
  })(go);
renderTop = ((orig) =>
  function () {
    orig.apply(this, arguments);
    navTopBtn();
  })(renderTop);
let navT = 0;
updTop = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    clearTimeout(navT);
    navT = setTimeout(navRender, 250);
    return r;
  })(updTop);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navPhone() && NAV.open && document.body.classList.contains("has-nav")) navSetOpen(false);
});
document.addEventListener("click", (e) => {
  if (!navPhone() || !NAV.open || !document.body.classList.contains("has-nav")) return;
  if (e.target.closest("#sidenav,#navTop")) return;
  if (e.target.closest(".modal,#ov")) return;
  navSetOpen(false);
});
if (navPhone()) NAV.open = false;
