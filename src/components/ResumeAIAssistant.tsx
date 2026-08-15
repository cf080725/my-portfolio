"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Send, Sparkles, X } from "lucide-react";

type AssistantMode = "OPEN" | "PROVE" | "MAKE";
type Evidence = { label: string; href: string; detail: string };
type AssistantResponse = { text: string; mode: AssistantMode; evidence: Evidence[] };
type ChatMessage = { role: "user" | "assistant"; content: string };


const CFLogo = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M45 25H25L10 50l15 25h20" stroke="currentColor" strokeWidth="10" strokeLinecap="square" strokeLinejoin="bevel" />
    <path d="M50 75l25-50h20M65 45h20" stroke="currentColor" strokeWidth="10" strokeLinecap="square" strokeLinejoin="bevel" />
    <rect x="15" y="10" width="10" height="4" fill="currentColor" opacity=".5" />
    <rect x="75" y="85" width="10" height="4" fill="currentColor" opacity=".5" />
  </svg>
);
const prompts = [
  { label: "了解程福", query: "程福真正擅长什么？请用真实作品证明。", mode: "PROVE" },
  { label: "验证作品", query: "这个作品集最值得验证的技术和交互能力是什么？", mode: "PROVE" },
  { label: "自由提问", query: "帮我拆解一个值得做的个人作品集方向。", mode: "OPEN" },
] as const;

