"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const IMAGES_TO_PRELOAD = [
  "/sunrise_realistic.png"
];

export default function Preloader() {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const { progress: r3fProgress, active: r3fActive } = useProgress();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;

    if (isLoaded) {
      root.classList.remove("is-preloading");
      window.dispatchEvent(new CustomEvent("portfolio:preloader-change", {
        detail: { active: false },
      }));
      return;
    }

    root.classList.add("is-preloading");
    window.dispatchEvent(new CustomEvent("portfolio:preloader-change", {
      detail: { active: true },
    }));

    const dismissOnScrollIntent = (event: WheelEvent | TouchEvent) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      setIsLoaded(true);
    };

    window.addEventListener("wheel", dismissOnScrollIntent, { passive: false, capture: true });
    window.addEventListener("touchmove", dismissOnScrollIntent, { passive: false, capture: true });

    return () => {
      root.classList.remove("is-preloading");
      window.removeEventListener("wheel", dismissOnScrollIntent, { capture: true });
      window.removeEventListener("touchmove", dismissOnScrollIntent, { capture: true });
    };
  }, [isLoaded]);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = IMAGES_TO_PRELOAD.length;
    let actualProgress = 0;

    const updateProgress = () => {
      const imageProgress = (loadedCount / totalImages) * 100;
      const r3fPercent = r3fActive ? r3fProgress : 100;
      actualProgress = Math.floor(imageProgress * 0.5 + r3fPercent * 0.5);
      
      // If all images loaded and r3f not active, force 100
      if (loadedCount >= totalImages && !r3fActive) {
        actualProgress = 100;
      }
    };

    // Preload images manually
    IMAGES_TO_PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        updateProgress();
      };
      img.onerror = () => {
        loadedCount++;
        updateProgress();
      };
    });

    updateProgress();

    // Smoothly animate the display progress to match the actual progress
    let animationFrameId: number;
    
    const animateDisplayProgress = () => {
      setDisplayProgress((prev) => {
        const diff = actualProgress - prev;
        const speed = 0.15;
        const next = prev + diff * speed;
        
        if (Math.abs(actualProgress - next) < 0.2) {
          if (actualProgress === 100 && prev >= 99) {
            setTimeout(() => setIsLoaded(true), 300);
          }
          return actualProgress;
        }
        return next;
      });
      animationFrameId = requestAnimationFrame(animateDisplayProgress);
    };
    
    animationFrameId = requestAnimationFrame(animateDisplayProgress);
    
    // Safety fallback: dismiss preloader on slow mobile networks
    const fallbackTimeout = setTimeout(() => {
      setIsLoaded(true);
    }, 2400);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(fallbackTimeout);
    };
  }, [r3fProgress, r3fActive]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0a] text-white"
        >
          {/* Main Percentage Display */}
          <div className="relative flex flex-col items-center">
            <motion.div 
              className="text-[clamp(4rem,10vw,8rem)] font-thin tracking-tighter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {Math.min(100, Math.floor(displayProgress))}%
            </motion.div>
            
            <motion.div 
              className="text-white/40 text-sm tracking-[0.3em] font-light mt-4 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Loading Assets
            </motion.div>
          </div>

          {/* Minimalist Progress Line */}
          <div className="absolute bottom-24 w-full max-w-md px-12">
            <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-white/80"
                style={{ width: `${displayProgress}%` }}
                layout
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            className="absolute bottom-8 right-8 border border-white/20 px-3 py-2 font-mono text-[10px] tracking-[0.2em] text-white/45 transition-colors hover:border-white/60 hover:text-white"
          >
            SKIP INTRO
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
