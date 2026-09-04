"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import Image from "next/image";

export default function CursorFollower() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  
  // Smooth spring physics for the follower
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const glass = target?.closest?.(".glass-panel") as HTMLElement | null;
      if (glass) {
        const rect = glass.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glass.style.setProperty("--mouse-x", `${x}px`);
        glass.style.setProperty("--mouse-y", `${y}px`);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Look for the closest element with the data-hover-image attribute
      const elementWithImage = target?.closest?.('[data-hover-image]') as HTMLElement | null;
      
      if (elementWithImage) {
        const imageSrc = elementWithImage.getAttribute('data-hover-image');
        setHoveredImage(imageSrc);
      } else {
        setHoveredImage(null);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      <AnimatePresence>
        {hoveredImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 5 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute left-0 top-0 w-64 aspect-video rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/20 bg-[#222] flex items-center justify-center"
          >
            {hoveredImage === "placeholder" ? (
              <div className="text-white/40 font-mono text-sm tracking-widest font-bold">
                [ IMAGE PLACEHOLDER ]
              </div>
            ) : (
              <Image 
                src={hoveredImage} 
                alt="Hover Preview" 
                fill 
                className="object-cover" 
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
