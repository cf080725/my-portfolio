"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
  const [isClickable, setIsClickable] = useState(false);
  const [isOverText, setIsOverText] = useState(false);
  const [isTypingText, setIsTypingText] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const hasInitializedRef = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!hasInitializedRef.current) {
        hasInitializedRef.current = true;
      }
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest('[data-type="text"]') ||
        target.tagName.toLowerCase() === "input" ||
        target.tagName.toLowerCase() === "textarea"
      ) {
        setIsTypingText(true);
      } else {
        setIsTypingText(false);
      }

      // Check if target is truly a clickable link or button
      const clickable = Boolean(
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[data-hover-image]') ||
        target.closest('.deck-card')
      );

      // Check if target is readable text (headings, paragraphs, blockquotes, lists, spans)
      const textReading = !clickable && Boolean(
        target.closest("p, h1, h2, h3, h4, h5, h6, blockquote, li, span")
      );

      setIsClickable(clickable);
      setIsOverText(textReading);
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
  }, []);

  if (!mousePosition || !hasInitializedRef.current) return null;

  // Zen Minimalist Geometry:
  // 1. Over readable text: Outer ring dissolves completely (opacity: 0), leaving only precision core
  // 2. Over clickable link: Outer ring gently opens to 60px with transparent glass fill (NEVER SOLID WHITE)
  // 3. In open space: Outer ring is 52px ethereal dewdrop with micro black hole accretion
  const ringDiameter = isClickable ? 60 : 52;
  const isRingDissolved = isOverText && !isClickable;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden transition-opacity duration-200"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {/* 1. Micro Black Hole Event Horizon & Accretion Halo (Active in open space, dissolves on text/link) */}
      {!isTypingText && (
        <motion.div
          initial={false}
          className="fixed top-0 left-0 pointer-events-none z-[99997]"
          animate={{
            x: mousePosition.x - 12,
            y: mousePosition.y - 12,
            scale: isRingDissolved || isClickable ? 0 : (isMouseDown ? 0.85 : 1),
            opacity: isRingDissolved || isClickable ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 450, damping: 28, mass: 0.15 }}
          style={{ width: 24, height: 24 }}
        >
          {/* Breathing Accretion Photon Halo */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              scale: [1.15, 0.88, 1.15],
              opacity: [0.08, 0.22, 0.08],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(circle, transparent 36%, rgba(255, 255, 255, 0.18) 56%, rgba(255, 255, 255, 0.04) 75%, transparent 92%)",
            }}
          />

          {/* Event Horizon Shadow Void (事件视界微暗晕 12px) */}
          <div
            className="absolute inset-[6px] rounded-full bg-black/80 border border-white/10 shadow-[inset_0_0_4px_rgba(0,0,0,0.95),0_0_6px_rgba(0,0,0,0.7)]"
          />
        </motion.div>
      )}

      {/* 2. Pure Singularity Light Core (Always clean, never blocked) */}
      <motion.div
        initial={false}
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        animate={{
          x: mousePosition.x - (isTypingText ? 1 : 2),
          y: mousePosition.y - (isTypingText ? 12 : 2),
          width: isTypingText ? 2 : 4,
          height: isTypingText ? 24 : 4,
          borderRadius: isTypingText ? 1 : 9999,
          scale: isMouseDown ? 0.8 : (isClickable ? 1.2 : 1),
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.1 }}
      >
        <div className="h-full w-full rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)]" />
      </motion.div>

      {/* 3. Ethereal Circular Dewdrop Lens (Dissolves on text, transparent breathing on links, NEVER SOLID WHITE) */}
      {!isTypingText && (
        <motion.div
          initial={false}
          className="fixed top-0 left-0 pointer-events-none z-[99998] flex items-center justify-center mix-blend-difference"
          animate={{
            x: mousePosition.x - ringDiameter / 2,
            y: mousePosition.y - ringDiameter / 2,
            width: ringDiameter,
            height: ringDiameter,
            scale: isRingDissolved ? 0.4 : (isMouseDown ? 0.9 : 1),
            opacity: isRingDissolved ? 0 : 1,
            backgroundColor: isClickable
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(255, 255, 255, 0.03)",
            borderWidth: "1px",
            borderColor: isClickable
              ? "rgba(255, 255, 255, 0.6)"
              : "rgba(255, 255, 255, 0.35)",
            boxShadow: isClickable
              ? "0 0 20px rgba(255, 255, 255, 0.15), inset 0 0 8px rgba(255, 255, 255, 0.05)"
              : "0 0 16px rgba(255, 255, 255, 0.06)",
          }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 15,
            mass: 0.52,
          }}
          style={{
            borderRadius: "9999px",
            backdropFilter: isRingDissolved ? "none" : "blur(2px)",
            WebkitBackdropFilter: isRingDissolved ? "none" : "blur(2px)",
          }}
        />
      )}
    </div>
  );
}
