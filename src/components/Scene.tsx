"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Scene() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#030303] overflow-hidden flex items-center justify-center">
      
      {/* SVG Filter for Liquid Effect on the Text */}
      <svg className="hidden">
        <defs>
          <filter id="liquidText">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.015" 
              numOctaves="3" 
              result="noise"
            >
              <animate attributeName="baseFrequency" values="0.015;0.02;0.015" dur="10s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              scale="20" 
              xChannelSelector="R" 
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* 3D Tilted, Hollow, Liquid Background Text */}
      <motion.div 
        className="absolute font-black tracking-[0.1em] whitespace-nowrap select-none opacity-40 mix-blend-screen"
        style={{
          fontSize: "25vw",
          color: "transparent",
          WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)",
          filter: "url(#liquidText) drop-shadow(0 0 15px rgba(255,255,255,0.15))",
          transformStyle: "preserve-3d",
        }}
        animate={{
          x: -mousePos.x,
          y: -mousePos.y,
          rotateX: 15,
          rotateY: -15,
          rotateZ: -5,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        A E T H E R
      </motion.div>
    </div>
  );
}
