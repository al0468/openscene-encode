// Trang phát nằm trong iframe. Nhúng thẳng bằng srcDoc vì máy chủ trả 404 cho file .html để trong public/.
export default String.raw`<!doctype html>
<meta charset="utf-8">
<link rel="stylesheet" href="/play/fonts.css">
<body style="margin:0;background:#000">
<script src="/play/openscene.js"></script>
<script>
// Chạy code người dùng trong iframe bị cô lập (sandbox), rồi vẽ khung hình theo yêu cầu của trang cha.
const os = window.openscene;
if (!os) parent.postMessage({ type: "error", message: "Không tải được thư viện openscene. Hãy tải lại trang." }, "*");
let scene, busy = false, next = null;
const send = (m) => parent.postMessage(m, "*");
const fail = (e) => send({ type: "error", message: String((e && e.message) || e) });

async function draw(time) {
  next = time;
  if (busy || !scene) return;
  busy = true;
  try {
    while (next !== null) {
      const t = next;
      next = null;
      const { images, ...frame } = scene.frameAt(t);
      if (images) {
        const missing = os.missing(Object.keys(images));
        if (missing.length) await os.load(Object.fromEntries(missing.map((k) => [k, images[k]])));
      }
      os.render(frame);
    }
  } catch (e) { fail(e); }
  busy = false;
}

async function run(code) {
  try {
    if (/\blatex\s*\(/.test(code)) {
      await new Promise((done, error) => {
        const tag = Object.assign(document.createElement("script"), { src: "/play/mathjax.js", onload: done });
        tag.onerror = () => error(new Error("Không tải được bộ gõ công thức."));
        document.head.appendChild(tag);
      });
    }
    let captured;
    const noop = async () => {};
    const capture = async function () { captured ??= this; };
    const proto = os.api.Scene.prototype;
    proto.render = capture;
    proto.exportPreview = capture;
    proto.snapshot = noop;
    proto.soundtrack = noop;
    const scope = { ...os.api, concatVideos: noop, addAudio: noop, renderChapters: noop, pixelRatio: 1, output: (name) => name, process: { env: {}, argv: [] } };
    delete scope.default;
    const AsyncFunction = (async () => {}).constructor;
    const result = await new AsyncFunction(...Object.keys(scope), "{\n" + code + "\n}")(...Object.values(scope));
    scene = captured || (result instanceof os.api.Scene ? result : null);
    if (!scene) throw new Error('Chưa có cảnh để xem. Thêm dòng  await scene.render("video.mp4");  vào cuối.');
    const options = { ...scene.stage(), pixelRatio: 1, samples: 2 };
    os.init(options);
    await Promise.all([400, 700].map((w) => document.fonts.load(w + ' 16px "OpenScene Mono"', "aăâđêôơư ắầ")));
    send({ type: "ready", duration: scene.duration, width: options.width, height: options.height });
    draw(0);
  } catch (e) { fail(e); }
}

addEventListener("message", ({ data, source }) => {
  if (source !== parent) return;
  if (data.type === "run") run(data.code);
  if (data.type === "seek") draw(data.time);
});
if (os) send({ type: "boot" });
</script>
`;
