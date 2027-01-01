"use client";

import { useState } from "react";
import examples from "../../data/examples.json";
import Player from "../../components/Player";

const STARTER = `const scene = new Scene({ camera: { scale: 140 } });
const solid = cube(2);

scene.title("Hình lập phương");
scene.play(create(solid, 2));
scene.play(orbit(120, 4));
scene.caption(\`V = a³ = \${solid.volume}\`);
scene.wait(2);

await scene.render("cube.mp4");
`;

const SAMPLES: Record<string, string> = { "Bắt đầu: hình lập phương": STARTER, ...examples };

export default function Playground() {
  const [code, setCode] = useState(STARTER);
  const [run, setRun] = useState(0);
  const [running, setRunning] = useState("");

  function start(source: string) {
    setRunning(source);
    setRun((r) => r + 1);
  }

  return (
    <main className="wide">
      <h1>Chạy thử cảnh</h1>
      <p className="muted">
        Code chạy ngay trên máy bạn. Bản xem trước không có âm thanh, không có motion blur và không xuất MP4; muốn xuất
        video, chạy cùng đoạn code bằng Node.js.
      </p>
      <div className="row">
        <select aria-label="Cảnh mẫu" defaultValue="" onChange={(e) => { setCode(SAMPLES[e.target.value]); }}>
          <option value="" disabled>Chọn cảnh mẫu…</option>
          {Object.keys(SAMPLES).map((name) => <option key={name}>{name}</option>)}
        </select>
        <button className="primary" onClick={() => start(code)}>Chạy</button>
      </div>
      {run > 0 && <Player code={running} run={run} />}
      <textarea aria-label="Code" value={code} onChange={(e) => setCode(e.target.value)}
        spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={18} />
    </main>
  );
}
