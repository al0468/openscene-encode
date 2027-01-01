import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Công cụ" };

export default function Tools() {
  return (
    <main className="wide">
      <h1>Công cụ</h1>
      <section className="cards">
        <Link href="/cong-cu/ghep-video/"><h2>Ghép video</h2><p>Nối nhiều clip thành một file MP4, không tải lên máy chủ.</p></Link>
      </section>
    </main>
  );
}
