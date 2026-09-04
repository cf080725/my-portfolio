"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [velocity, setVelocity] = useState({ speed: 0, angle: 0 });
  const [hoverType, setHoverType] = useState<string | null>(null);
  const [isTypingText, setIsTypingText] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const lastPosRef = useRef({ x: -100, y: -100, time: 0 });
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const last = lastPosRef.current;
      const dt = Math.max(now - last.time, 16);
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      
      const distance = Math.hypot(dx, dy);
      const speed = Math.min(distance / (dt / 16), 18);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

      lastPosRef.current = { x: e.clientX, y: e.clientY, time: now };

      setMousePosition({ x: e.clientX, y: e.clientY });
      setVelocity({ speed, angle });
      if (!isVisible) setIsVisible(true);

      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setVelocity({ speed: 0, angle: 0 });
      }, 100);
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
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const isHovering = Boolean(hoverType);
  const stretchFactor = Math.min(velocity.speed * 0.045, 0.45);
  const currentDiameter = isHovering ? 92 : 64;

  return (
    <>
      {/* 1. Precision Quantum Laser Core */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        animate={{
          x: mousePosition.x - (isTypingText ? 2 : 5),
          y: mousePosition.y - (isTypingText ? 16 : 5),
          width: isTypingText ? 4 : 10,
          height: isTypingText ? 32 : 10,
          borderRadius: isTypingText ? 2 : 9999,
          opacity: 1,
          scale: isMouseDown ? 0.75 : (isHovering ? 0.4 : 1),
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28, mass: 0.15 }}
      >
        <div className="relative h-full w-full rounded-full bg-white shadow-[0_0_12px_#ffffff,0_0_24px_rgba(255,255,255,0.9)]">
          {/* Micro precision crosshair ticks when idle */}
          {!isHovering && !isTypingText && (
            <>
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-[1px] h-1 bg-white/70" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[1px] h-1 bg-white/70" />
              <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-[1px] w-1 bg-white/70" />
              <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-[1px] w-1 bg-white/70" />
            </>
          )}
        </div>
      </motion.div>

      {/* 2. Fluid Squash & Stretch Celestial Follower Lens */}
      {!isTypingText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[99998] flex items-center justify-center mix-blend-difference"
          animate={{
            x: mousePosition.x - currentDiameter / 2,
            y: mousePosition.y - currentDiameter / 2,
            width: currentDiameter,
            height: currentDiameter,
            rotate: isHovering ? 0 : velocity.angle,
            scaleX: isHovering ? (isMouseDown ? 0.92 : 1) : 1 + stretchFactor,
            scaleY: isHovering ? (isMouseDown ? 0.92 : 1) : 1 - stretchFactor * 0.45,
            backgroundColor: isHovering
              ? "rgba(255, 255, 255, 0.96)"
              : "rgba(255, 255, 255, 0.08)",
            borderWidth: isHovering ? "0px" : "1.5px",
            borderColor: "rgba(255, 255, 255, 0.85)",
            boxShadow: isHovering
              ? "0 0 32px rgba(255, 255, 255, 0.8), inset 0 0 16px rgba(0, 0, 0, 0.35)"
              : "0 0 24px rgba(255, 255, 255, 0.2), inset 0 0 12px rgba(255, 255, 255, 0.08)",
          }}
          transition={{
            type: "spring",
            stiffness: isHovering ? 260 : 190,
            damping: isHovering ? 24 : 18,
            mass: 0.35,
          }}
          style={{
            borderRadius: "9999px",
            backdropFilter: isHovering ? "none" : "blur(1px)",
            WebkitBackdropFilter: isHovering ? "none" : "blur(1px)",
          }}
        >
          {/* Concentric Subtle Orbit Line inside follower when normal */}
          {!isHovering && (
            <div className="absolute inset-2 rounded-full border border-dashed border-white/20 animate-spin [animation-duration:24s]" />
          )}

          {/* Contextual Micro HUD Badge when hovering */}
          <AnimatePresence>
            {isHovering && hoverType && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-[9px] font-bold tracking-[0.25em] text-black select-none pointer-events-none"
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
