"use client";

import { useState } from "react";
import useMentorbotSession from "@/components/chat/useMentorbotSession";
import useMentorbotSound from "@/components/chat/useMentorbotSound";
import Launcher from "@/components/chat/Launcher";
import ChatPanel from "@/components/chat/ChatPanel";

export default function AIMentorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const session = useMentorbotSession();
  const sound = useMentorbotSound({
    isOpen,
    messages: session.messages,
    hasRestoredSession: session.hasRestoredSession,
  });

  return (
    <>
      {!isOpen ? <Launcher onOpen={() => setIsOpen(true)} /> : null}

      {isOpen ? (
        <ChatPanel
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          activeCountry={session.activeCountry}
          countryLabel={session.countryLabel}
          promptSuggestions={session.promptSuggestions}
          messages={session.messages}
          isLoading={session.isLoading}
          input={session.input}
          setInput={session.setInput}
          inputRef={session.inputRef}
          sendMessage={session.sendMessage}
          handleReplyShortcut={session.handleReplyShortcut}
          sound={sound}
        />
      ) : null}
    </>
  );
}
