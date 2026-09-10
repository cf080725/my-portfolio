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
        if (!document.documentElement.classList.contains("is-preloading")) setIsIdle(true);
      }, IDLE_DELAY_MS);
    };

    window.addEventListener("mousemove", resetTimer, { passive: true });
    window.addEventListener("scroll", resetTimer, { passive: true });
    window.addEventListener("keydown", resetTimer, { passive: true });
    window.addEventListener("touchstart", resetTimer, { passive: true });
    window.addEventListener("portfolio:preloader-change", resetTimer);

    // Initial timer
    timeoutRef.current = setTimeout(() => {
      if (!document.documentElement.classList.contains("is-preloading")) setIsIdle(true);
    }, IDLE_DELAY_MS);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("scroll", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
      window.removeEventListener("portfolio:preloader-change", resetTimer);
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
            {/* Monumental Ethereal Typography: 东方艺术馆式 · 错落竖排碑帖 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: [0.985, 1.012, 0.985],
              }}
              transition={{ 
                opacity: { duration: 1.4, ease: "easeOut" },
                y: { duration: 1.4, ease: "easeOut" },
                scale: { duration: 9, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative flex flex-col items-center justify-center select-none px-6"
            >
              {/* Vertical Calligraphic Columns (从右至左阅读，错落跌宕) */}
              <div className="flex flex-row items-start justify-center gap-12 sm:gap-20">
                {/* Left Column: 知行合一 (从/虚 - 位置整体下沉 40px，透明度 45%，墨色空灵) */}
                <div 
                  className="[writing-mode:vertical-rl] [text-orientation:upright] text-[clamp(2.4rem,5.2vw,4.4rem)] font-thin tracking-[0.45em] sm:tracking-[0.6em] text-white/45 leading-none pt-12 sm:pt-16 drop-shadow-[0_0_25px_rgba(255,255,255,0.12)]"
                >
                  知行合一
                </div>

                {/* Right Column: 物格知至 (主/实 - 高位挺立，极细白 90%，温润透光) */}
                <h2 
                  className="[writing-mode:vertical-rl] [text-orientation:upright] text-[clamp(2.8rem,6.2vw,5.2rem)] font-extralight tracking-[0.45em] sm:tracking-[0.6em] text-white/90 leading-none drop-shadow-[0_0_40px_rgba(255,255,255,0.25)]"
                >
                  物格知至
                </h2>
              </div>

              {/* Editorial Monospace Annotation (当代极简展签) */}
              <div className="mt-14 sm:mt-20 flex flex-col items-center gap-3">
                <div className="flex items-center gap-3.5">
                  <span className="h-[1px] w-8 sm:w-12 bg-white/20" />
                  <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.45em] text-white/45 uppercase ml-[0.35em]">
                    INVESTIGATE PHENOMENA · UNIFY KNOWLEDGE & ACTION
                  </span>
                  <span className="h-[1px] w-8 sm:w-12 bg-white/20" />
                </div>
                <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.3em] text-white/25 uppercase">
                  {"// MOVE POINTER TO AWAKEN"}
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
