"use client";

import SmoothScroll from "@/components/layout/SmoothScroll";
import NavbarLinkHandler from "@/components/layout/NavbarLinkHandler";
import AIMentorWidget from "@/components/chat/AIMentorWidget";

export default function ClientComponents({ children }) {
  return (
    <>
      <SmoothScroll>
        <NavbarLinkHandler />
        {children}
      </SmoothScroll>
      <AIMentorWidget />
    </>
  );
}
