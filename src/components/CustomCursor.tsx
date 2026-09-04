"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [hoverType, setHoverType] = useState<string | null>(null);
  const [isTypingText, setIsTypingText] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-type="text"]')) {
        setIsTypingText(true);
      } else {
        setIsTypingText(false);
      }

      // Contextual micro-labels based on hovered element
      const projectEl = target.closest('[data-hover-image]') || target.closest('.project-card') || target.closest('.deck-card');
      const buttonEl = target.tagName.toLowerCase() === "button" || target.closest("button");
      const linkEl = target.tagName.toLowerCase() === "a" || target.closest("a");
      const glassEl = target.classList.contains("glass-panel") || target.closest(".glass-panel");
      const hoverableEl = target.classList.contains("hoverable") || target.closest(".hoverable");

      if (projectEl) {
        setHoverType("EXPLORE");
      } else if (buttonEl) {
        setHoverType("CLICK");
      } else if (linkEl) {
        setHoverType("VIEW");
      } else if (glassEl || hoverableEl) {
        setHoverType("FOCUS");
      } else {
        setHoverType(null);
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const isHovering = Boolean(hoverType);
  const currentDiameter = isHovering ? 76 : 52;

  return (
    <>
      {/* 1. Pure Minimalist Light Core (No Crosshair) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        animate={{
          x: mousePosition.x - (isTypingText ? 1 : 3),
          y: mousePosition.y - (isTypingText ? 12 : 3),
          width: isTypingText ? 2 : 6,
          height: isTypingText ? 24 : 6,
          borderRadius: isTypingText ? 1 : 9999,
          opacity: 1,
          scale: isMouseDown ? 0.8 : (isHovering ? 0.5 : 1),
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.1 }}
      >
        <div className="h-full w-full rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
      </motion.div>

      {/* 2. Ethereal Circular Dewdrop Lens (Permanent Perfect Circle, Ultra-fine 1px Border) */}
      {!isTypingText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[99998] flex items-center justify-center mix-blend-difference"
          animate={{
            x: mousePosition.x - currentDiameter / 2,
            y: mousePosition.y - currentDiameter / 2,
            width: currentDiameter,
            height: currentDiameter,
            scale: isMouseDown ? 0.9 : 1,
            backgroundColor: isHovering
              ? "rgba(255, 255, 255, 0.95)"
              : "rgba(255, 255, 255, 0.03)",
            borderWidth: isHovering ? "0px" : "1px",
            borderColor: "rgba(255, 255, 255, 0.35)",
            boxShadow: isHovering
              ? "0 0 24px rgba(255, 255, 255, 0.7), inset 0 0 10px rgba(0, 0, 0, 0.25)"
              : "0 0 16px rgba(255, 255, 255, 0.06)",
          }}
          transition={{
            type: "spring",
            stiffness: isHovering ? 280 : 200,
            damping: isHovering ? 25 : 20,
            mass: 0.35,
          }}
          style={{
            borderRadius: "9999px",
            backdropFilter: isHovering ? "none" : "blur(2px)",
            WebkitBackdropFilter: isHovering ? "none" : "blur(2px)",
          }}
        >
          {/* Contextual Micro HUD Badge when hovering */}
          <AnimatePresence>
            {isHovering && hoverType && (
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-[9px] font-bold tracking-[0.22em] text-black select-none pointer-events-none"
              >
                {hoverType}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
