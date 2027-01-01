import type { Metadata, Viewport } from "next";
import { siGithub } from "simple-icons";
import Header from "../components/Header";
import Icon from "../components/Icon";
import { LangProvider, T } from "../components/i18n";
import { GITHUB } from "../data/links";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "openscene", template: "%s · openscene" },
  description: "Làm video giải thích bằng code. Make explainer videos with code.",
  icons: { icon: "/brand/icon-dark.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15161a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        <LangProvider>
          <Header />
          {children}
          <footer>
            <span><T k="license" /></span>
            <a className="icon" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon icon={siGithub} /></a>
          </footer>
        </LangProvider>
      </body>
    </html>
  );
}
