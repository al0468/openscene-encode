"use client";

import { useState } from "react";
import examples from "../../data/examples.json";
import openscene from "../../data/openscene.json";
import Player from "../../components/Player";
import { useLang } from "../../components/i18n";

const STARTER = `const scene = new Scene({ camera: { scale: 140 } });
const solid = cube(2);

scene.title("Hình lập phương");
scene.play(create(solid, 2));
scene.play(orbit(120, 4));
scene.caption(\`V = a³ = \${solid.volume}\`);
scene.wait(2);

await scene.render("cube.mp4");
`;

const SAMPLES: Record<string, string> = { starter: STARTER, ...examples };

export default function Playground() {
  const { t } = useLang();
  const [sample, setSample] = useState("starter");
  const [code, setCode] = useState(STARTER);
  const [running, setRunning] = useState("");
  const [run, setRun] = useState(0); // 0 = chưa bấm Chạy, nên chưa tải thư viện

  return (
    <main className="try">
      <h1>{t.try}</h1>
      <p className="muted">{t.tryNote} openscene v{openscene.version}</p>
      <div className="row">
        <select aria-label={t.sample} value={sample} onChange={(e) => { setSample(e.target.value); setCode(SAMPLES[e.target.value]); }}>
          {Object.keys(SAMPLES).map((name) => <option key={name} value={name}>{name === "starter" ? t.starter : name}</option>)}
        </select>
        <button className="button primary" onClick={() => { setRunning(code); setRun(run + 1); }}>▶ {t.run}</button>
      </div>
      {run > 0 && <Player code={running} run={run} />}
      <textarea aria-label="Code" value={code} onChange={(e) => setCode(e.target.value)}
        spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={18} />
    </main>
  );
}
