"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/layout/SmoothScroll";

// Chat widget is client-only and must stay out of the first-load bundle.
const AIMentorWidget = dynamic(
  () => import("@/components/chat/AIMentorWidget"),
  {
    ssr: false,
  },
);

export default function ClientComponents({ children }) {
  return (
    <>
      <SmoothScroll>{children}</SmoothScroll>
      <AIMentorWidget />
    </>
  );
}
