"use client";

import { useChat } from "@ai-sdk/react";
import { ArrowUp, ChevronDown, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

const suggestedPrompts = [
  "Draft a product brief for a new habit app",
  "Explain backpropagation like I'm 10",
  "Turn these notes into an email",
  "Summarize today's meeting transcript",
];

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat();

  const isEmpty = messages.length === 0;
  const canSend = input.trim().length > 0;
  const promptGrid = useMemo(() => suggestedPrompts.slice(0, 4), []);

  const handleSubmit = () => {
    if (!canSend) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 border-b border-zinc-200/70 bg-white/80 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3">
          <SidebarTrigger className="rounded-lg" />
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-600">
            <Sparkles className="size-4" />
            GPT-4o Mini
            <ChevronDown className="size-4" />
          </div>
          <div className="ml-auto flex items-center gap-2 text-xs text-zinc-500">
            <span className="rounded-full border border-zinc-200 px-2 py-1">
              February 13, 2026
            </span>
          </div>
        </div>
      </header>

      <section className="flex-1 overflow-y-auto px-5 py-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
          {isEmpty ? (
            <div className="rounded-3xl border border-zinc-200 bg-white/70 p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <h1 className="text-2xl font-semibold text-zinc-900">
                    Start a new conversation
                  </h1>
                  <p className="mt-1 text-sm text-zinc-500">
                    Ask anything or pick one of the suggestions below to get
                    going.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {promptGrid.map(prompt => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setInput(prompt)}
                    className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-left text-sm text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {messages.map(message => {
                const isUser = message.role === "user";
                return (
                  <div
                    key={message.id}
                    className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                        isUser
                          ? "bg-zinc-900 text-white"
                          : "border border-zinc-200 bg-white text-zinc-800"
                      }`}
                    >
                      {message.parts.map((part, index) => {
                        switch (part.type) {
                          case "text":
                            return (
                              <p key={`${message.id}-${index}`}>{part.text}</p>
                            );
                          case "tool-weather":
                            return (
                              <pre
                                key={`${message.id}-${index}`}
                                className="mt-3 rounded-xl bg-zinc-950/90 p-3 text-xs text-zinc-100"
                              >
                                {JSON.stringify(part, null, 2)}
                              </pre>
                            );
                          default:
                            return null;
                        }
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-zinc-200/80 bg-white/80 px-5 py-5 backdrop-blur">
        <div className="mx-auto w-full max-w-5xl">
          <form
            onSubmit={event => {
              event.preventDefault();
              handleSubmit();
            }}
            className="flex flex-col gap-3"
          >
            <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
              <textarea
                rows={1}
                value={input}
                onChange={event => setInput(event.currentTarget.value)}
                onKeyDown={event => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Message OpenAI-style assistant"
                className="min-h-[44px] w-full resize-none bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
                <span>Shift + Enter for new line</span>
                <span>Model: GPT-4o Mini</span>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <Button
                type="submit"
                size="lg"
                disabled={!canSend}
                className="gap-2 rounded-full px-6"
              >
                Send
                <ArrowUp className="size-4" />
              </Button>
            </div>
          </form>
        </div>
      </footer>
    </div>
  );
}