"use client";

import Link from "next/link";
import { useState } from "react";
import { siYoutube } from "simple-icons";
import examples from "../data/examples.json";
import { home, modules, renderCalls } from "../data/home";
import { YOUTUBE } from "../data/links";
import Icon from "./Icon";
import Pipeline from "./Pipeline";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import { useLang } from "./i18n";

const SAMPLES = ["pyramid", "projectile", "molecule", "dna"] as const;

export default function Home() {
  const { lang, t: ui } = useLang();
  const t = home[lang];
  const [sample, setSample] = useState<(typeof SAMPLES)[number]>("pyramid");
  return (
    <main>
      <section className="intro">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1><Typewriter text={t.headline} /></h1>
        <p className="lead">{t.intro}</p>
        <p className="scroll-hint" aria-hidden>{t.scroll} ↓</p>
      </section>

      <Pipeline />

      <section>
        <Reveal>
          <h2>{t.examples}</h2>
          <p className="muted">{t.examplesNote}</p>
          <div className="tabs" role="group" aria-label={t.examples}>
            {SAMPLES.map((name) => (
              <button key={name} aria-pressed={name === sample} onClick={() => setSample(name)}>{name}</button>
            ))}
          </div>
          <pre className="code" key={sample}>{examples[sample]}</pre>
          <p><Link className="button" href="/thu/">{t.tryIt} →</Link></p>
        </Reveal>
      </section>

      <section>
        <Reveal><h2>{t.modules}</h2><p className="muted">{t.modulesNote}</p></Reveal>
        <div className="features">
          {modules.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 80} className="card">
              <h3>{m.name}</h3>
              <p>{m[lang]}</p>
              <code>{m.api}</code>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><h2>{t.render}</h2><p className="muted">{t.renderNote}</p></Reveal>
        <div className="renders">
          {t.renders.map(([title, body], i) => (
            <Reveal key={i} className="render">
              <h3>{title}</h3>
              <p>{body}</p>
              <code>{renderCalls[i]}</code>
            </Reveal>
          ))}
        </div>
        <Reveal><ul className="facts">{t.facts.map((f, i) => <li key={i}>{f}</li>)}</ul></Reveal>
      </section>

      <section className="center">
        <Reveal>
          <p className="lead">{t.end}</p>
          <div className="buttons">
            <a className="button primary" href={YOUTUBE} target="_blank" rel="noreferrer"><Icon icon={siYoutube} />{ui.watch}</a>
            <Link className="button" href="/tai-lieu/">{ui.read}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
