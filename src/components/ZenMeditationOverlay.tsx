"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ZenMeditationOverlay() {
  const [isIdle, setIsIdle] = useState(false);
  const [awakening, setAwakening] = useState<{ x: number; y: number } | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const IDLE_DELAY_MS = 7000;

    const resetTimer = (e?: Event) => {
      if (isIdle) {
        // Trigger awakening ripple from cursor/touch position
        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        if (e && "clientX" in e) {
          x = (e as MouseEvent).clientX;
          y = (e as MouseEvent).clientY;
        } else if (e && "touches" in e && (e as TouchEvent).touches.length > 0) {
          x = (e as TouchEvent).touches[0].clientX;
          y = (e as TouchEvent).touches[0].clientY;
        }
        setAwakening({ x, y });
        setTimeout(() => setAwakening(null), 800);
        setIsIdle(false);
      }

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsIdle(true);
      }, IDLE_DELAY_MS);
    };

    window.addEventListener("mousemove", resetTimer, { passive: true });
    window.addEventListener("scroll", resetTimer, { passive: true });
    window.addEventListener("keydown", resetTimer, { passive: true });
    window.addEventListener("touchstart", resetTimer, { passive: true });

    // Initial timer
    timeoutRef.current = setTimeout(() => {
      setIsIdle(true);
    }, IDLE_DELAY_MS);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("scroll", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
    };
  }, [isIdle]);

  return (
    <>
      {/* Zen Meditation Backdrop (虚怀若谷) */}
      <AnimatePresence>
        {isIdle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 z-[150] flex flex-col items-center justify-center bg-black/45 backdrop-blur-[2px]"
            aria-hidden="true"
          >
            {/* Monumental Ethereal Typography (物格知至 · 知行合一) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: [0.98, 1.015, 0.98],
              }}
              transition={{ 
                opacity: { duration: 1.2, ease: "easeOut" },
                y: { duration: 1.2, ease: "easeOut" },
                scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative flex flex-col items-center justify-center select-none text-center px-4"
            >
              {/* Primary Monumental Phrase */}
              <h2 className="text-[clamp(2.5rem,8.5vw,7.5rem)] font-extralight tracking-[0.2em] sm:tracking-[0.3em] text-white/90 leading-[1.05] drop-shadow-[0_0_35px_rgba(255,255,255,0.2)] ml-[0.2em] sm:ml-[0.3em]">
                物格知至
              </h2>

              {/* Philosophical Culmination */}
              <h3 
                className="text-[clamp(2.5rem,8.5vw,7.5rem)] font-thin tracking-[0.2em] sm:tracking-[0.3em] text-transparent leading-[1.05] mt-1 sm:mt-3 ml-[0.2em] sm:ml-[0.3em]"
                style={{
                  WebkitTextStroke: "1px rgba(255, 255, 255, 0.4)",
                  textShadow: "0 0 40px rgba(255, 255, 255, 0.15)"
                }}
              >
                知行合一
              </h3>

              {/* Editorial Monospace Annotation */}
              <div className="mt-8 sm:mt-12 flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-6 sm:w-10 bg-white/20" />
                  <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.5em] text-white/45 uppercase ml-[0.35em]">
                    TRUE INVESTIGATION LEADS TO ACTION
                  </span>
                  <span className="h-[1px] w-6 sm:w-10 bg-white/20" />
                </div>
                <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.3em] text-white/25 uppercase mt-1">
                  // MOVE POINTER TO AWAKEN
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Awakening Ripple Effect (格物致知) */}
      <AnimatePresence>
        {awakening && (
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              left: awakening.x,
              top: awakening.y,
              transform: "translate(-50%, -50%)",
            }}
            className="pointer-events-none fixed z-[160] h-32 w-32 rounded-full border border-white/60 shadow-[0_0_30px_rgba(255,255,255,0.6)]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
