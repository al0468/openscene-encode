"use client";

import { createContext, useContext, useEffect, useState } from "react";

const vi = {
  home: "Trang chủ",
  videos: "Video",
  docs: "Tài liệu",
  youtube: "Kênh YouTube",
  github: "Mã nguồn trên GitHub",
  language: "Ngôn ngữ",
  watch: "Xem trên YouTube",
  read: "Đọc tài liệu",
  latest: "Mới nhất",
  allVideos: "Video từ openscene",
  channel: "Kênh openscene kể chuyện khoa học, toán, vũ trụ và lịch sử bằng những video dựng hoàn toàn từ code.",
  videoNote: "Các video hiện có lời và chữ bằng tiếng Việt.",
  more: "Xem tất cả trên kênh",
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
  home: "Home",
  videos: "Videos",
  docs: "Docs",
  youtube: "YouTube channel",
  github: "Source on GitHub",
  language: "Language",
  watch: "Watch on YouTube",
  read: "Read the docs",
  latest: "Latest",
  allVideos: "Videos by openscene",
  channel: "The openscene channel tells stories about science, math, space and history in videos built entirely from code.",
  videoNote: "The current videos are narrated and captioned in Vietnamese.",
  more: "See everything on the channel",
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
