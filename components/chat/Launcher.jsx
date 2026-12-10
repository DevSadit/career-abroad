"use client";

import { Bot, Sparkles } from "lucide-react";

export default function Launcher({ onOpen }) {
  return (
    <div className="fixed right-4 bottom-5 z-[70]">
      <div className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#364bc5]/20" />
      <div className="pointer-events-none absolute -inset-2 rounded-full border border-[#364bc5]/20" />
      <button
        type="button"
        onClick={onOpen}
        className="relative h-12 w-12 rounded-full bg-linear-to-br from-[#1f2b80] via-[#364bc5] to-[#5b71e5] text-white shadow-[0_18px_50px_rgba(54,75,197,0.42)] transition-transform duration-300 hover:-translate-y-1 sm:h-20 sm:w-20"
        aria-label="Open MentorBOT"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
          <Bot className="h-6 w-6 sm:mb-1 sm:h-5 sm:w-5" />
          <span className="hidden text-[10px] font-semibold tracking-[0.12em] sm:block">
            Mentor
          </span>
          <span className="mt-1 hidden text-[11px] font-semibold tracking-[0.28em] uppercase sm:block">
            BOT
          </span>
        </div>
        <span className="absolute top-1 -right-1 hidden h-5 w-5 items-center justify-center rounded-full bg-white text-[#364bc5] shadow-md sm:flex">
          <Sparkles className="h-3 w-3" />
        </span>
      </button>
    </div>
  );
}
