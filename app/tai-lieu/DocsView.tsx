"use client";

import { useLang } from "../../components/i18n";

export default function DocsView({ vi, en, reference }: { vi: string; en: string; reference: string }) {
  const { lang, t } = useLang();
  return (
    <main className="docs">
      <p className="muted">{t.docsNote}</p>
      <article lang={lang} dangerouslySetInnerHTML={{ __html: lang === "vi" ? vi : en }} />
      <article lang="en" id="reference" dangerouslySetInnerHTML={{ __html: reference }} />
    </main>
  );
}
