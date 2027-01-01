import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "openscene", template: "%s · openscene" },
  description: "Làm video giải thích bằng code: toán, vật lý, vũ trụ, lịch sử.",
  icons: { icon: "/brand/icon-dark.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <nav>
          <Link href="/" className="home">openscene</Link>
          <Link href="/tai-lieu/">Tài liệu</Link>
          <Link href="/thu/">Chạy thử</Link>
          <Link href="/cong-cu/">Công cụ</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
