"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IMAGES_TO_PRELOAD = [
  "/sunrise_realistic.png",
  "/noon_realistic.png",
  "/sunset_realistic.png",
  "/coding.png",
  "/visual_reconstruction.png",
  "/Snipaste_2026-08-12_20-30-26.png",
  "/Snipaste_2026-08-12_20-35-35.png"
];

export default function Preloader() {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Only show preloader on mobile
    if (window.innerWidth >= 768) {
      setIsLoaded(true);
      return;
    }
    setIsMobile(true);

    let loadedCount = 0;
    const totalImages = IMAGES_TO_PRELOAD.length + 1;
    let actualProgress = 0;

    const updateProgress = () => {
      actualProgress = Math.floor((loadedCount / totalImages) * 100);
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

    // Also preload the HDR environment map
    fetch("/environment.hdr").then(() => {
      // Treat HDR as 2 assets worth of weight for loading progress, or just 1.
      // We need to increase totalImages by 1.
    }).catch(() => {}).finally(() => {
      loadedCount++;
      updateProgress();
    });

    // Smoothly animate the display progress to match the actual progress
    let animationFrameId: number;
    
    const animateDisplayProgress = () => {
      setDisplayProgress((prev) => {
        const diff = actualProgress - prev;
        const speed = 0.1; // adjust for smoothing speed
        const next = prev + diff * speed;
        
        if (Math.abs(actualProgress - next) < 0.1) {
          if (actualProgress === 100 && prev >= 99.9) {
            // When fully loaded
            setTimeout(() => setIsLoaded(true), 500);
          }
          return actualProgress;
        }
        return next;
      });
      animationFrameId = requestAnimationFrame(animateDisplayProgress);
    };
    
    animationFrameId = requestAnimationFrame(animateDisplayProgress);
    
    // Fallback: Show a "Click to enter" button if loading takes longer than 8 seconds
    const fallbackTimeout = setTimeout(() => {
      setIsLoaded(true);
    }, 8000);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  if (!isMobile) return null;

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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
