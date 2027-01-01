// Đưa ffmpeg.wasm vào public/ để trang tự phục vụ, không phụ thuộc CDN.
import { cpSync, mkdirSync } from "node:fs";

mkdirSync("public/ffmpeg/core", { recursive: true });
cpSync("node_modules/@ffmpeg/ffmpeg/dist/esm", "public/ffmpeg/lib", { recursive: true });
for (const f of ["ffmpeg-core.js", "ffmpeg-core.wasm"]) {
  cpSync(`node_modules/@ffmpeg/core/dist/esm/${f}`, `public/ffmpeg/core/${f}`);
}
