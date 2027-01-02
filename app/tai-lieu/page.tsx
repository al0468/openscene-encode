import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { Marked, type Tokens } from "marked";
import DocsView from "./DocsView";

export const metadata: Metadata = { title: "Tài liệu" };

const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");

function render(file: string, dir = "") {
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
  // Tài liệu của chính thư viện (nguồn tin cậy), bỏ khối logo và nút chọn ngôn ngữ ở đầu.
  const markdown = readFileSync(`content/${file}`, "utf8").replace(/^(\s*<p align="center">[\s\S]*?<\/p>)+\s*/, "");
  return (marked.parse(markdown) as string).replace(/href="(?!https?:|#)([^"]+)"/g, (_, link: string) =>
    link === "docs/REFERENCE.md" ? 'href="#reference"' : `href="${new URL(link, `https://github.com/al0468/orus-engine/blob/main/${dir}`)}"`,
  );
}

export default function Docs() {
  return <DocsView vi={render("README.vi.md")} en={render("README.md")} reference={render("REFERENCE.md", "docs/")} />;
}
