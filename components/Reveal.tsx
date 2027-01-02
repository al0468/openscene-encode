"use client";

import { useEffect, useRef, useState } from "react";

/** Nội dung trượt nhẹ vào khi cuộn tới. Không có JavaScript thì vẫn hiện bình thường. */
export default function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState("");
  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < innerHeight) return;
    setState("hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setState("shown");
      observer.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${state} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
