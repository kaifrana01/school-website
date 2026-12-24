"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
const suggestions = ["Admission steps", "Classes & age range", "Learning wings", "Office hours", "Contact details"];
const guideLinks: Record<string, string> = {
  "/admissions/process": "Admission steps",
  "/academics/curriculum": "Learning pathway",
  "/academics/timings": "Office hours",
  "/contact": "Contact the school",
};

function renderMessage(content: string) {
  const pattern = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
  const parts: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(content))) {
    parts.push(content.slice(cursor, match.index));
    const label = guideLinks[match[2]];
    parts.push(label ? <a key={`${match.index}-guide`} href={match[2]} className="font-bold text-amber-700 underline underline-offset-2">{match[1]}</a> : match[0]);
    cursor = match.index + match[0].length;
  }
  parts.push(content.slice(cursor));
  return parts;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I’m your School AI Assistant. How can I help your family today?" },
  ]);
  const [sessionId, setSessionId] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Read stored history after hydration so server and client render the same initial chat.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let id = localStorage.getItem("school-chat-session");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("school-chat-session", id);
    }
    setSessionId(id);
    const saved = localStorage.getItem(`school-chat-${id}`);
    if (saved) {
      try {
        const history = JSON.parse(saved) as Message[];
        if (Array.isArray(history) && history.every((item) => (item.role === "user" || item.role === "assistant") && typeof item.content === "string")) {
          setMessages(history);
        }
      } catch {
        localStorage.removeItem(`school-chat-${id}`);
      }
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    function openChat() { setOpen(true); }
    window.addEventListener("open-school-chat", openChat);
    return () => window.removeEventListener("open-school-chat", openChat);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    if (sessionId) localStorage.setItem(`school-chat-${sessionId}`, JSON.stringify(messages.slice(-20)));
  }, [messages, sessionId, open]);

  async function send(text: string) {
    if (!text.trim() || loading || !sessionId) return;
    const userMessage = text.trim();
    setMessages((current) => [...current, { role: "user", content: userMessage }]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: userMessage }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Assistant unavailable");
      setMessages((current) => [...current, { role: "assistant", content: result.reply }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: "I’m having trouble connecting. Please try again in a moment, or send an enquiry using the form." }]);
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <>
      {open && (
        <section aria-label="School AI Assistant" className="fixed bottom-24 right-4 z-[70] flex h-[min(620px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,41,74,.24)] sm:bottom-6 sm:right-6">
          <div className="flex items-center justify-between bg-navy px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10"><Bot size={21} className="text-amber" /><span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-navy bg-emerald-400" /></div>
              <div><p className="text-sm font-extrabold">School AI Assistant</p><p className="mt-0.5 text-[11px] text-white/65">Here to help your family</p></div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"><X size={19} /></button>
          </div>
          <div aria-live="polite" aria-relevant="additions text" className="flex-1 space-y-4 overflow-y-auto bg-slate-50/80 p-4">
            <div className="mx-auto w-fit rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-semibold text-slate-400">A quick note: please don’t share sensitive information</div>
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[84%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "rounded-br-md bg-navy text-white" : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"}`}>{renderMessage(message.content)}</p>
              </div>
            ))}
            {loading && <div role="status" className="flex items-center gap-2 text-xs text-slate-400"><LoaderCircle size={14} className="animate-spin" /> Assistant is typing…</div>}
            <div ref={bottomRef} />
          </div>
          {messages.length <= 1 && <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white px-4 py-3">{suggestions.map((item) => <button key={item} onClick={() => void send(item)} className="rounded-full border border-slate-200 px-3 py-2 text-[11px] font-bold text-navy transition hover:border-amber hover:bg-amber/10">{item}</button>)}</div>}
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-slate-100 bg-white p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Your message" placeholder="Ask us anything…" className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber/60" />
            <button disabled={!input.trim() || loading} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber text-navy transition hover:bg-amber-400 disabled:opacity-50"><Send size={17} /></button>
          </form>
        </section>
      )}
      <button onClick={() => setOpen(!open)} aria-label={open ? "Close School AI Assistant" : "Open School AI Assistant"} className="fixed bottom-20 right-4 z-[65] hidden items-center gap-2 rounded-full bg-amber px-4 py-3.5 text-sm font-extrabold text-navy shadow-[0_8px_30px_rgba(245,158,11,.4)] transition hover:-translate-y-1 hover:bg-amber-400 md:flex md:bottom-6 md:right-6 md:px-5">
        {open ? <X size={19} /> : <><MessageCircle size={19} /><span className="hidden sm:inline">Ask our AI</span><Sparkles size={14} /></>}
      </button>
    </>
  );
}
