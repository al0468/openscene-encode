import Link from "next/link";
import Demo from "../components/Demo";
import Typewriter from "../components/Typewriter";
import { videos } from "../data/videos";
import lib from "../data/openscene.json";

export default function Home() {
  return (
    <main className="wide">
      <header className="hero">
        <img src="/brand/logo-dark.svg" alt="openscene: everything in line art" />
        <Typewriter text="Viết code. Dựng cảnh. Kể chuyện bằng hình ảnh." />
      </header>

      <Demo />

      <section className="cards">
        <Link href="/thu/"><h2>Chạy thử</h2><p>Sửa code openscene và xem cảnh ngay trên trình duyệt.</p></Link>
        <Link href="/tai-lieu/"><h2>Tài liệu</h2><p>Cài đặt, khái niệm và toàn bộ API của thư viện v{lib.version}.</p></Link>
        <Link href="/cong-cu/"><h2>Công cụ</h2><p>Tiện ích làm video, xử lý ngay trên máy bạn.</p></Link>
      </section>

      <section>
        <h2>Video</h2>
        {videos.length === 0 ? (
          <p className="muted">Video của openscene sẽ sớm có mặt ở đây.</p>
        ) : (
          <div className="videos">
            {videos.map((v) => (
              <figure key={v.youtube}>
                <iframe src={`https://www.youtube-nocookie.com/embed/${v.youtube}`} title={v.title} loading="lazy" allowFullScreen />
                <figcaption>{v.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <footer className="muted">
        Thư viện mã nguồn mở (MIT): <a href="https://github.com/al0468/openscene">github.com/al0468/openscene</a>
      </footer>
    </main>
  );
}
