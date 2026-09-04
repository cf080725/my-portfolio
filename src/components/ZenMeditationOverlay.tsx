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
            {/* Pulsing Ethereal Core */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.08)]"
            >
              <div className="h-2 w-2 rounded-full bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
              <div className="absolute inset-2 rounded-full border border-dashed border-white/15 animate-spin [animation-duration:30s]" />
            </motion.div>

            {/* Subtle Poetic Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-6 flex flex-col items-center gap-2 text-center"
            >
              <span className="font-mono text-[10px] tracking-[0.45em] text-white/50">
                静水流深 · 虚怀若谷
              </span>
              <span className="font-mono text-[8px] tracking-[0.25em] text-white/25">
                // MOVE CURSOR TO AWAKEN
              </span>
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
