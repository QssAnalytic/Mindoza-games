/* ==== Languages: English, Russian, Azerbaijani ====
   The game code writes English. This file translates what is on screen into the chosen language,
   using the dictionaries in src/lang/ru.json and src/lang/az.json (build.py puts them in I18N_DICT).

   Dictionary keys are the English text. Placeholders in keys:
     {n}  any number            e.g. "{n} coins"              -> "{n} монет"
     {x}  any text, which is    e.g. "Badge unlocked: {x}"    -> "Значок получен: {x}"
          translated too
   In translations, {n1} {n2} / {x1} {x2} pick placeholders by position when the word order changes,
   e.g. "{n} of {n} worlds cleared" -> "{n2} dünyadan {n1}-i keçildi".

   New code can also call T('English text') directly. Anything with class "notr" or translate="no"
   is never translated (names, Spanish words, code). */

const LANGS = [
  ["en", "English", "EN"],
  ["ru", "Русский", "RU"],
  ["az", "Azərbaycanca", "AZ"],
];
let LANG = (() => {
  try {
    const v = localStorage.getItem("mz_lang");
    return LANGS.some((l) => l[0] === v) ? v : "en";
  } catch (e) {
    return "en";
  }
})();

const I18N = { lang: null, exact: new Map(), nums: new Map(), pats: [] };
const I18N_NUM = /-?\d+(?:[.,]\d+)?/g;
const i18nKey = (s) => s.replace(/\s+/g, " ").trim();

function i18nCompile() {
  if (I18N.lang === LANG) return;
  I18N.lang = LANG;
  I18N.exact = new Map();
  I18N.nums = new Map();
  I18N.pats = [];
  const d = (typeof I18N_DICT !== "undefined" && I18N_DICT[LANG]) || {};
  for (const [k0, v] of Object.entries(d)) {
    if (!v) continue;
    const k = i18nKey(k0);
    if (/\{x\}/.test(k)) {
      const re = new RegExp(
        "^" +
          k
            .replace(/[.*+?^$()|[\]\\]/g, "\\$&")
            .replace(/\{n\}/g, "(-?\\d+(?:[.,]\\d+)?)")
            .replace(/\{x\}/g, "(.+?)") +
          "$",
      );
      const kinds = (k.match(/\{[nx]\}/g) || []).map((m) => m[1]);
      I18N.pats.push([re, v, kinds]);
    } else if (/\{n\}/.test(k)) I18N.nums.set(k, v);
    else I18N.exact.set(k, v);
  }
  // longer patterns first, so the most specific one wins
  I18N.pats.sort((a, b) => b[0].source.length - a[0].source.length);
}

/* Russian plural forms: {pl:монета|монеты|монет} follows the number just before it, {pl2:…} follows {n2} */
function i18nPlural(n, forms) {
  const f = forms.split("|");
  const v = Math.abs(parseFloat(String(n).replace(",", ".")));
  if (!Number.isInteger(v)) return f[1] || f[0];
  const a = v % 10,
    b = v % 100;
  if (a === 1 && b !== 11) return f[0];
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1] || f[0];
  return f[2] || f[1] || f[0];
}

function i18nFill(v, nums, xs) {
  let ni = 0,
    xi = 0,
    last = nums[0];
  return v.replace(/\{(n|x|pl)(\d?)(?::([^}]*))?\}/g, (_, kind, idx, forms) => {
    const i = idx ? +idx - 1 : null;
    if (kind === "n") {
      last = nums[i ?? ni++] ?? "";
      return last;
    }
    if (kind === "x") return xs[i ?? xi++] ?? "";
    return i18nPlural(i != null ? nums[i] : last, forms || "");
  });
}

/* Translate one string. Returns the same string when there is no translation. */
function T(s, depth) {
  if (LANG === "en" || s == null) return s;
  s = String(s);
  const k = i18nKey(s);
  if (!k || !/[A-Za-z]/.test(k)) return s;
  i18nCompile();
  const lead = s.match(/^\s*/)[0],
    tail = s.match(/\s*$/)[0];
  let out = I18N.exact.get(k);
  if (out == null) {
    const nums = k.match(I18N_NUM);
    if (nums) {
      const v = I18N.nums.get(k.replace(I18N_NUM, "{n}"));
      if (v != null) out = i18nFill(v, nums, []);
    }
  }
  if (out == null && (depth || 0) < 3) {
    for (const [re, v, kinds] of I18N.pats) {
      const m = k.match(re);
      if (!m) continue;
      const nums = [],
        xs = [];
      kinds.forEach((kind, i) => (kind === "n" ? nums.push(m[i + 1]) : xs.push(T(m[i + 1], (depth || 0) + 1))));
      out = i18nFill(v, nums, xs);
      break;
    }
  }
  return out == null ? s : lead + out + tail;
}

