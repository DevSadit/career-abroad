"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import {
  INITIAL_MESSAGE,
  BOOKING_LINK,
  CONTACT_EMAIL,
  COURSES_LINK,
  containsBangla,
  formatCountryLabel,
  getFaqHref,
} from "@/components/chat/mentorbotConfig";

export default function ChatMessage({ message, isLoading, onReplyShortcut, onClose }) {
  const isAssistant = message.role === "assistant";
  const answerIsBangla = containsBangla(message.text);
  const fallbackFaqHref = getFaqHref(message.activeCountry);
  const fallbackCountryLabel =
    message.activeCountry && message.activeCountry !== "all"
      ? formatCountryLabel(message.activeCountry)
      : "Browse";

  return (
    <div
      className={`flex ${
        isAssistant ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-[88%] rounded-[22px] px-3.5 py-3 ${
          isAssistant
            ? "rounded-bl-md border border-slate-200 bg-white text-slate-700"
            : "rounded-br-md bg-[#364bc5] text-white"
        }`}
      >
        {isAssistant && message.sourceCountry ? (
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            <span>{message.sourceCountry}</span>
          </div>
        ) : null}

        <p
          lang={answerIsBangla ? "bn" : undefined}
          className={`text-sm leading-6 whitespace-pre-line ${
            answerIsBangla ? "font-bn" : ""
          }`}
        >
          {message.text}
        </p>

        {isAssistant && message.suggestions?.length ? (
          <div className="mt-3 rounded-2xl bg-slate-50 p-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Suggested FAQ topics
            </p>
            <div className="space-y-2">
              {message.suggestions.map((suggestion) => {
                const suggestionIsBangla = containsBangla(
                  suggestion.question,
                );

                return (
                  <div key={`${suggestion.country}-${suggestion.question}`}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#364bc5]">
                      {suggestion.country}
                    </p>
                    {suggestion.href ? (
                      <Link
                        href={suggestion.href}
                        onClick={onClose}
                        lang={suggestionIsBangla ? "bn" : undefined}
                        className={`inline-flex text-sm text-slate-700 hover:text-[#364bc5] ${
                          suggestionIsBangla ? "font-bn" : ""
                        }`}
                      >
                        {suggestion.question}
                      </Link>
                    ) : (
                      <p
                        lang={suggestionIsBangla ? "bn" : undefined}
                        className={`text-sm text-slate-700 ${
                          suggestionIsBangla ? "font-bn" : ""
                        }`}
                      >
                        {suggestion.question}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {isAssistant && message.id !== INITIAL_MESSAGE.id && !message.fallback ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.sourceHref ? (
              <Link
                href={message.sourceHref}
                onClick={onClose}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 transition-colors hover:bg-slate-200"
              >
                {message.sourceLabel ?? "FAQ source"}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            ) : null}
            <button
              type="button"
              disabled={isLoading}
              onClick={() => onReplyShortcut(message, "visa")}
              className="rounded-full bg-[#364bc5]/8 px-2 py-0.5 text-[10px] font-semibold text-[#364bc5] transition-colors hover:bg-[#364bc5]/14 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Visa
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => onReplyShortcut(message, "scholarship")}
              className="rounded-full bg-[#364bc5]/8 px-2 py-0.5 text-[10px] font-semibold text-[#364bc5] transition-colors hover:bg-[#364bc5]/14 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Scholarship
            </button>
            <Link
              href={COURSES_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 transition-colors hover:bg-slate-200"
            >
              Our Courses
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        ) : null}

        {isAssistant && message.fallback ? (
          <div className="mt-3 rounded-2xl border border-[#364bc5]/12 bg-[#364bc5]/5 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#364bc5]">
              Best Next Step
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href={CONTACT_EMAIL}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#364bc5] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d3fb1]"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </Link>
              <Link
                href={BOOKING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a 1:1 session (opens in new tab)"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#364bc5] ring-1 ring-[#364bc5]/20 transition-colors hover:bg-[#364bc5]/6"
              >
                <CalendarDays className="h-4 w-4" />
                Book 1:1
              </Link>
              <Link
                href={fallbackFaqHref}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
              >
                {fallbackCountryLabel} FAQ
              </Link>
              <Link
                href={COURSES_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
              >
                <ArrowUpRight className="h-4 w-4" />
                Courses
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
