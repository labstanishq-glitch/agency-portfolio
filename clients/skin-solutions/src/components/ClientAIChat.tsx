"use client";

import { FormEvent, useId, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import {
  fetchReceptionistReply,
  quickPromptChoices,
  type ClientChatMessage,
} from "@/lib/aiConsultant";
import { site } from "@/lib/site";

const INTRO: ClientChatMessage = {
  role: "assistant",
  content:
    "Hello — I’m Dr. Preeti’s AI skin consultant. Ask about treatments, sessions, downtime, or how to book your consultation.",
};

export function ClientAIChat() {
  const panelId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ClientChatMessage[]>([INTRO]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const sendUserMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ClientChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    scrollToBottom();

    const reply = await fetchReceptionistReply(nextMessages);
    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    setLoading(false);
    scrollToBottom();
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendUserMessage(input);
  };

  const close = () => {
    setOpen(false);
    setMessages([INTRO]);
    setInput("");
    setLoading(false);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {open ? (
          <div
            id={panelId}
            role="dialog"
            aria-labelledby={`${panelId}-title`}
            aria-modal="true"
            className="w-[min(100vw-2rem,24rem)] overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            <header className="flex items-start justify-between gap-3 border-b border-border bg-accent/5 px-4 py-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-accent">
                  {site.aiAssistantName}
                </p>
                <h2
                  id={`${panelId}-title`}
                  className="text-sm font-semibold text-foreground"
                >
                  24/7 reception & FAQs
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div
              ref={listRef}
              className="max-h-[min(52vh,20rem)] space-y-3 overflow-y-auto p-4"
            >
              {messages.map((message, index) => (
                <MessageBubble
                  key={`${message.role}-${index}`}
                  role={message.role}
                  content={message.content}
                />
              ))}
              {loading ? (
                <p className="text-sm text-muted">Thinking…</p>
              ) : null}
            </div>

            <div className="border-t border-border p-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {quickPromptChoices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendUserMessage(choice)}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-foreground disabled:opacity-50"
                  >
                    {choice}
                  </button>
                ))}
              </div>
              <form onSubmit={onSubmit} className="flex gap-2">
                <label htmlFor={`${panelId}-input`} className="sr-only">
                  Message
                </label>
                <input
                  id={`${panelId}-input`}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about a treatment…"
                  disabled={loading}
                  className="min-h-11 flex-1 rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-accent/60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close AI receptionist" : "Open AI receptionist"}
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <span className="relative">
              <MessageCircle className="h-6 w-6" />
              <Bot className="absolute -right-1 -top-1 h-3.5 w-3.5 text-gold" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

function MessageBubble({
  role,
  content,
}: {
  role: ClientChatMessage["role"];
  content: string;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[90%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
          isUser
            ? "bg-accent text-white"
            : "border border-border bg-foreground/[0.03] text-foreground"
        }`}
      >
        {content}
      </p>
    </div>
  );
}