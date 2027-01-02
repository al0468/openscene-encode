"use client";

import { createContext, useContext, useEffect, useState } from "react";

const vi = {
  videos: "Video",
  docs: "Tài liệu",
  youtube: "Kênh YouTube",
  github: "Mã nguồn trên GitHub",
  language: "Ngôn ngữ",
  eyebrow: "Thư viện làm video bằng code",
  headline: "Biến ý tưởng thành hình ảnh.",
  intro: "openscene dựng video giải thích toán, vật lý, vũ trụ và lịch sử từ những dòng code: nền tối, nét trắng, chữ gõ và âm thanh được tạo tự động.",
  watch: "Xem trên YouTube",
  read: "Đọc tài liệu",
  latest: "Mới nhất",
  allVideos: "Video từ openscene",
  videoNote: "Các video hiện có lời và chữ bằng tiếng Việt.",
  more: "Xem tất cả trên kênh",
  why: "Vì sao dùng openscene",
  f1t: "Viết bằng code", f1: "Đổi một con số, mọi thứ liên quan tự cập nhật.",
  f2t: "Sinh ra để giải thích", f2: "Đồ thị, khối 3D, phân tử, ADN, mô hình vật lý và công thức có sẵn.",
  f3t: "Âm thanh tự tạo", f3: "Tiếng gõ phím, bút chì, nước, trống được tổng hợp bằng code.",
  license: "Mã nguồn mở, giấy phép MIT",
  docsNote: "Nội dung lấy từ tài liệu của thư viện. Phần tham chiếu hiện chỉ có tiếng Anh.",
  try: "Chạy thử",
  tryNote: "Code chạy ngay trên máy bạn bằng openscene core. Bản xem trước không có âm thanh, motion blur và không xuất MP4.",
  sample: "Cảnh mẫu",
  starter: "Bắt đầu: hình lập phương",
  run: "Chạy",
  play: "Phát",
  pause: "Dừng",
  time: "Thời điểm",
  preview: "Xem trước cảnh",
  building: "Đang dựng cảnh…",
};

const en: typeof vi = {
  videos: "Videos",
  docs: "Docs",
  youtube: "YouTube channel",
  github: "Source on GitHub",
  language: "Language",
  eyebrow: "A library for making videos with code",
  headline: "Turn ideas into pictures.",
  intro: "openscene renders explainer videos on math, physics, space and history from code: dark background, white line art, typed text and generated sound.",
  watch: "Watch on YouTube",
  read: "Read the docs",
  latest: "Latest",
  allVideos: "Videos by openscene",
  videoNote: "The current videos are narrated and captioned in Vietnamese.",
  more: "See everything on the channel",
  why: "Why openscene",
  f1t: "Written in code", f1: "Change one number and everything that depends on it updates.",
  f2t: "Made to explain", f2: "Graphs, 3D solids, molecules, DNA, physics models and equations are built in.",
  f3t: "Generated sound", f3: "Typing, pencil, water and drum sounds are synthesized in code.",
  license: "Open source, MIT license",
  docsNote: "This content comes from the library's documentation.",
  try: "Try it",
  tryNote: "The code runs on your device with openscene core. The preview has no sound, no motion blur and no MP4 export.",
  sample: "Example",
  starter: "Start: a cube",
  run: "Run",
  play: "Play",
  pause: "Pause",
  time: "Time",
  preview: "Scene preview",
  building: "Building the scene…",
};

const dictionary = { vi, en };
export type Lang = keyof typeof dictionary;

const Context = createContext<{ lang: Lang; t: typeof vi; setLang: (l: Lang) => void }>({ lang: "vi", t: vi, setLang: () => {} });
export const useLang = () => useContext(Context);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setState] = useState<Lang>("vi");

  // Lựa chọn đã lưu được ưu tiên, sau đó đến ngôn ngữ của trình duyệt.
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("lang"); } catch {}
    setState(saved === "vi" || saved === "en" ? saved : navigator.language.startsWith("vi") ? "vi" : "en");
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  function setLang(next: Lang) {
    setState(next);
    try { localStorage.setItem("lang", next); } catch {}
  }

  return <Context.Provider value={{ lang, setLang, t: dictionary[lang] }}>{children}</Context.Provider>;
}

export function T({ k }: { k: keyof typeof vi }) {
  return <>{useLang().t[k]}</>;
}
