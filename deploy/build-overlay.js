// Builds the "overlay" layer for the live site: languages (EN/RU/AZ) and the side navigation.
// The live page is core + KS3 add-on + patch (see README.md). The overlay is loaded after the patch
// by the PATCH_JS loader on the main service, so new features ship without re-sending the whole page.
//
//   node deploy/build-overlay.js        -> deploy/out/aq-ovl1.tsx, aq-ovl2.tsx ... (Railway function sources)
//
// Needs: terser (npm i terser). Run from the repository root.
const fs = require("fs"),
  path = require("path"),
  zlib = require("zlib"),
  crypto = require("crypto");
const { minify } = require("terser");
const ROOT = path.join(__dirname, ".."),
  SRC = path.join(ROOT, "src");
const OVERLAY_JS = ["nav.js", "i18n.js"]; // new files since the 6 Nov live build
const CSS_FROM = "/* ==== Languages ==== */"; // overlay CSS = styles.css from this marker to the end
const PIECE = 22000; // base64 characters per Railway function

function dicts() {
  const out = { ru: {}, az: {} };
  for (const f of fs.readdirSync(path.join(SRC, "lang")).filter((f) => f.endsWith(".tsv")).sort()) {
    const rows = fs
      .readFileSync(path.join(SRC, "lang", f), "utf8")
      .split("\n")
      .filter((r) => r.trim() && !r.startsWith("#"))
      .map((r) => r.split("\t"));
    const head = rows[0];
    for (const r of rows.slice(1))
      head.slice(1).forEach((code, i) => {
        if (out[code] && r[i + 1] && r[i + 1].trim()) out[code][r[0].trim()] = r[i + 1].trim();
      });
  }
  return out;
}

(async () => {
  const fonts =
    'try{var FL=document.createElement("link");FL.rel="stylesheet";FL.href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&family=Russo+One&display=swap";document.head.appendChild(FL)}catch(e){}\n';
  const js =
    "var I18N_DICT=" + JSON.stringify(dicts()) + ";\n" + fonts + OVERLAY_JS.map((f) => fs.readFileSync(path.join(SRC, "js", f), "utf8")).join("\n");
  const min = (await minify(js, { compress: { passes: 2 }, mangle: { toplevel: false }, format: { ascii_only: false } })).code;
  const styles = fs.readFileSync(path.join(SRC, "styles.css"), "utf8");
  const i = styles.indexOf(CSS_FROM);
  if (i < 0) throw new Error("CSS marker not found");
  const css = styles.slice(i).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "");
  const b64 = zlib
    .brotliCompressSync(Buffer.from(JSON.stringify({ js: min, css })), {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 24 },
    })
    .toString("base64");
  const sha = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);
  const n = Math.ceil(b64.length / PIECE);
  fs.mkdirSync(path.join(__dirname, "out"), { recursive: true });
  for (let k = 0; k < n; k++) {
    const part = b64.slice(k * PIECE, (k + 1) * PIECE);
    const code = `// Mindoza Games overlay piece ${k + 1} of ${n} (languages + side navigation): brotli+base64 in "//#" lines, served as text.
// The main page joins all pieces in order, checks the full SHA-256 prefix and decodes JSON {js, css}.
const EXPECT = "${sha(part)}";
const src = await Bun.file(import.meta.path).text();
const b64 = src.split("\\n").filter((l) => l.startsWith("//#")).map((l) => l.slice(3).trim()).join("");
const got = new Bun.CryptoHasher("sha256").update(b64).digest("hex").slice(0, 16);
console.log("overlay piece ${k + 1} chars", b64.length, "sha", got, got === EXPECT ? "MATCH" : "MISMATCH");
Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  fetch() {
    return new Response(got === EXPECT ? b64 : "", { headers: { "content-type": "text/plain", "access-control-allow-origin": "*", "cache-control": "no-cache" } });
  },
});
${part.match(/.{1,110}/g).map((x) => "//#" + x).join("\n")}
`;
    fs.writeFileSync(path.join(__dirname, "out", `aq-ovl${k + 1}.tsx`), code);
  }
  fs.writeFileSync(path.join(__dirname, "out", "overlay.json"), JSON.stringify({ js: min, css }));
  console.log("overlay js", min.length, "css", css.length, "base64", b64.length, "pieces", n, "full sha", sha(b64));
})();
