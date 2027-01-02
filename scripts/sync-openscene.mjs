// Đóng gói thư viện openscene cho trình duyệt và chép tài liệu, ví dụ, logo vào web.
// Dùng:  node scripts/sync-openscene.mjs ../openscene   (bản clone đã `npm install`)
import { build } from "esbuild";
import sharp from "sharp";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const lib = resolve(process.argv[2] ?? "../openscene");
if (!existsSync(join(lib, "src/core/index.ts"))) throw new Error(`Không thấy openscene ở ${lib}`);
const version = JSON.parse(readFileSync(join(lib, "package.json"))).version;

// MathJax được nạp bằng require() lúc chạy, nên phải liệt kê sẵn để gói vào.
const modules = ["mathjax", "input/tex", "output/svg", "adaptors/liteAdaptor", "handlers/html",
  ...["base/BaseConfiguration", "ams/AmsConfiguration", "newcommand/NewcommandConfiguration",
    "boldsymbol/BoldsymbolConfiguration", "mhchem/MhchemConfiguration", "cancel/CancelConfiguration",
    "color/ColorConfiguration"].map((n) => `input/tex/${n}`)].map((n) => `@mathjax/src/js/${n}.js`);
modules.push("@mathjax/mathjax-mhchem-font-extension/js/svg.js");
const table = modules.map((m) => `"${m}": () => require("${m}")`);
for (const font of ["@mathjax/mathjax-newcm-font", "@mathjax/mathjax-mhchem-font-extension"]) {
  const dir = join(lib, "node_modules", font, "cjs/svg/dynamic");
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    const load = `() => require("${join(dir, f)}")`;
    table.push(`"${font}/js/svg/dynamic/${f}": ${load}`, `"${font}/svg/dynamic/${f}": ${load}`);
  }
}

// Bộ trình duyệt = openscene/core + các mảng nội dung không cần Node (lấy danh sách từ src/index.ts).
const src = (p) => JSON.stringify(join(lib, "src", p));
const domains = readFileSync(join(lib, "src/index.ts"), "utf8").split(/;\r?\n/).map((s) => s.trim())
  .filter((s) => /^export[^"]*from "\.\/(math|physics|chemistry|biology|characters|history|astronomy|fx)\//.test(s) || s.endsWith('"./render/image.js"'))
  .map((s) => s.replace(/"\.\/([^"]+)"$/, (_, p) => src(p)) + ";");

const entry = `
import * as core from ${src("core/index.ts")};
import * as domains from "openscene:domains";
import ${src("render/runtime/runtime.ts")};
const flatScene = (options = {}) => new core.Scene({ ...options, camera: { azimuth: -90, elevation: 0, scale: 100, target: [0, 0, 0], ...options.camera } });
window.openscene.api = { ...core, ...domains, flatScene };
window.openscene.version = ${JSON.stringify(version)};
`;

const shim = readFileSync("scripts/openscene-shims/node.js", "utf8");

// MathJax rất nặng nên để file riêng, chỉ nạp khi cảnh có dùng latex().
const math = `
const table = {${table.join(",\n")}};
globalThis.__require = (id) => {
  const load = table[id] || table[id.replace(/\\.js$/, "") + ".js"];
  if (!load) throw new Error("Thiếu module: " + id);
  return load();
};
`;

mkdirSync("public/play", { recursive: true });
for (const [contents, outfile] of [[entry, "public/play/openscene.js"], [math, "public/play/mathjax.js"]]) await build({
  stdin: { contents, resolveDir: lib, loader: "js" },
  bundle: true, minify: true, format: "iife", platform: "browser", target: "es2022",
  outfile,
  nodePaths: [join(lib, "node_modules"), resolve("node_modules")],
  inject: [resolve("scripts/openscene-shims/process.js")],
  define: { "import.meta.url": '"file:///openscene/x.js"' },
  plugins: [{
    name: "node-shims",
    setup(b) {
      b.onResolve({ filter: /^node:/ }, (a) => ({ path: a.path, namespace: "shim" }));
      b.onResolve({ filter: /^openscene:domains$/ }, (a) => ({ path: a.path, namespace: "domains" }));
      b.onLoad({ filter: /.*/, namespace: "domains" }, () => ({ contents: domains.join("\n"), loader: "ts", resolveDir: lib }));
      b.onLoad({ filter: /.*/, namespace: "shim" }, (a) =>
        a.path === "node:module"
          ? { contents: "export const createRequire = () => globalThis.__require;", loader: "js" }
          : { contents: shim, loader: "js", resolveDir: resolve(".") });
    },
  }],
});

// Phông chữ của thư viện, nhúng thẳng vào trang phát (iframe bị cô lập không tải phông rời được).
const css = [];
for (const subset of ["latin", "latin-ext", "greek", "vietnamese"]) {
  const range = readFileSync(join(lib, "src/render/fonts.ts"), "utf8").match(new RegExp(`name: "${subset}", range: "([^"]+)"`))[1];
  for (const weight of [400, 700]) {
    const data = readFileSync(join(lib, `fonts/jetbrains-mono-${subset}-${weight}-normal.woff2`)).toString("base64");
    css.push(`@font-face{font-family:"OpenScene Mono";font-weight:${weight};src:url(data:font/woff2;base64,${data}) format("woff2");unicode-range:${range}}`);
  }
}
writeFileSync("public/play/fonts.css", css.join("\n"));

cpSync(join(lib, "assets/logo"), "public/brand", { recursive: true });
// Logo trên thanh đầu trang: giữ nguyên nét vẽ gốc, chỉ bỏ hình chữ nhật nền đen.
const logo = readFileSync("public/brand/logo.svg", "utf8");
const clear = logo.replace(/<rect x="-5000"[^>]*\/>/, "");
if (clear === logo) throw new Error("Không tìm thấy nền của logo, hãy kiểm tra lại file gốc.");
// Xuất sẵn PNG: iPhone vẽ bộ lọc phát sáng của SVG ở độ phân giải thấp nên logo bị nhoè.
await sharp(Buffer.from(clear)).resize(900).png().toFile("public/brand/logo-clear.png");

for (const [from, to] of [["README.md", "README.md"], ["README.vi.md", "README.vi.md"], ["docs/REFERENCE.md", "REFERENCE.md"]]) {
  cpSync(join(lib, from), join("content", to));
}
const examples = {};
for (const f of readdirSync(join(lib, "examples")).filter((f) => f.endsWith(".ts") && f !== "settings.ts")) {
  examples[f.slice(0, -3)] = readFileSync(join(lib, "examples", f), "utf8");
}
writeFileSync("data/examples.json", JSON.stringify(examples, null, 2) + "\n");
writeFileSync("data/openscene.json", JSON.stringify({ version }) + "\n");
console.log(`Đã đồng bộ openscene v${version}`);
