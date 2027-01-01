"use client";

import Link from "next/link";
import { siYoutube } from "simple-icons";
import { YOUTUBE } from "../data/links";
import { videos } from "../data/videos";
import Icon from "./Icon";
import Typewriter from "./Typewriter";
import { useLang } from "./i18n";

function Video({ video, badge }: { video: (typeof videos)[number]; badge?: string }) {
  return (
    <a className="video" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">
      <span className="thumb">
        <img src={`https://i.ytimg.com/vi/${video.id}/${badge ? "maxresdefault" : "mqdefault"}.jpg`} alt="" loading={badge ? "eager" : "lazy"} />
        <span className="length">{video.length}</span>
        {badge && <span className="badge">{badge}</span>}
      </span>
      <span className="title" lang="vi">{video.title}</span>
    </a>
  );
}

export default function Home() {
  const { t } = useLang();
  const [latest, ...rest] = videos;
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1><Typewriter text={t.headline} /></h1>
          <p className="lead">{t.intro}</p>
          <div className="buttons">
            <a className="button primary" href={YOUTUBE} target="_blank" rel="noreferrer"><Icon icon={siYoutube} />{t.watch}</a>
            <Link className="button" href="/tai-lieu/">{t.read}</Link>
          </div>
        </div>
        <Video video={latest} badge={t.latest} />
      </section>

      <section id="videos">
        <h2>{t.allVideos}</h2>
        <p className="muted">{t.videoNote}</p>
        <div className="grid">
          {rest.map((v) => <Video key={v.id} video={v} />)}
        </div>
        <p className="center"><a className="button" href={YOUTUBE} target="_blank" rel="noreferrer">{t.more}</a></p>
      </section>

      <section>
        <h2>{t.why}</h2>
        <div className="features">
          {([[t.f1t, t.f1], [t.f2t, t.f2], [t.f3t, t.f3]]).map(([title, body]) => (
            <div key={title}><h3>{title}</h3><p>{body}</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}
