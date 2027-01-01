"use client";

import { useEffect, useState } from "react";

/** Chữ gõ dần, đúng nhận diện openscene. Phần chưa gõ vẫn giữ chỗ để bố cục không nhảy. */
export default function Typewriter({ text }: { text: string }) {
  const [count, setCount] = useState(text.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setCount(text.length);
    setCount(0);
    const timer = setInterval(() => setCount((c) => (c >= text.length ? c : c + 1)), 55);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <span aria-label={text}>
      <span aria-hidden>{text.slice(0, count)}</span>
      <span aria-hidden className="caret" />
      <span aria-hidden className="ghost">{text.slice(count)}</span>
    </span>
  );
}
