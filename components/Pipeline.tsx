"use client";

import { useEffect, useRef, useState } from "react";
import { code, home } from "../data/home";
import { useLang } from "./i18n";

function Cube() {
  return (
    <svg viewBox="0 0 120 110" className="cube" aria-hidden>
      <path pathLength={1} d="M25 35H80V90H25Z M45 18H100V73 M25 35L45 18 M80 35L100 18 M80 90L100 73" />
      <path className="hidden-edge" d="M45 18V73H100 M45 73L25 90" />
    </svg>
  );
}

function Stage({ step }: { step: number }) {
  if (step === 0) return <pre>{code.script}</pre>;
  if (step === 1) return (
    <div className="tracks">
      {code.timeline.map((a) => (
        <div key={a.name} className="track">
          <i style={{ left: `${a.from}%`, width: `${a.to - a.from}%` }}>{a.name}</i>
        </div>
      ))}
      <b className="playhead" />
      <small>0 s</small><small>6 s</small>
    </div>
  );
  if (step === 2) return <pre>{code.frame}</pre>;
  if (step === 3) return <Cube />;
  return (
    <div className="output">
      <pre>{code.ffmpeg}</pre>
      <span className="file">▶ cube.mp4</span>
    </div>
  );
}

/** Khung minh hoạ đứng yên, đổi theo bước đang đọc. */
export default function Pipeline() {
  const { lang } = useLang();
  const t = home[lang];
  const [step, setStep] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // Bước đang đọc là bước cuối cùng đã vượt qua vạch ở 70% chiều cao màn hình.
    const update = () => {
      const passed = items.current.filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.7).length;
      setStep(Math.max(0, passed - 1));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  return (
    <section className="pipeline">
      <h2>{t.how}</h2>
      <div className="flow">
        <div className="stage">
          <div className="window">
            <span className="counter">{step + 1} / {t.steps.length}</span>
            <div className="scene" key={step}><Stage step={step} /></div>
            <span className="progress" style={{ width: `${((step + 1) / t.steps.length) * 100}%` }} />
          </div>
        </div>
        <ol>
          {t.steps.map(([title, body], i) => (
            <li key={i} ref={(el) => { items.current[i] = el; }} className={i === step ? "active" : ""}>
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
