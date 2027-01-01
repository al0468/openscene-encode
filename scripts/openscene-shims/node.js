// Thay cho các module Node mà openscene dùng, để thư viện chạy được trong trình duyệt.
import { zlibSync } from "fflate";

const LOGO = __LOGO_SVG__;
export const existsSync = (p) => String(p).endsWith("logo-dark.svg") || String(p).endsWith("logo");
export const readFileSync = (p) => {
  if (String(p).endsWith("package.json")) return JSON.stringify({ version: __VERSION__ });
  if (String(p).endsWith(".svg")) return LOGO;
  throw new Error("Trình duyệt không đọc được file trên máy: " + p);
};
export const fileURLToPath = () => "/openscene/dist/src/core/x.js";
export const dirname = (p) => String(p).replace(/\/[^/]*$/, "") || "/";
export const join = (...p) => p.join("/");
export const resolve = join;
export const extname = (p) => String(p).match(/\.\w+$/)?.[0] ?? "";
export const tmpdir = () => "/tmp";
export const deflateSync = (data) => Buffer.from(zlibSync(data, { level: 1 }));
export function createHash() {
  let a = 0x811c9dc5, b = 0x01000193, n = 0;
  const hash = {
    update(x) {
      for (let i = 0; i < x.length; i++, n++) {
        const c = typeof x === "string" ? x.charCodeAt(i) : x[i];
        a = Math.imul(a ^ c, 16777619) >>> 0;
        b = Math.imul(b ^ (c + i), 2246822519) >>> 0;
      }
      return hash;
    },
    digest: () => `${a.toString(16)}-${b.toString(16)}-${n}`,
  };
  return hash;
}
const no = () => { throw new Error("Chức năng này chỉ chạy trên máy tính bằng Node.js (xuất file, ghép âm thanh…)."); };
export const spawn = no, writeFile = no, mkdir = no, rm = no, rename = no, readFile = no, mkdtemp = no, access = no, once = no;
