"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { getPreloadSnapshot, getServerPreloadSnapshot, startPreloading, subscribePreload } from "@/lib/preload";

export default function Preloader() {
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();
  const progress = useSyncExternalStore(subscribePreload, getPreloadSnapshot, getServerPreloadSnapshot);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    router.prefetch("/resume/");
    startPreloading();
  }, [router]);

  useEffect(() => {
    if (!progress.complete) return;
    const timeout = window.setTimeout(() => setIsLoaded(true), 300);
    return () => window.clearTimeout(timeout);
  }, [progress.complete]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("is-preloading", !isLoaded);
    window.dispatchEvent(new CustomEvent("portfolio:preloader-change", {
      detail: { active: !isLoaded },
    }));
    return () => {
      root.classList.remove("is-preloading");
      window.dispatchEvent(new CustomEvent("portfolio:preloader-change", {
        detail: { active: false },
      }));
    };
  }, [isLoaded]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex touch-none flex-col items-center justify-center bg-[#0a0a0a] px-6 text-white"
        >
          <div role="progressbar" aria-label="作品集资源准备" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress.percent} className="text-[clamp(4rem,10vw,8rem)] font-thin tracking-tighter">
            {progress.percent}%
          </div>
          <div className="mt-4 text-sm font-light uppercase tracking-[0.3em] text-white/40">Preparing your experience</div>
          <p aria-live="polite" className="mt-6 max-w-sm text-center text-xs leading-6 tracking-widest text-white/60">
            {progress.complete ? "全部就绪，即将进入" : progress.failed.length > 0
              ? "部分资源暂未就绪，可以重试或先进入"
              : `正在准备：${progress.pending}`}
          </p>
          <p className="mt-2 text-[11px] text-white/30">{progress.ready} / {progress.total} 项已就绪</p>
          {progress.failed.length > 0 && (
            <button type="button" onClick={() => window.location.reload()} className="mt-5 border border-white/30 px-4 py-2 text-xs text-white/70">重新加载</button>
          )}
          <div className="absolute bottom-28 h-px w-[min(80vw,400px)] overflow-hidden bg-white/10">
            <motion.div className="h-full bg-white/80" initial={{ width: "0%" }} animate={{ width: `${progress.percent}%` }} transition={{ duration: 0.3 }} />
          </div>
          <button type="button" onClick={() => setIsLoaded(true)} className="absolute bottom-8 right-6 border border-white/20 px-3 py-2 text-[11px] tracking-widest text-white/45 transition-colors hover:border-white/60 hover:text-white">
            先进入，后台继续加载
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
