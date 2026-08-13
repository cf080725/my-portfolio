"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTypingText, setIsTypingText] = useState(false);

  const [isTouchDevice, setIsTouchDevice] = useState(true); // default true for SSR safety or check in useEffect

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('[data-type="text"]')) {
        setIsTypingText(true);
      } else {
        setIsTypingText(false);
      }

      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("hoverable")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    if (!('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
        window.addEventListener("mousemove", updateMousePosition);
        window.addEventListener("mouseover", handleMouseOver);
    }

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          opacity: isTypingText ? 0 : 1,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 border border-white/50 pointer-events-none z-[9998] mix-blend-difference"
        animate={{
          x: mousePosition.x - (isTypingText ? 2 : (isHovering ? 50 : 20)),
          y: mousePosition.y - (isTypingText ? 12 : (isHovering ? 50 : 20)),
          width: isTypingText ? 4 : (isHovering ? 100 : 40),
          height: isTypingText ? 24 : (isHovering ? 100 : 40),
          backgroundColor: isTypingText ? "rgba(255, 255, 255, 1)" : (isHovering ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0)"),
          borderRadius: isTypingText ? "2px" : "9999px",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      />
    </>
  );
}
