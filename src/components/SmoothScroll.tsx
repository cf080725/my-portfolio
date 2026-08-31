"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    const handlePreloaderChange = (event: Event) => {
      const { active } = (event as CustomEvent<{ active: boolean }>).detail;
      if (active) {
        lenis.stop();
        return;
      }

      lenis.start();
      lenis.resize();
    };

    window.addEventListener("portfolio:preloader-change", handlePreloaderChange);

    if (document.documentElement.classList.contains("is-preloading")) {
      lenis.stop();
    }

    return () => {
      window.removeEventListener("portfolio:preloader-change", handlePreloaderChange);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
