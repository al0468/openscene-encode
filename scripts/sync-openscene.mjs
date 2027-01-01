// Đóng gói thư viện openscene cho trình duyệt và chép tài liệu, ví dụ, logo vào web.
// Dùng:  node scripts/sync-openscene.mjs ../openscene   (bản clone đã `npm install`)
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const lib = resolve(process.argv[2] ?? "../openscene");
if (!existsSync(join(lib, "src/index.ts"))) throw new Error(`Không thấy openscene ở ${lib}`);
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

const logo = readFileSync(join(lib, "assets/logo/logo-dark.svg"), "utf8");
const shim = readFileSync("scripts/openscene-shims/node.js", "utf8").replace("__LOGO_SVG__", () => JSON.stringify(logo))
  .replace("__VERSION__", () => JSON.stringify(version));

const entry = `
import * as api from ${JSON.stringify(join(lib, "src/index.ts"))};
import ${JSON.stringify(join(lib, "src/render/runtime/runtime.ts"))};
window.openscene.api = api;
window.openscene.version = ${JSON.stringify(version)};
`;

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
      b.onResolve({ filter: /^(puppeteer-core|esbuild)$/ }, (a) => ({ path: a.path, namespace: "empty" }));
      b.onLoad({ filter: /.*/, namespace: "shim" }, (a) =>
        a.path === "node:module"
          ? { contents: "export const createRequire = () => globalThis.__require;", loader: "js" }
          : { contents: shim, loader: "js", resolveDir: resolve(".") });
      b.onLoad({ filter: /.*/, namespace: "empty" }, () => ({ contents: "export default {}; export const build = undefined;", loader: "js" }));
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

mkdirSync("public/brand", { recursive: true });
cpSync(join(lib, "assets/logo"), "public/brand", { recursive: true, filter: (f) => !f.endsWith(".md") });
cpSync(join(lib, "README.md"), "content/README.md");
const examples = {};
for (const f of readdirSync(join(lib, "examples")).filter((f) => f.endsWith(".ts") && f !== "settings.ts")) {
  examples[f.slice(0, -3)] = readFileSync(join(lib, "examples", f), "utf8");
}
writeFileSync("data/examples.json", JSON.stringify(examples, null, 2) + "\n");
writeFileSync("data/openscene.json", JSON.stringify({ version }) + "\n");
console.log(`Đã đồng bộ openscene v${version}`);
