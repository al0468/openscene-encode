"use client";

import Link from "next/link";
import { siGithub, siYoutube } from "simple-icons";
import { GITHUB, YOUTUBE } from "../data/links";
import Icon from "./Icon";
import { useLang } from "./i18n";

export default function Header() {
  const { t, lang, setLang } = useLang();
  return (
    <header className="top">
      <div className="bar">
        <Link href="/" className="logo"><img src="/brand/logo-clear.svg" alt="openscene" width={2400} height={641} /></Link>
        <nav>
          <Link href="/#videos">{t.videos}</Link>
          <Link href="/tai-lieu/">{t.docs}</Link>
          <Link href="/thu/">{t.try}</Link>
        </nav>
        <div className="actions">
          <div className="lang" role="group" aria-label={t.language}>
            {(["vi", "en"] as const).map((l) => (
              <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <a className="icon" href={GITHUB} target="_blank" rel="noreferrer" aria-label={t.github} title={t.github}><Icon icon={siGithub} /></a>
          <a className="icon yt" href={YOUTUBE} target="_blank" rel="noreferrer" aria-label={t.youtube} title={t.youtube}>
            <Icon icon={siYoutube} /><span>YouTube</span>
          </a>
        </div>
      </div>
    </header>
  );
}
