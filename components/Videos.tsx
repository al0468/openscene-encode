"use client";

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

export default function Videos() {
  const { t } = useLang();
  const [latest, ...rest] = videos;
  return (
    <main>
      <section className="hero">
        <div>
          <h1><Typewriter text={t.allVideos} /></h1>
          <p className="lead">{t.channel}</p>
          <p className="muted">{t.videoNote}</p>
          <div className="buttons">
            <a className="button primary" href={YOUTUBE} target="_blank" rel="noreferrer"><Icon icon={siYoutube} />{t.watch}</a>
          </div>
        </div>
        <Video video={latest} badge={t.latest} />
      </section>
      <section>
        <div className="grid">
          {rest.map((v) => <Video key={v.id} video={v} />)}
        </div>
        <p className="center"><a className="button" href={YOUTUBE} target="_blank" rel="noreferrer">{t.more}</a></p>
      </section>
    </main>
  );
}
