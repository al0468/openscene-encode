import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { Marked, type Tokens } from "marked";
import { T } from "../../components/i18n";

export const metadata: Metadata = { title: "Tài liệu" };

const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");

export default function Docs() {
  const seen = new Map<string, number>();
  const marked = new Marked({
    renderer: {
      heading(this: { parser: { parseInline(t: Tokens.Generic[]): string } }, { tokens, depth, text }: Tokens.Heading) {
        const base = slug(text);
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        return `<h${depth} id="${n ? `${base}-${n}` : base}">${this.parser.parseInline(tokens)}</h${depth}>`;
      },
      table(token: Tokens.Table) {
        // Bảng rộng được cuộn ngang trên điện thoại.
        const cell = (tag: string, c: Tokens.TableCell) => `<${tag}>${(this as any).parser.parseInline(c.tokens)}</${tag}>`;
        const row = (tag: string, cells: Tokens.TableCell[]) => `<tr>${cells.map((c) => cell(tag, c)).join("")}</tr>`;
        return `<div class="scroll"><table>${row("th", token.header)}${token.rows.map((r) => row("td", r)).join("")}</table></div>`;
      },
    },
  });
  // README của chính thư viện (nguồn tin cậy), bỏ khối logo HTML ở đầu.
  const markdown = readFileSync("content/README.md", "utf8").replace(/^<p align="center">[\s\S]*?<\/p>\s*/, "");
  const html = (marked.parse(markdown) as string).replace(
    /href="(?!https?:|#)([^"]+)"/g,
    'href="https://github.com/al0468/openscene/blob/main/$1"',
  );
  return (
    <main className="docs">
      <p className="muted"><T k="docsNote" /></p>
      <article lang="en" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
