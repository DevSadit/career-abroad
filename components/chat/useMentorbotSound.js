"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INITIAL_MESSAGE,
  SOUND_PREF_KEY,
} from "@/components/chat/mentorbotConfig";

export default function useMentorbotSound({
  isOpen,
  messages,
  hasRestoredSession,
}) {
  const [soundArmed, setSoundArmed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContextRef = useRef(null);
  const lastChimeAtRef = useRef(0);
  const lastReplyAtRef = useRef(0);
  const soundEnabledRef = useRef(soundEnabled);
  const isOpenRef = useRef(isOpen);
  const lastAssistantMessageIdRef = useRef(INITIAL_MESSAGE.id);
  const replySoundReadyRef = useRef(false);

  useEffect(() => {
    try {
      const storedSoundPreference = window.localStorage.getItem(SOUND_PREF_KEY);

      if (storedSoundPreference !== null) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSoundEnabled(storedSoundPreference === "true");
      } else {
        setSoundEnabled(false);
      }
    } catch {
      // Ignore storage access failures and use the default sound setting.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_PREF_KEY, String(soundEnabled));
    } catch {
      // Ignore storage access failures and keep the widget functional.
    }
  }, [soundEnabled]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!hasRestoredSession) return;
    if (replySoundReadyRef.current) return;

    const lastAssistantMessage = [...messages]
      .reverse()
      .find(
        (message) =>
          message.role === "assistant" && message.id !== INITIAL_MESSAGE.id,
      );

    lastAssistantMessageIdRef.current =
      lastAssistantMessage?.id ?? INITIAL_MESSAGE.id;
    replySoundReadyRef.current = true;
  }, [hasRestoredSession, messages]);

  const playMentorChime = useCallback(
    async ({ force = false, mode = "attention" } = {}) => {
      const context = audioContextRef.current;

      if (!context || document.visibilityState !== "visible") return false;
      if (!force && !soundEnabledRef.current) return false;
      if (mode === "attention" && !force && isOpenRef.current) return false;

      const nowMs = Date.now();

      if (
        mode === "attention" &&
        !force &&
        nowMs - lastChimeAtRef.current < 30000
      ) {
        return false;
      }

      if (mode === "reply" && !force && nowMs - lastReplyAtRef.current < 1200) {
        return false;
      }

      try {
        if (context.state === "suspended") {
          await context.resume();
        }

        const now = context.currentTime;
        const masterGain = context.createGain();
        const tones =
          mode === "reply"
            ? [
                { frequency: 988, start: 0, duration: 0.14, type: "triangle" },
                { frequency: 1318, start: 0.12, duration: 0.18, type: "sine" },
              ]
            : [
                { frequency: 740, start: 0, duration: 0.18, type: "triangle" },
                {
                  frequency: 988,
                  start: 0.14,
                  duration: 0.24,
                  type: "triangle",
                },
                { frequency: 1245, start: 0.34, duration: 0.24, type: "sine" },
              ];
        const endTime = mode === "reply" ? now + 0.42 : now + 0.95;
        const peakGain = mode === "reply" ? 0.06 : 0.09;

        masterGain.connect(context.destination);
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.exponentialRampToValueAtTime(peakGain, now + 0.03);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

        tones.forEach((tone) => {
          const oscillator = context.createOscillator();
          const toneGain = context.createGain();
          oscillator.type = tone.type;
          oscillator.frequency.setValueAtTime(tone.frequency, now + tone.start);
          toneGain.gain.setValueAtTime(0.0001, now + tone.start);
          toneGain.gain.exponentialRampToValueAtTime(
            0.92,
            now + tone.start + 0.03,
          );
          toneGain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + tone.start + tone.duration,
          );
          oscillator.connect(toneGain);
          toneGain.connect(masterGain);
          oscillator.start(now + tone.start);
          oscillator.stop(now + tone.start + tone.duration);
        });

        if (mode === "reply") {
          lastReplyAtRef.current = nowMs;
        } else {
          lastChimeAtRef.current = nowMs;
        }

        return true;
      } catch {
        return false;
      }
    },
    [],
  );

  useEffect(() => {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextCtor) return undefined;

    const unlockSound = async () => {
      try {
        if (
          !audioContextRef.current ||
          audioContextRef.current.state === "closed"
        ) {
          audioContextRef.current = new AudioContextCtor();
        }

        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }

        setSoundArmed(true);
        if (soundEnabledRef.current) {
          await playMentorChime({
            force: true,
            mode: isOpenRef.current ? "reply" : "attention",
          });
        }
        window.removeEventListener("pointerdown", unlockSound);
        window.removeEventListener("keydown", unlockSound);
      } catch {
        // Ignore audio init failures and keep the widget functional.
      }
    };

    window.addEventListener("pointerdown", unlockSound);
    window.addEventListener("keydown", unlockSound);

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);

      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [playMentorChime]);

  useEffect(() => {
    if (!soundArmed || !soundEnabled || isOpen) return undefined;

    const timeoutId = window.setTimeout(() => {
      playMentorChime({ mode: "attention" });
    }, 30000);

    const intervalId = window.setInterval(() => {
      playMentorChime({ mode: "attention" });
    }, 30000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [isOpen, playMentorChime, soundArmed, soundEnabled]);

  useEffect(() => {
    const lastAssistantMessage = [...messages]
      .reverse()
      .find(
        (message) =>
          message.role === "assistant" && message.id !== INITIAL_MESSAGE.id,
      );

    if (!replySoundReadyRef.current) return;
    if (!lastAssistantMessage) return;
    if (lastAssistantMessage.id === lastAssistantMessageIdRef.current) return;

    lastAssistantMessageIdRef.current = lastAssistantMessage.id;

    if (!soundArmed || !soundEnabled) return;

    playMentorChime({ force: true, mode: "reply" });
  }, [messages, playMentorChime, soundArmed, soundEnabled]);

  const hasAudioContext = () =>
    audioContextRef.current && audioContextRef.current.state !== "closed";

  return {
    soundArmed,
    soundEnabled,
    setSoundEnabled,
    playMentorChime,
    hasAudioContext,
  };
}
