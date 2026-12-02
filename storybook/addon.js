/* Mindoza: "Basat Təpəgözün oğurladığı rəqəmləri xilas edir" storybook.
   Adds a storybook button to World 1 (Deep Dive Mine, negative integers:
   adding and subtracting integers, Grade 7 Maths) and opens the book full screen. */
(function () {
  if (window.__basatBook) return;
  window.__basatBook = 1;
  var BASE = "https://raw.githubusercontent.com/QssAnalytic/mindoza-games/storybook-basat/storybook/";
  var css = document.createElement("style");
  css.textContent =
    "#bbOv{position:fixed;inset:0;z-index:99999;background:#1b1430;display:flex;flex-direction:column}" +
    "#bbOv iframe{flex:1;border:0;width:100%;height:100%;background:#1b1430}" +
    "#bbBar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 10px 6px 16px;" +
    "background:#120c22;color:#fff;font:700 15px/1.2 sans-serif}" +
    "#bbX{border:0;border-radius:999px;padding:8px 16px;background:#fff;color:#1b1430;font:700 14px sans-serif;cursor:pointer}" +
    ".bbBtn{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;padding:12px 14px;border:0;border-radius:16px;" +
    "cursor:pointer;text-align:left;color:#fff;background:linear-gradient(135deg,#7b3fe4,#e0574f);" +
    "box-shadow:0 6px 18px rgba(123,63,228,.35);font:700 15px/1.25 inherit}" +
    ".bbBtn:hover{filter:brightness(1.08)}.bbBtn img{width:64px;height:36px;object-fit:cover;border-radius:8px;flex:none}" +
    ".bbBtn small{display:block;font-weight:500;opacity:.9;font-size:12.5px}";
  document.head.appendChild(css);

  var html = null;
  function getHtml() {
    if (html) return Promise.resolve(html);
    return fetch(BASE + "index.html", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("book " + r.status);
      return r.text();
    }).then(function (t) {
      html = t.replace(/<head([^>]*)>/i, '<head$1><base href="' + BASE + '">');
      return html;
    });
  }

  function openBook() {
    if (document.getElementById("bbOv")) return;
    try { if (typeof closeModal === "function") closeModal(); } catch (e) {}
    var ov = document.createElement("div");
    ov.id = "bbOv";
    ov.innerHTML = '<div id="bbBar"><span>📖 Basat və rəqəmlər · 7-ci sinif riyaziyyat</span>' +
      '<button id="bbX" type="button">✕ Bağla</button></div>';
    document.body.appendChild(ov);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function close() {
      try { speechSynthesis.cancel(); } catch (e) {}
      ov.remove();
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.getElementById("bbX").onclick = close;
    document.addEventListener("keydown", onKey);
    getHtml().then(function (t) {
      var f = document.createElement("iframe");
      f.title = "Basat və rəqəmlər";
      f.allow = "fullscreen; autoplay";
      f.src = URL.createObjectURL(new Blob([t], { type: "text/html" }));
      ov.appendChild(f);
      f.focus();
    }).catch(function (e) {
      console.warn("storybook", e);
      ov.insertAdjacentHTML("beforeend", '<p style="color:#fff;margin:auto;font:600 18px sans-serif">Kitab yüklənmədi. Bir az sonra yenidən cəhd edin.</p>');
    });
  }
  window.openBasatBook = openBook;

  function addButton(world) {
    if (world !== 0) return;
    var m = document.querySelector("#ov .modal");
    if (!m || m.querySelector(".bbBtn")) return;
    var b = document.createElement("button");
    b.className = "bbBtn";
    b.type = "button";
    b.innerHTML = '<img src="' + BASE + 'img/cover.jpg" alt="">' +
      '<span>📖 Hekayə kitabı: Basat və rəqəmlər<small>Tam ədədlərin toplanması və çıxılması · 7-ci sinif</small></span>';
    b.onclick = openBook;
    var rows = m.querySelectorAll(".row");
    var last = rows[rows.length - 1];
    (last && last.parentNode ? last.parentNode : m).insertBefore(b, last ? last.nextSibling : null);
  }

  if (typeof window.stageIntro === "function") {
    var orig = window.stageIntro;
    window.stageIntro = function (e) {
      var r = orig.apply(this, arguments);
      try { addButton(+e); } catch (x) { console.warn("storybook btn", x); }
      return r;
    };
  }
  getHtml().catch(function () {});
})();
