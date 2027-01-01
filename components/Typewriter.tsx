"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ text }: { text: string }) {
  const [count, setCount] = useState(text.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    const timer = setInterval(() => setCount((c) => (c >= text.length ? c : c + 1)), 45);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <p className="type" aria-label={text}>
      <span aria-hidden>{text.slice(0, count)}</span>
      <span aria-hidden className="caret">▌</span>
    </p>
  );
}
