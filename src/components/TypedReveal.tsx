"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

interface TypedRevealProps {
  text: string;
  delay?: number;
  speed?: number; // ms per character
  className?: string;
  cursorClassName?: string;
}

export default function TypedReveal({
  text,
  delay = 0,
  speed = 30,
  className = "",
  cursorClassName = "text-cyan-400 font-bold",
}: TypedRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isInView) {
      let timeout: NodeJS.Timeout;
      
      const startTyping = () => {
        setIsTyping(true);
        let i = 0;
        
        const typeChar = () => {
          if (i < text.length) {
            setDisplayedText(text.substring(0, i + 1));
            i++;
            timeout = setTimeout(typeChar, speed + (Math.random() * 20)); // slight random variance for realism
          } else {
            setIsTyping(false);
          }
        };
        
        typeChar();
      };

      if (delay > 0) {
        timeout = setTimeout(startTyping, delay);
      } else {
        startTyping();
      }

      return () => clearTimeout(timeout);
    }
  }, [isInView, text, delay, speed]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`} data-type="text">
      {/* Invisible text to take up the correct layout space ahead of time */}
      <span className="invisible select-none" aria-hidden="true">{text}</span>
      
      {/* The actual typed text overlaid on top */}
      <span className="absolute inset-0 top-0 left-0">
        {displayedText}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className={`inline-block ml-[2px] w-[2px] h-[1em] translate-y-[0.15em] bg-current opacity-80 ${isTyping ? "opacity-100" : ""} ${cursorClassName}`}
          style={{ display: displayedText.length === 0 && !isTyping ? 'none' : 'inline-block' }}
        />
      </span>
    </span>
  );
}
