"use client";

import { useState } from "react";

// Wird über NEXT_PUBLIC_CHAT_URL in der Umgebung konfiguriert.
const chatUrl = process.env.NEXT_PUBLIC_CHAT_URL;

// Zeigt den Chat-Button und blendet bei Bedarf das Chatfenster ein.
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Das Chatfenster wird nur geöffnet gerendert. */}
      {isOpen && (
        <div
          id="customer-chat"
          aria-label="Kundenservice-Chat"
          className="fixed bottom-24 left-6 z-50 flex h-[500px] w-[360px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#111111] px-4 py-3 text-white">
            <h2 className="text-sm font-medium">Kundenservice-Chat</h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Chat schließen"
              className="rounded p-1 text-xl leading-none hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a97e]"
            >
              ×
            </button>
          </div>
          {/* Lädt den konfigurierten Chat oder zeigt einen Hinweis zur Einrichtung. */}
          {chatUrl ? (
            <iframe
              src={chatUrl}
              title="Kundenservice-Chat"
              className="min-h-0 flex-1 border-0"
            />
          ) : (
            <p className="m-auto max-w-xs px-6 text-center text-sm text-[#666666]">
              Der Chat ist noch nicht konfiguriert. Bitte hinterlege die Chat-URL
              in <code>NEXT_PUBLIC_CHAT_URL</code>.
            </p>
          )}
        </div>
      )}
      {/* Schaltet das Chatfenster ein oder aus. */}
      <button
        type="button"
        aria-label={isOpen ? "Chat schließen" : "Chat öffnen"}
        aria-expanded={isOpen}
        aria-controls="customer-chat"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-6 left-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#c8a97e] text-[#0d0d0d] shadow-[0_12px_32px_rgba(13,13,13,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d6bc98] hover:shadow-[0_16px_38px_rgba(13,13,13,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a97e]"
      >
        <svg
          aria-hidden="true"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
          viewBox="0 0 24 24"
        >
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z" />
          <path d="M8 11h.01M12 11h.01M16 11h.01" />
        </svg>
      </button>
    </>
  );
}
