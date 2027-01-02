// Thay cho vài module Node mà textureImage() cần, để chạy được trong trình duyệt.
import { zlibSync } from "fflate";

export const readFileSync = (p) => {
  throw new Error("Trình duyệt không đọc được file trên máy: " + p);
};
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
