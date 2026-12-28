"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Check,
  LoaderCircle,
  MessageCircle,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  askBechedawAssistant,
  type AssistantProduct,
  type AssistantTurn,
} from "@/lib/ai-assistant";
import { AIProductCard } from "./AIProductCard";

interface ChatMessage extends AssistantTurn {
  id: string;
  products?: AssistantProduct[];
  failed?: boolean;
}

const STORAGE_KEY = "bechedaw-assistant-conversation";
const WELCOME =
  "Hi! I'm Bechedaw Assistant 👋\n\nI can help you discover products, compare prices, find items within your budget, and understand how Bechedaw works.\n\nWhat are you looking for today?";
const SUGGESTIONS = [
  "Find a phone under 30000 BDT",
  "Show used laptops in Dhaka",
  "Find affordable furniture",
  "How can I become a seller?",
  "How does payment work?",
];

function welcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: WELCOME,
  };
}

function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readStoredMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [welcomeMessage()];
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [welcomeMessage()];
    const messages = value.filter(
      (item): item is ChatMessage =>
        item &&
        typeof item === "object" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        typeof item.id === "string",
    );
    return messages.length ? messages.slice(-30) : [welcomeMessage()];
  } catch {
    return [welcomeMessage()];
  }
}

export function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage()]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingRef = useRef(false);

  useEffect(() => {
    setMessages(readStoredMessages());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    }
  }, [messages, hydrated]);

  useEffect(() => {
    if (!open || minimized) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open, minimized, pending]);

  useEffect(() => {
    if (open && !minimized) inputRef.current?.focus();
  }, [open, minimized]);

  const sendMessage = async (rawMessage: string) => {
    const message = rawMessage.trim();
    if (!message || pendingRef.current) return;

    const userMessage: ChatMessage = {
      id: makeId(),
      role: "user",
      content: message,
    };
    const previous = messages.filter((item) => item.id !== "welcome");
    setMessages((current) => [...current, userMessage]);
    setInput("");
    pendingRef.current = true;
    setPending(true);

    try {
      const history: AssistantTurn[] = [...previous, userMessage]
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));
      const reply = await askBechedawAssistant(message, history);
      setMessages((current) => [
        ...current,
        {
          id: makeId(),
          role: "assistant",
          content: reply.message,
          products: Array.isArray(reply.products) ? reply.products : [],
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error &&
        error.message &&
        error.message !== "Failed to fetch"
          ? error.message
          : "I couldn't reach the assistant just now. Please try again.";
      setMessages((current) => [
        ...current,
        {
          id: makeId(),
          role: "assistant",
          content: errorMessage,
          failed: true,
        },
      ]);
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  };

  const retryLast = () => {
    const failedIndex = messages.findLastIndex((message) => message.failed);
    const lastUser = messages
      .slice(0, failedIndex)
      .findLast((message) => message.role === "user");
    setMessages((current) => current.filter((item) => !item.failed));
    if (lastUser) void sendMessage(lastUser.content);
  };

  const clearConversation = () => {
    setMessages([welcomeMessage()]);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      {open && !minimized && (
        <section
          aria-label="Bechedaw Assistant chat"
          className="mb-3 flex h-[min(680px,calc(100dvh-112px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-ink/20 animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <header className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf">
              <Bot size={22} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-bold">Bechedaw Assistant</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/70">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Ready to help
              </p>
            </div>
            <button
              type="button"
              onClick={clearConversation}
              disabled={pending}
              aria-label="Clear conversation"
              title="Clear conversation"
              className="rounded-lg p-2 text-white/75 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
            >
              <Trash2 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize chat"
              className="rounded-lg p-2 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <Minus size={18} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-2 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-[#f7faf8] p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[88%] ${message.role === "assistant" ? "w-full" : ""}`}>
                  <div
                    className={`whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "rounded-br-md bg-leaf text-white"
                        : "rounded-bl-md border border-gray-100 bg-white text-ink shadow-sm"
                    }`}
                  >
                    {message.content}
                  </div>
                  {message.failed && (
                    <button
                      type="button"
                      onClick={retryLast}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:underline"
                    >
                      <RotateCcw size={13} /> Try again
                    </button>
                  )}
                  {!!message.products?.length && (
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {message.products.map((product) => (
                        <AIProductCard key={product.listingId} product={product} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !pending && (
              <div className="space-y-2 pl-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                  Try asking
                </p>
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="block max-w-full rounded-full border border-leaf/20 bg-white px-3 py-2 text-left text-xs text-ink transition hover:border-leaf hover:bg-mint"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {pending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-gray-100 bg-white px-3.5 py-3 text-xs text-gray-600 shadow-sm">
                  <LoaderCircle size={15} className="animate-spin text-leaf" />
                  Finding products for you...
                </div>
              </div>
            )}
          </div>

          <form
            className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void sendMessage(input);
                }
              }}
              maxLength={1000}
              placeholder="Ask about products or Bechedaw..."
              aria-label="Message Bechedaw Assistant"
              className="h-11 min-w-0 flex-1 rounded-xl border border-gray-200 px-3 text-sm text-ink outline-none transition placeholder:text-gray-400 focus:border-leaf focus:ring-2 focus:ring-leaf/15"
            />
            <button
              type="submit"
              disabled={!input.trim() || pending}
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-leaf text-white transition hover:bg-leaf/90 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((value) => !value || minimized);
          setMinimized(false);
        }}
        aria-label={open ? "Open Bechedaw Assistant" : "Ask Bechedaw Assistant"}
        title="Ask Bechedaw Assistant"
        className="ml-auto flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-leaf text-white shadow-xl shadow-leaf/30 transition hover:scale-105 hover:bg-leaf/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-leaf/30"
      >
        {open && !minimized ? <Check size={22} /> : <MessageCircle size={23} />}
        <span className="sr-only">Ask Bechedaw Assistant</span>
      </button>
      {minimized && open && (
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="absolute bottom-16 right-0 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-ink shadow-lg"
        >
          <Sparkles size={14} className="text-leaf" /> Continue chat
        </button>
      )}
    </div>
  );
}
