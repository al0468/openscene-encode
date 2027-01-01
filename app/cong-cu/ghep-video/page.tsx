"use client";

import { useEffect, useRef, useState } from "react";
import { cancel, concatVideos, type Status } from "../../../lib/concat";
import pkg from "../../../package.json";

type Clip = { id: number; file: File };
type Output = { url: string; file: File; size: number; reencoded: boolean };

const SIZES = {
  "Ngang 1920×1080": [1920, 1080],
  "Dọc 1080×1920": [1080, 1920],
  "Ngang 1280×720 (nhanh hơn)": [1280, 720],
  "Dọc 720×1280 (nhanh hơn)": [720, 1280],
} as const;

const mb = (bytes: number) => `${(bytes / 1048576).toFixed(1)} MB`;

export default function Home() {
  const [clips, setClips] = useState<Clip[]>([]);
  const [size, setSize] = useState<keyof typeof SIZES>("Ngang 1920×1080");
  const [fps, setFps] = useState(30);
  const [forceEncode, setForceEncode] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [output, setOutput] = useState<Output | null>(null);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [preview, setPreview] = useState(false);
  const nextId = useRef(0);
  const cancelled = useRef(false);
  const busy = status !== null;

  useEffect(() => () => { if (output) URL.revokeObjectURL(output.url); }, [output]);

  // Hỏi lại trước khi rời trang nếu đang ghép hoặc chưa tải file về (Safari iOS bỏ qua).
  useEffect(() => {
    if (!busy && !output) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy, output]);

  function add(list: FileList | null) {
    if (!list || busy) return;
    const added = Array.from(list)
      .filter((f) => f.type.startsWith("video/") || /\.(mp4|mov|mkv|webm|avi|m4v)$/i.test(f.name))
      .map((file) => ({ id: nextId.current++, file }));
    setClips((c) => [...c, ...added]);
    setOutput(null);
    setError("");
  }

  function move(i: number, step: number) {
    setClips((c) => {
      const next = [...c];
      [next[i], next[i + step]] = [next[i + step], next[i]];
      return next;
    });
    setOutput(null);
  }

  function remove(clip: Clip) {
    setClips((c) => c.filter((x) => x.id !== clip.id));
    setOutput(null);
  }

  async function start() {
    cancelled.current = false;
    setError("");
    setOutput(null);
    setStatus({ label: "Đang bắt đầu…", ratio: 0 });
    setPreview(false);
    const [width, height] = SIZES[size];
    try {
      const { blob, reencoded } = await concatVideos(
        clips.map((c) => c.file),
        { width, height, fps, forceEncode },
        setStatus,
      );
      cancel(); // trả lại bộ nhớ của FFmpeg, điện thoại dễ tải lại trang khi thiếu bộ nhớ
      const file = new File([blob], "video-ghep.mp4", { type: "video/mp4" });
      setOutput({ url: URL.createObjectURL(file), file, size: blob.size, reencoded });
    } catch (e) {
      if (!cancelled.current) {
        cancel(); // bộ nhớ wasm có thể đã hỏng, lần sau khởi động lại
        setError(e instanceof Error ? e.message : String(e));
      }
    } finally {
      setStatus(null);
    }
  }

  return (
    <main>
      <h1>Ghép video</h1>
      <p className="muted">Xử lý ngay trên máy bạn, video không được tải lên đâu cả.</p>

      <label
        className={over ? "drop over" : "drop"}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
      >
        Kéo video vào đây hoặc bấm để chọn
        <input
          type="file"
          accept="video/*,.mkv"
          multiple
          disabled={busy}
          onChange={(e) => { add(e.target.files); e.target.value = ""; }}
        />
      </label>

      <ol className="clips">
        {clips.map((clip, i) => (
          <li key={clip.id}>
            <span>{i + 1}</span>
            <span className="name">
              {clip.file.name}
              <br />
              <span className="muted">{mb(clip.file.size)}</span>
            </span>
            <button aria-label="Đưa lên" disabled={busy || i === 0} onClick={() => move(i, -1)}>↑</button>
            <button aria-label="Đưa xuống" disabled={busy || i === clips.length - 1} onClick={() => move(i, 1)}>↓</button>
            <button aria-label="Xoá" disabled={busy} onClick={() => remove(clip)}>✕</button>
          </li>
        ))}
      </ol>

      <div className="row">
        <select aria-label="Khung hình" value={size} disabled={busy} onChange={(e) => setSize(e.target.value as keyof typeof SIZES)}>
          {Object.keys(SIZES).map((s) => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="FPS" value={fps} disabled={busy} onChange={(e) => setFps(Number(e.target.value))}>
          {[24, 30, 60].map((f) => <option key={f} value={f}>{f} FPS</option>)}
        </select>
        <label>
          <input type="checkbox" checked={forceEncode} disabled={busy} onChange={(e) => setForceEncode(e.target.checked)} />{" "}
          Luôn encode lại
        </label>
      </div>
      <p className="muted">
        Nếu các clip cùng thông số, video được ghép thẳng và giữ nguyên khung hình, FPS gốc. Hãy bật “Luôn encode lại”
        nếu muốn ép theo lựa chọn trên, hoặc khi file ghép bị giật, mất tiếng.
      </p>

      <div className="row">
        <button className="primary" disabled={busy || clips.length < 2} onClick={start}>
          Ghép {clips.length >= 2 ? `${clips.length} video` : "video"}
        </button>
        {busy && <button onClick={() => { cancelled.current = true; cancel(); }}>Huỷ</button>}
      </div>

      {status && (
        <div role="status">
          <p>{status.label}</p>
          <progress value={status.ratio} max={1} />
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      {output && (
        <div className="result">
          <p>{output.reencoded ? "Đã encode lại và ghép xong" : "Đã ghép thẳng, giữ nguyên chất lượng"} · {mb(output.size)}</p>
          {/* Chỉ nạp video khi người dùng bấm, để điện thoại không bị sập vì thiếu bộ nhớ. */}
          {preview && <video src={output.url} controls playsInline />}
          <div className="row">
            <a className="button primary" href={output.url} download="video-ghep.mp4">Tải về MP4</a>
            {navigator.canShare?.({ files: [output.file] }) && (
              <button onClick={() => navigator.share({ files: [output.file] }).catch(() => {})}>Lưu / Chia sẻ</button>
            )}
            {!preview && <button onClick={() => setPreview(true)}>Xem thử</button>}
          </div>
        </div>
      )}
      <p className="muted">Phiên bản {pkg.version}</p>
    </main>
  );
}
