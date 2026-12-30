"use client";

import { useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

// Zeigt den Chat-Button und blendet bei Bedarf das Chatfenster ein.
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();

    if (!message || isSending) {
      return;
    }

    setMessages((current) => [...current, { role: "user", text: message }]);
    setDraft("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("http://localhost:8000/support/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`Der Chat-Server antwortet mit Status ${response.status}.`);
      }

      const data: { replay: string } = await response.json();
      setMessages((current) => [
        ...current,
        { role: "assistant", text: data.replay },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? "Netzwerkfehler: Der Server ist nicht erreichbar. Bitte prüfe, ob das Backend läuft."
          : requestError instanceof Error
            ? requestError.message
            : "Die Nachricht konnte nicht gesendet werden.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      {/* Das Chatfenster wird nur geöffnet gerendert. */}
      {isOpen && (
        <section
          id="customer-chat"
          aria-label="Molinka Kundenservice-Chat"
          className="fixed bottom-24 left-4 z-50 flex h-[min(620px,calc(100dvh-8rem))] w-[390px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#e9e3dc] bg-[#fbfaf8] shadow-[0_24px_80px_rgba(13,13,13,0.22)] sm:left-6"
        >
          <header className="flex items-center justify-between bg-[#111111] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-[#c8a97e] font-display text-lg font-semibold text-[#111111]">
                M
              </div>
              <div>
                <h2 className="text-sm font-semibold">Molinka Kundenservice</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/65">
                  <span className="size-2 rounded-full bg-emerald-400" />
                  Wir helfen dir gerne
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Chat schließen"
              className="rounded-lg p-2 text-xl leading-none text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a97e]"
            >
              ×
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-5"
          >
            <p className="text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#aaa39a]">
              Molinka Support
            </p>

            <div className="flex items-end gap-2">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e9e0d3] text-xs font-semibold text-[#785f43]">
                M
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm leading-relaxed text-[#3a3631] shadow-sm ring-1 ring-[#eee9e2]">
                Hallo! Schön, dass du da bist. Wie können wir dir bei deinem
                Projekt helfen?
                <p className="mt-2 text-[11px] text-[#aaa39a]">Molinka · gerade eben</p>
              </div>
            </div>

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex items-end gap-2 ${
                  message.role === "user" ? "justify-end" : ""
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e9e0d3] text-xs font-semibold text-[#785f43]">
                    M
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    message.role === "user"
                      ? "rounded-br-sm bg-[#c8a97e] text-[#111111]"
                      : "rounded-bl-sm bg-white text-[#3a3631] ring-1 ring-[#eee9e2]"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isSending && (
              <p className="pl-9 text-xs text-[#888078]" role="status">
                Molinka schreibt …
              </p>
            )}

            <div className="pl-9">
              <p className="mb-2 text-xs text-[#888078]">Häufige Themen</p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-[#d9c8b2] px-3 py-1.5 text-xs text-[#6e5840]">
                  Shopware-Plugins
                </span>
                <span className="rounded-full border border-[#d9c8b2] px-3 py-1.5 text-xs text-[#6e5840]">
                  Bestellung &amp; Zahlung
                </span>
                <span className="rounded-full border border-[#d9c8b2] px-3 py-1.5 text-xs text-[#6e5840]">
                  Persönliche Beratung
                </span>
              </div>
            </div>
          </div>

          <footer className="border-t border-[#e9e3dc] bg-white p-4">
            <label htmlFor="customer-chat-message" className="sr-only">
              Nachricht an den Kundenservice
            </label>
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 rounded-xl border border-[#e5dfd7] bg-[#fbfaf8] p-2 focus-within:border-[#c8a97e]"
            >
              <textarea
                id="customer-chat-message"
                rows={1}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                disabled={isSending}
                placeholder="Schreib uns eine Nachricht …"
                className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-[#27231f] outline-none placeholder:text-[#aaa39a]"
              />
              <button
                type="submit"
                disabled={isSending || !draft.trim()}
                aria-label="Nachricht senden"
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#c8a97e] text-[#111111] transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>
            {error && (
              <p className="mt-2 text-center text-xs text-red-700" role="alert">
                {error}
              </p>
            )}
            <p className="mt-2 text-center text-[10px] text-[#aaa39a]">
              Molinka · Persönlicher Support für dein Projekt
            </p>
          </footer>
        </section>
      )}
      {/* Schaltet das Chatfenster ein oder aus. */}
      <button
        type="button"
        aria-label={isOpen ? "Chat schließen" : "Chat öffnen"}
        aria-expanded={isOpen}
        aria-controls="customer-chat"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-6 left-6 z-50 flex size-14 items-center justify-center rounded-full bg-emerald-500 text-emerald-950 shadow-[0_12px_32px_rgba(13,13,13,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_16px_38px_rgba(13,13,13,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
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