export default function ResumeAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AssistantResponse | null>(null);
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [copied, setCopied] = useState(false);

  const close = useCallback(() => {
    if (!isLoading) setIsOpen(false);
  }, [isLoading]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [close]);

  const ask = async (query: string) => {
    const cleanQuery = query.trim();
    if (!cleanQuery || isLoading) return;

    const nextHistory = [...history, { role: "user" as const, content: cleanQuery }];
    setHistory(nextHistory);
    setInput("");
    setResponse(null);
    setIsLoading(true);

    try {
      const result = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextHistory }),
      });
      const payload = (await result.json()) as { text?: string; mode?: AssistantMode; evidence?: Evidence[]; error?: string };
      if (!result.ok) throw new Error(payload.error ?? "The AI service rejected the request.");
      if (!payload.text) throw new Error("The AI service returned an empty response.");

      setResponse({ text: payload.text, mode: payload.mode ?? "OPEN", evidence: payload.evidence ?? [] });
      setHistory([...nextHistory, { role: "assistant", content: payload.text }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "The AI service is temporarily unavailable.";
      setResponse({ text: message, mode: "OPEN", evidence: [] });
    } finally {
      setIsLoading(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void ask(input);
  };

  const copyAnswer = async () => {
    if (!response?.text) return;
    await navigator.clipboard.writeText(response.text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open CF-OS personal intelligence system"
        className="fixed bottom-5 right-5 z-[100] flex items-center gap-3 border border-white/25 bg-[#070707]/90 px-4 py-3 text-left text-white shadow-[0_0_35px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all hover:border-cyan-200/70 hover:bg-white/[0.08] md:bottom-8 md:right-8"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="relative flex h-8 w-8 items-center justify-center border border-white/30 text-cyan-100">
          <CFLogo size={17} />
          <span className="absolute right-0 top-0 h-1.5 w-1.5 bg-cyan-200 shadow-[0_0_8px_rgba(165,243,252,0.9)]" />
        </span>
        <span>
          <span className="block font-mono text-[9px] tracking-[0.25em] text-white/40">CF-OS / ONLINE</span>
          <span className="mt-1 block text-xs tracking-[0.2em] text-white/90">ASK THE FIELD</span>
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[240] bg-black/70 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="CF-OS personal intelligence system"
              className="absolute right-0 top-0 flex h-[100dvh] w-full max-w-[560px] flex-col border-l border-white/15 bg-[#070707] shadow-[-20px_0_80px_rgba(0,0,0,0.55)]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <header className="border-b border-white/10 px-6 pb-5 pt-6 sm:px-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-cyan-100/75"><span className="h-1.5 w-1.5 bg-cyan-200 shadow-[0_0_8px_rgba(165,243,252,0.9)]" /> CF-OS / PERSONAL INTELLIGENCE SYSTEM</div>
                    <h2 className="mt-4 text-2xl font-light tracking-[0.12em] text-white">AETHER FIELD</h2>
                    <p className="mt-2 max-w-[36ch] font-mono text-[10px] leading-relaxed tracking-[0.12em] text-white/40">OPEN WORLD KNOWLEDGE · VERIFIED PERSONAL EVIDENCE · EXECUTABLE OUTPUT</p>
                  </div>
                  <button type="button" onClick={close} aria-label="Close CF-OS" className="border border-white/15 p-2 text-white/55 transition-colors hover:border-white/60 hover:text-white"><X size={17} strokeWidth={1.4} /></button>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[9px] tracking-[0.2em] text-white/35"><span>SESSION / {history.length.toString().padStart(2, "0")}</span><span>LINK / STABLE</span></div>
              </header>

              <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
                {!response && !isLoading && (
                  <div>
                    <div className="mb-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-white/40"><span className="h-px w-8 bg-white/30" /> WHAT DO YOU WANT TO KNOW, VERIFY OR MAKE?</div>
                    <div className="grid gap-3">
                      {prompts.map((prompt, index) => (
                        <button key={prompt.label} type="button" onClick={() => void ask(prompt.query)} className="group flex items-center justify-between border border-white/10 bg-white/[0.02] px-4 py-4 text-left transition-colors hover:border-cyan-100/50 hover:bg-white/[0.06]">
                          <span><span className="mr-4 font-mono text-[10px] text-white/25">0{index + 1}</span><span className="font-mono text-xs tracking-[0.16em] text-white/75 group-hover:text-white">{prompt.label}</span><span className="mt-2 block pl-8 text-xs font-light text-white/40">{prompt.query}</span></span>
                          <ArrowUpRight size={16} className="shrink-0 text-white/30 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-100" />
                        </button>
                      ))}
                    </div>
                    <div className="mt-10 border-y border-white/10 py-5"><div className="font-mono text-[10px] tracking-[0.25em] text-white/35">SYSTEM PRINCIPLE</div><p className="mt-3 text-sm font-light leading-relaxed text-white/65">少说空话，用作品说话。关于程福的判断，会回到真实作品与页面证据。</p></div>
                  </div>
                )}

                {isLoading && (
                  <div className="flex min-h-[260px] flex-col items-center justify-center text-center"><div className="relative flex h-20 w-20 items-center justify-center border border-white/20 text-cyan-100"><CFLogo size={31} /><span className="absolute inset-3 animate-ping border border-cyan-100/30" /></div><div className="mt-7 font-mono text-[10px] tracking-[0.3em] text-white/45">READING THE FIELD</div><div className="mt-3 flex gap-2"><span className="h-1 w-1 animate-pulse bg-white/80" /><span className="h-1 w-1 animate-pulse bg-white/60 [animation-delay:200ms]" /><span className="h-1 w-1 animate-pulse bg-white/40 [animation-delay:400ms]" /></div></div>
                )}

                {response && !isLoading && (
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="font-mono text-[10px] tracking-[0.24em] text-cyan-100/75">MODE / {response.mode}</div><button type="button" onClick={copyAnswer} className="flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-white/40 transition-colors hover:text-white">{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? "COPIED" : "COPY"}</button></div>
                    <p className="mt-7 whitespace-pre-wrap text-[15px] font-light leading-[1.9] text-white/85">{response.text}</p>
                    {response.evidence.length > 0 && <div className="mt-9 border-y border-white/10 py-5"><div className="font-mono text-[10px] tracking-[0.24em] text-white/35">EVIDENCE LOCKED</div><div className="mt-4 flex flex-col gap-2">{response.evidence.map((item, index) => <a key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="group flex items-center justify-between border border-white/10 px-3 py-3 transition-colors hover:border-cyan-100/50 hover:bg-white/[0.05]"><span><span className="mr-3 font-mono text-[9px] text-white/25">0{index + 1}</span><span className="font-mono text-[10px] tracking-[0.14em] text-white/70 group-hover:text-white">{item.label}</span><span className="mt-1 block pl-7 text-[10px] text-white/35">{item.detail}</span></span><ArrowUpRight size={14} className="text-white/30 group-hover:text-cyan-100" /></a>)}</div></div>}
                    <button type="button" onClick={() => setResponse(null)} className="mt-8 border-b border-white/25 pb-1 font-mono text-[10px] tracking-[0.2em] text-white/50 transition-colors hover:border-white hover:text-white">ASK ANOTHER QUESTION</button>
                  </motion.div>
                )}
              </div>

              <div className="border-t border-white/10 p-5 sm:p-7"><form onSubmit={submit} className="flex items-center border border-white/20 bg-white/[0.03] p-1.5 focus-within:border-cyan-100/65"><Sparkles size={16} className="mx-3 shrink-0 text-white/45" /><input autoFocus value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything. Verify something. Make something." className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm font-light tracking-wide text-white outline-none placeholder:text-white/30" /><button type="submit" aria-label="Send question" disabled={!input.trim() || isLoading} className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-black transition-colors hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-30"><Send size={15} /></button></form><div className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-white/30"><span>GENERAL KNOWLEDGE / CF EVIDENCE / OUTPUT</span><span>ESC CLOSE</span></div></div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}