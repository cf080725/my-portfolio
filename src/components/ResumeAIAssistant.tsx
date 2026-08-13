"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";

const CFLogo = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Geometric C */}
    <path 
      d="M 45 25 L 25 25 L 10 50 L 25 75 L 45 75" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="square" 
      strokeLinejoin="bevel" 
    />
    {/* Geometric F */}
    <path 
      d="M 50 75 L 75 25 L 95 25 M 65 45 L 85 45" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="square" 
      strokeLinejoin="bevel" 
    />
    {/* Decorative Tech Accents */}
    <rect x="15" y="10" width="10" height="4" fill="currentColor" opacity="0.5" />
    <rect x="75" y="85" width="10" height="4" fill="currentColor" opacity="0.5" />
  </svg>
);

export default function ResumeAIAssistant() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [assistantMessage, setAssistantMessage] = useState("");
  const [isInputOpen, setIsInputOpen] = useState(false);

  const isTypingOrHasResponse = isLoading || !!assistantMessage;

  // Dismiss the overlay by clearing the chat history
  const dismissOverlay = useCallback(() => {
    if (!isLoading) {
      setAssistantMessage("");
    }
  }, [isLoading]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissOverlay();
        setIsInputOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissOverlay]);

  const submitChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const query = input.trim();
    setInput("");
    setAssistantMessage("");
    setIsInputOpen(false); // Hide input bar when submitting
    setIsLoading(true);
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: query }] })
      });
      
      if (!res.body) throw new Error('No response body');
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let text = "";
      
      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          text += decoder.decode(value, { stream: true });
          setAssistantMessage(text);
        }
      }
    } catch(err) {
      console.error("Chat error:", err);
      setAssistantMessage("Connection disrupted. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating AI Assistant Button */}
      <AnimatePresence>
        {!isInputOpen && !isTypingOrHasResponse && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsInputOpen(true)}
            className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] group flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-2 pr-5 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:bg-white/20 transition-all duration-500 overflow-hidden pointer-events-auto"
          >
            <div className="relative flex items-center justify-center p-2.5 bg-white text-black rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] group-hover:shadow-[0_0_25px_rgba(255,255,255,1)] transition-shadow">
              <CFLogo size={20} className="drop-shadow-md" />
            </div>
            <span className="font-mono text-sm tracking-widest uppercase text-white/90 whitespace-nowrap">
              AI Assistant
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cinematic Voice Overlay */}
      <AnimatePresence>
        {isTypingOrHasResponse && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismissOverlay}
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 md:p-12 cursor-pointer"
            style={{
              background: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.98) 100%)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            {/* Close hint */}
            {!isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5, transition: { delay: 2 } }}
                className="absolute top-12 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest flex items-center gap-2 uppercase font-mono"
              >
                <X size={14} /> Click anywhere or press ESC to dismiss
              </motion.div>
            )}

            <div className="max-w-4xl w-full text-left max-h-[60vh] overflow-y-auto pr-4 pointer-events-auto" style={{ scrollbarWidth: 'thin' }}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[clamp(1.1rem,2vw,1.8rem)] font-mono leading-relaxed tracking-wide text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] whitespace-pre-wrap"
              >
                {assistantMessage || "Synchronizing thought protocol..."}
              </motion.div>
              
              {isLoading && !assistantMessage && (
                <div className="mt-12 flex justify-start gap-3 opacity-60">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_white] animate-pulse" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_white] animate-pulse" style={{ animationDelay: "200ms" }} />
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_white] animate-pulse" style={{ animationDelay: "400ms" }} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Input Bar (Hidden by default, pops up when FAB clicked) */}
      <AnimatePresence>
        {isInputOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 z-[100] w-full max-w-xl px-6 pointer-events-auto"
          >
            <form 
              onSubmit={submitChat}
              className="relative group flex items-center"
            >
              {/* Close Input Button */}
              <button
                type="button"
                onClick={() => setIsInputOpen(false)}
                className="absolute -top-10 right-2 text-white/50 hover:text-white/90 transition-colors p-2 bg-black/40 rounded-full backdrop-blur-md border border-white/10"
              >
                <X size={16} />
              </button>

              {/* Glowing Aura behind input */}
              <div className="absolute inset-0 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors duration-700" />
              
              <div className="relative flex items-center w-full bg-black/80 backdrop-blur-2xl border border-white/20 rounded-full p-2 shadow-[0_0_50px_rgba(0,0,0,0.9)]">
                <div className="pl-4 pr-2 flex items-center justify-center focus:outline-none">
                  <Sparkles size={18} className="text-white/60 group-hover:text-white/100 transition-colors duration-500" />
                </div>
                <input
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask the A.I. Digital Clone..."
                  className="w-full bg-transparent border-none outline-none text-white/90 placeholder-white/40 text-base tracking-wide font-light px-2 py-1"
                />
                <button
                  type="submit"
                  disabled={!(input || "").trim() || isLoading}
                  className="p-3 rounded-full bg-white/20 text-white hover:bg-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] disabled:opacity-50 transition-all duration-300 ml-2 flex items-center justify-center"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
