"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  LoaderCircle,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import site from "@/data/site.json";
import { BOOKING_LINK } from "@/components/chat/mentorbotConfig";
import ChatMessage from "@/components/chat/ChatMessage";

export default function ChatPanel({
  isOpen,
  onClose,
  activeCountry,
  countryLabel,
  promptSuggestions,
  messages,
  isLoading,
  input,
  setInput,
  inputRef,
  sendMessage,
  handleReplyShortcut,
  sound,
}) {
  const messagesRef = useRef(null);
  const {
    soundArmed,
    soundEnabled,
    setSoundEnabled,
    playMentorChime,
    hasAudioContext,
  } = sound;

  useEffect(() => {
    if (!messagesRef.current) return;

    // Fresh session: keep the Quick Start suggestions in view on open.
    if (isOpen && messages.length <= 1 && !isLoading) {
      messagesRef.current.scrollTop = 0;
      return;
    }

    messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [isOpen, messages, isLoading]);

  return (
    <section className="fixed right-4 bottom-4 z-[70] flex h-[min(78vh,640px)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.2)]">
      <div className="bg-linear-to-r from-[#1f2b80] via-[#364bc5] to-[#5267de] px-4 pt-2 pb-2 text-white">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12">
                <MessageCircle className="h-[18px] w-[18px]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[1.7rem] leading-none font-semibold">
                  MentorBOT
                </h3>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.2em] text-white/70 uppercase">
                  Context: {countryLabel}
                </p>
              </div>
            </div>
            <p className="mt-1 text-[12px] leading-5 text-white/85">
              Answers are limited to our FAQ.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                const nextEnabled = !soundEnabled;
                setSoundEnabled(nextEnabled);

                if (nextEnabled && (soundArmed || hasAudioContext())) {
                  await playMentorChime({
                    force: true,
                    mode: isOpen ? "reply" : "attention",
                  });
                }
              }}
              className="rounded-full bg-white/12 p-1.5 text-white transition-colors hover:bg-white/20"
              aria-label={
                soundEnabled ? "Mute MentorBOT sound" : "Unmute MentorBOT sound"
              }
              title={soundEnabled ? "Sound on" : "Sound off"}
            >
              {soundEnabled ? (
                <Volume2 className="h-5 w-5" />
              ) : (
                <VolumeX className="h-5 w-5" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/12 p-1.5 text-white transition-colors hover:bg-white/20"
              aria-label="Close MentorBOT"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
          <CalendarDays className="h-4.5 w-4.5 shrink-0 text-[#364bc5]" />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              1:1 Session with Ahsan
            </p>
            <p className="truncate text-sm font-semibold text-slate-900">
              Fee: {site.fees.session.eur} / {site.fees.session.bdt}
            </p>
          </div>
          <Link
            href={BOOKING_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a 1:1 session (opens in new tab)"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#364bc5] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d3fb1]"
          >
            Book
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div
        ref={messagesRef}
        className="flex-1 space-y-2.5 overflow-y-auto bg-[#f7f8fc] px-4 py-3"
      >
        <div className="px-0.5 py-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              Quick Start
            </p>
            <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#364bc5] uppercase ring-1 ring-slate-200">
              {countryLabel}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {promptSuggestions.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading}
                onClick={() =>
                  sendMessage(prompt, {
                    country: activeCountry,
                    source: "quick_start",
                  })
                }
                className="rounded-full bg-white px-3 py-1.5 text-left text-[10px] leading-[1.35] font-semibold text-[#364bc5] ring-1 ring-slate-200 transition-colors hover:bg-[#364bc5]/5 hover:ring-[#364bc5]/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            isLoading={isLoading}
            onReplyShortcut={handleReplyShortcut}
            onClose={onClose}
          />
        ))}

        {isLoading ? (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm text-slate-600">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              MentorBOT is thinking...
            </div>
          </div>
        ) : null}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
        className="border-t border-slate-200 bg-white p-4"
      >
        <label htmlFor="mentorbot-input" className="sr-only">
          Ask MentorBOT
        </label>
        <div className="flex items-end gap-3">
          <input
            ref={inputRef}
            id="mentorbot-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask MentorBOT from the FAQ..."
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition-colors outline-none placeholder:text-slate-400 focus:border-[#364bc5]"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#364bc5] text-white transition-colors hover:bg-[#2d3fb1] disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Send message"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </form>
    </section>
  );
}
