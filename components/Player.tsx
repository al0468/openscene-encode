"use client";

import { useEffect, useRef, useState } from "react";
import { transform } from "sucrase";
import { useLang } from "./i18n";
import playerDoc from "./playerDoc";

/** Bỏ TypeScript và các dòng import: mọi hàm của orus-engine đã có sẵn trong trang phát. */
function prepare(source: string) {
  const js = transform(source, { transforms: ["typescript"] }).code;
  const aliases: string[] = [];
  const body = js.replace(/^\s*import\b(?:[^;'"]*?\bfrom\b)?\s*["'][^"']+["'];?/gm, (line) => {
    for (const [, from, to] of line.matchAll(/(\w+)\s+as\s+(\w+)/g)) aliases.push(`const ${to} = ${from};`);
    return "";
  });
  return aliases.join("\n") + body;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Player({ code, run }: { code: string; run: number }) {
  const { t } = useLang();
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const source = useRef(code);
  source.current = code;
  const [info, setInfo] = useState<{ duration: number; width: number; height: number } | null>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [boxWidth, setBoxWidth] = useState(0);

  useEffect(() => {
    setInfo(null);
    setTime(0);
    setPlaying(false);
    setError("");
  }, [run]);

  useEffect(() => {
    function onMessage({ data, source: from }: MessageEvent) {
      if (!frame.current || from !== frame.current.contentWindow) return;
      if (data.type === "boot") {
        try {
          frame.current.contentWindow!.postMessage({ type: "run", code: prepare(source.current) }, "*");
        } catch (e) {
          setError(e instanceof Error ? e.message : String(e));
        }
      }
      if (data.type === "ready") {
        setInfo(data);
        setPlaying(true);
      }
      if (data.type === "error") {
        setError(data.message);
        setPlaying(false);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setBoxWidth(entry.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !info) return;
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      const step = Math.min(0.1, (now - last) / 1000);
      last = now;
      setTime((s) => Math.min(info.duration, s + step));
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [playing, info]);

  useEffect(() => {
    if (!info) return;
    frame.current?.contentWindow?.postMessage({ type: "seek", time }, "*");
    if (time >= info.duration) setPlaying(false);
  }, [time, info]);

  const width = info?.width ?? 1280;
  const height = info?.height ?? 720;
  const scale = boxWidth / width;

  return (
    <div className="player">
      <div ref={box} className="screen" style={{ aspectRatio: `${width} / ${height}`, maxWidth: height > width ? 360 : undefined }}>
        <iframe
          key={run}
          ref={frame}
          srcDoc={playerDoc}
          sandbox="allow-scripts"
          title={t.preview}
          style={{ width, height, transform: `scale(${scale})` }}
        />
        {!info && !error && <span className="loading">{t.building}</span>}
      </div>
      {info && (
        <div className="controls">
          <button
            onClick={() => {
              if (!playing && time >= info.duration) setTime(0);
              setPlaying(!playing);
            }}
          >
            {playing ? t.pause : t.play}
          </button>
          <input type="range" aria-label={t.time} min={0} max={info.duration} step={0.05} value={time}
            onChange={(e) => { setPlaying(false); setTime(Number(e.target.value)); }} />
          <span className="muted">{clock(time)} / {clock(info.duration)}</span>
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
