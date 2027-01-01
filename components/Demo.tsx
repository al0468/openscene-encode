"use client";

import { useState } from "react";
import examples from "../data/examples.json";
import Player from "./Player";

/** Chỉ dựng cảnh khi người xem bấm, để điện thoại không phải tải thư viện ngay. */
export default function Demo() {
  const [on, setOn] = useState(false);
  if (!on) return <button className="primary" onClick={() => setOn(true)}>▶ Xem cảnh mẫu chạy trực tiếp</button>;
  return <Player code={examples.projectile} run={1} />;
}
