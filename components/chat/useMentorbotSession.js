"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { track, stripPII } from "@/lib/analytics";
import {
  INITIAL_MESSAGE,
  STORAGE_KEY,
  SESSION_TTL_MS,
  MAX_PERSISTED_MESSAGES,
  PROMPT_SUGGESTIONS,
  getCountryFromPathname,
  formatCountryLabel,
  normalizeScopeCountry,
  getMessageShortcutCountry,
  detectAnalyticsTopic,
} from "@/components/chat/mentorbotConfig";

export default function useMentorbotSession() {
  const pathname = usePathname();
  const pageCountry = getCountryFromPathname(pathname);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [conversationCountry, setConversationCountry] = useState(pageCountry);
  const [hasRestoredSession, setHasRestoredSession] = useState(false);
  const inputRef = useRef(null);
  const questionCountryRef = useRef(null);
  const activeCountry = conversationCountry ?? pageCountry;
  const countryLabel = formatCountryLabel(activeCountry);
  const promptSuggestions =
    PROMPT_SUGGESTIONS[activeCountry] ?? PROMPT_SUGGESTIONS.all;

  const trackMentorbotEvent = useCallback(
    (eventName, params = {}) => {
      track(eventName, {
        event_category: "mentorbot",
        country_context: activeCountry ?? "all",
        page_path:
          typeof window !== "undefined" ? window.location.pathname : undefined,
        ...params,
      });
    },
    [activeCountry],
  );

  useEffect(() => {
    try {
      const savedSession = window.localStorage.getItem(STORAGE_KEY);

      if (!savedSession) {
        setHasRestoredSession(true);
        return;
      }

      const parsedSession = JSON.parse(savedSession);
      const isExpired =
        !parsedSession?.savedAt ||
        Date.now() - parsedSession.savedAt > SESSION_TTL_MS;

      if (isExpired) {
        window.localStorage.removeItem(STORAGE_KEY);
        setHasRestoredSession(true);
        return;
      }

      if (
        Array.isArray(parsedSession.messages) &&
        parsedSession.messages.length
      ) {
        // Always render the greeting fresh from current data — never from storage.
        const restoredMessages = parsedSession.messages.filter(
          (message) => message?.id !== INITIAL_MESSAGE.id,
        );

        if (restoredMessages.length) {
          setMessages([INITIAL_MESSAGE, ...restoredMessages]);
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasRestoredSession(true);
    }
  }, []);

  useEffect(() => {
    if (!hasRestoredSession) return;

    if (pageCountry !== "all") {
      setConversationCountry(pageCountry);
      return;
    }

    // Non-FAQ pages default to all countries; a country the user's own
    // question named (tracked in questionCountryRef) survives navigation.
    setConversationCountry(questionCountryRef.current ?? "all");
  }, [hasRestoredSession, pageCountry]);

  useEffect(() => {
    if (!hasRestoredSession) return;

    try {
      const persistableMessages = messages.filter(
        (message) => message.id !== INITIAL_MESSAGE.id,
      );

      if (!persistableMessages.length) {
        window.localStorage.removeItem(STORAGE_KEY);
        return;
      }

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          savedAt: Date.now(),
          messages: persistableMessages.slice(-MAX_PERSISTED_MESSAGES),
        }),
      );
    } catch {
      // Ignore storage quota/private mode failures.
    }
  }, [hasRestoredSession, messages]);

  const sendMessage = async (
    nextQuestion = input,
    options = { country: activeCountry, source: "manual" },
  ) => {
    const question = nextQuestion.trim();

    if (!question || isLoading) return;

    const searchCountry = normalizeScopeCountry(
      options.country ?? activeCountry,
      "all",
    );
    const source = options.source ?? "manual";
    const analyticsTopic = detectAnalyticsTopic(question);

    const history = messages
      .filter((message) => message.id !== INITIAL_MESSAGE.id)
      .slice(-6)
      .map((message) => ({
        role: message.role,
        text: message.text,
        sourceCountry: message.sourceCountry ?? null,
        sourceQuestion: message.sourceQuestion ?? null,
      }));

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: question,
    };

    trackMentorbotEvent("mentorbot_question_asked", {
      country: searchCountry,
      source,
      topic: analyticsTopic,
    });
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-mentor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          country: searchCountry,
          history,
        }),
      });

      const data = await response.json();

      trackMentorbotEvent(
        data.found ? "mentorbot_answer_found" : "mentorbot_answer_failed",
        {
          country: data.activeCountry ?? searchCountry,
          matched_country:
            normalizeScopeCountry(data.country, "all") === "all"
              ? undefined
              : normalizeScopeCountry(data.country, "all"),
          source,
          topic: analyticsTopic,
          ...(data.found
            ? {}
            : { question_text: stripPII(question).slice(0, 100) }),
        },
      );

      if (data.activeCountry) {
        setConversationCountry(data.activeCountry);

        // The question itself named a country (server detected one we didn't send).
        if (
          data.activeCountry !== "all" &&
          data.activeCountry !== searchCountry
        ) {
          questionCountryRef.current = data.activeCountry;
        }
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: data.reply ?? "I didn't get a response. Please try again.",
          activeCountry: data.activeCountry ?? searchCountry,
          sourceCountry: data.country ?? null,
          sourceQuestion: data.matchedQuestion ?? null,
          sourceHref: data.sourceHref ?? null,
          sourceLabel: data.sourceLabel ?? null,
          fallback: !data.found,
          suggestions: data.suggestions ?? [],
        },
      ]);
    } catch {
      trackMentorbotEvent("mentorbot_answer_failed", {
        country: searchCountry,
        source,
        topic: analyticsTopic,
        error_type: "network",
        question_text: stripPII(question).slice(0, 100),
      });
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: "Couldn't reach the server right now. Check your connection and try again.",
          activeCountry: activeCountry,
          fallback: true,
          suggestions: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReplyShortcut = async (message, shortcutType) => {
    const shortcutCountry = getMessageShortcutCountry(message, activeCountry);
    const shortcutCountryLabel =
      shortcutCountry === "all"
        ? "studying abroad"
        : formatCountryLabel(shortcutCountry);
    const shortcutQuestions = {
      follow_up: message.sourceQuestion
        ? `Can you explain more about "${message.sourceQuestion}" for ${shortcutCountryLabel}?`
        : `Can you explain this more for ${shortcutCountryLabel}?`,
      visa: `What should I know about visa for ${shortcutCountryLabel}?`,
      scholarship: `What scholarships are available in ${shortcutCountryLabel}?`,
    };
    const nextQuestion = shortcutQuestions[shortcutType];

    if (!nextQuestion) return;

    trackMentorbotEvent("mentorbot_reply_shortcut_clicked", {
      country: shortcutCountry,
      shortcut: shortcutType,
      topic: detectAnalyticsTopic(nextQuestion),
    });

    if (shortcutType === "follow_up") {
      setInput(nextQuestion);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return;
    }

    await sendMessage(nextQuestion, {
      country: shortcutCountry,
      source: "reply_shortcut",
    });
  };

  return {
    input,
    setInput,
    inputRef,
    isLoading,
    messages,
    hasRestoredSession,
    activeCountry,
    countryLabel,
    promptSuggestions,
    sendMessage,
    handleReplyShortcut,
  };
}