/* ---- applying translations to the page ---- */
const I18N_ATTRS = ["placeholder", "aria-label", "title", "alt"];
const I18N_TXT = new WeakMap(); // text node -> [english, what we wrote]
const I18N_ATT = new WeakMap(); // element -> {attr: [english, what we wrote]}
const i18nSkip = (el) => !el || !!el.closest("script,style,textarea,[contenteditable=true],.notr,[translate=no]");

function i18nText(n) {
  const cur = n.nodeValue;
  const rec = I18N_TXT.get(n);
  const src = rec && rec[1] === cur ? rec[0] : cur;
  if (!/[A-Za-z]/.test(src)) return;
  if (i18nSkip(n.parentElement)) return;
  const out = T(src);
  I18N_TXT.set(n, [src, out]);
  if (out !== cur) n.nodeValue = out;
}

function i18nAttrs(el) {
  if (!el.getAttribute || i18nSkip(el)) return;
  for (const a of I18N_ATTRS) {
    const cur = el.getAttribute(a);
    if (cur == null) continue;
    let m = I18N_ATT.get(el);
    const rec = m && m[a];
    const src = rec && rec[1] === cur ? rec[0] : cur;
    const out = T(src);
    if (!m) I18N_ATT.set(el, (m = {}));
    m[a] = [src, out];
    if (out !== cur) el.setAttribute(a, out);
  }
}

function i18nWalk(root) {
  if (!root) return;
  if (root.nodeType === 3) return i18nText(root);
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) {
    if (root.matches("script,style")) return;
    i18nAttrs(root);
  }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = w.nextNode())) {
    if (n.nodeType === 3) i18nText(n);
    else if (n.attributes && n.attributes.length) i18nAttrs(n);
  }
}

function i18nAll() {
  i18nWalk(document.body);
  if (document.title) {
    const t = document.querySelector("title");
    if (t && t.firstChild) i18nText(t.firstChild);
  }
}

const I18N_OBS = new MutationObserver((recs) => {
  for (const r of recs) {
    if (r.type === "characterData") i18nText(r.target);
    else if (r.type === "attributes") i18nAttrs(r.target);
    else r.addedNodes.forEach(i18nWalk);
  }
});

function setLang(v) {
  if (!LANGS.some((l) => l[0] === v)) v = "en";
  LANG = v;
  try {
    localStorage.setItem("mz_lang", v);
  } catch (e) {}
  try {
    S.settings.lang = v;
    save();
  } catch (e) {}
  document.documentElement.lang = v === "en" ? "en-GB" : v;
  i18nCompile();
  i18nAll();
  try {
    renderTop();
  } catch (e) {}
}

/* Language picker: in the top bar on every screen, including sign-in */
function langPicker() {
  return `<label class="langpick notr" title="Language / Язык / Dil"><span class="sr">Language</span><select id="langSel" aria-label="Language / Язык / Dil">${LANGS.map(
    ([c, name, short]) => `<option value="${c}"${c === LANG ? " selected" : ""} title="${name}">${short}</option>`,
  ).join("")}</select></label>`;
}

renderTop = ((orig) =>
  function () {
    orig.apply(this, arguments);
    const top = $("#top");
    if (!top || $("#langSel", top)) return;
    const gear = $("#setBtn", top);
    if (gear) gear.insertAdjacentHTML("beforebegin", langPicker());
    else top.insertAdjacentHTML("beforeend", '<span class="spacer"></span>' + langPicker());
    $("#langSel", top).onchange = (e) => setLang(e.target.value);
  })(renderTop);

/* On sign-in: a language picked on this device wins; a new device takes the language saved with the account */
hydrate = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    try {
      const v = r && r.settings && r.settings.lang;
      let chosenHere = false;
      try {
        chosenHere = !!localStorage.getItem("mz_lang");
      } catch (e) {}
      // a language picked on this device wins; otherwise use the one saved with the account
      if (!chosenHere && v && v !== LANG && LANGS.some((l) => l[0] === v)) setTimeout(() => setLang(v), 0);
      else if (r && r.settings) r.settings.lang = LANG;
    } catch (e) {}
    return r;
  })(hydrate);

document.documentElement.lang = LANG === "en" ? "en-GB" : LANG;
I18N_OBS.observe(document.documentElement, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: I18N_ATTRS,
});
