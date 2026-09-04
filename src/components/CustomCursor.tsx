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
          opacity: isTypingText || isHovering ? 0 : 1,
          scale: isHovering ? 0 : 1,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        animate={{
          x: mousePosition.x - (isTypingText ? 2 : (isHovering ? 17 : 12)),
          y: mousePosition.y - (isTypingText ? 12 : (isHovering ? 17 : 12)),
          width: isTypingText ? 3 : (isHovering ? 34 : 24),
          height: isTypingText ? 24 : (isHovering ? 34 : 24),
          backgroundColor: isTypingText
            ? "rgba(255, 255, 255, 1)"
            : (isHovering ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0)"),
          borderWidth: isTypingText ? "0px" : "1px",
          borderColor: isHovering ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.45)",
          borderStyle: "solid",
          borderRadius: isTypingText ? "2px" : "9999px",
          boxShadow: isHovering 
            ? "0 0 16px rgba(255, 255, 255, 0.5), inset 0 0 6px rgba(0, 0, 0, 0.25)" 
            : "0 0 0px rgba(0, 0, 0, 0)",
        }}
        transition={{ type: "spring", stiffness: 175, damping: 16, mass: 0.45 }}
      />
    </>
  );
}
