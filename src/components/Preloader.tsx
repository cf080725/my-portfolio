"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const { progress } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [fakeProgress, setFakeProgress] = useState(0);

  useEffect(() => {
    // Fake progress to ensure it always completes in ~1.5s even if no assets
    const interval = setInterval(() => {
      setFakeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2; // +2% every 30ms = ~1.5 seconds to 100%
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Smoothly animate the display progress to match the actual progress (or fake progress)
    let animationFrameId: number;
    
    const updateProgress = () => {
      setDisplayProgress((prev) => {
        const actualTarget = Math.max(progress, fakeProgress);
        // Interpolate towards actualTarget
        const diff = actualTarget - prev;
        const speed = 0.1; // adjust for smoothing speed
        const next = prev + diff * speed;
        
        if (Math.abs(actualTarget - next) < 0.1) {
          return actualTarget;
        }
        return next;
      });
      animationFrameId = requestAnimationFrame(updateProgress);
    };
    
    animationFrameId = requestAnimationFrame(updateProgress);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [progress]);

  useEffect(() => {
    // When actual progress (or fake progress) hits 100 and display progress catches up closely
    if (Math.max(progress, fakeProgress) === 100 && displayProgress >= 99.9) {
      // Add a slight delay before hiding the preloader to let the user see 100%
      const timeout = setTimeout(() => {
        setIsLoaded(true);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, fakeProgress, displayProgress]);

  // Fallback: Show a "Click to enter" button if loading takes longer than 8 seconds
  const [showFallbackButton, setShowFallbackButton] = useState(false);
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      setShowFallbackButton(true);
    }, 8000);
    return () => clearTimeout(fallbackTimeout);
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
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
              Loading Experience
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

          {/* Fallback Button for slow networks */}
          <AnimatePresence>
            {showFallbackButton && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsLoaded(true)}
                className="absolute bottom-10 text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase border border-white/20 px-6 py-2 rounded-full transition-colors active:bg-white/10 pointer-events-auto"
              >
                Enter Anyway (Slow Network)
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
