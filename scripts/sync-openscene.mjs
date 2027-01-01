// Chép tài liệu, logo và số phiên bản từ thư viện openscene vào web.
// Dùng:  npm run sync -- ../openscene
import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const lib = resolve(process.argv[2] ?? "../openscene");
if (!existsSync(join(lib, "README.md"))) throw new Error(`Không thấy openscene ở ${lib}`);
const { version } = JSON.parse(readFileSync(join(lib, "package.json")));

cpSync(join(lib, "assets/logo"), "public/brand", { recursive: true, filter: (f) => !f.endsWith(".md") });
// Logo trên thanh đầu trang: giữ nguyên nét vẽ gốc, chỉ bỏ hình chữ nhật nền đen.
const logo = readFileSync("public/brand/logo-dark.svg", "utf8");
const clear = logo.replace(/<rect x="-5000"[^>]*\/>/, "");
if (clear === logo) throw new Error("Không tìm thấy nền của logo, hãy kiểm tra lại file gốc.");
writeFileSync("public/brand/logo-clear.svg", clear);

cpSync(join(lib, "README.md"), "content/README.md");
writeFileSync("data/openscene.json", JSON.stringify({ version }) + "\n");
console.log(`Đã đồng bộ openscene v${version}`);
