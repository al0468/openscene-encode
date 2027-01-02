import type { Metadata } from "next";
import Videos from "../../components/Videos";

export const metadata: Metadata = { title: "Video" };

export default function Page() {
  return <Videos />;
}
