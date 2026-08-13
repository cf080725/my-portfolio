"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { setHasEntered } from "@/lib/store";

const WORDS = [
  "TRANSCENDENCE",
  "METICULOUS",
  "EQUILIBRIUM",
  "RESONANCE",
  "OBLIVION",
  "VISIONARY",
  "ELEGANCE"
];

const Typography = () => (
  <div className="flex flex-col items-center justify-center w-full h-full space-y-2 lg:space-y-4">
    {WORDS.map((word, i) => (
      <h1 key={i} className="text-[clamp(1.5rem,8vw,6.5rem)] font-black tracking-[0.05em] uppercase leading-none m-0">
        {word}
      </h1>
    ))}
  </div>
);

const MagneticButton = () => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current || !textRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;
    
    textRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (!textRef.current) return;
    textRef.current.style.transform = `translate(0px, 0px)`;
  };

  return (
    <Link
      href="/resume"
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setHasEntered(true)}
      className="pointer-events-auto relative w-[80vw] sm:w-[400px] h-[150px] sm:h-[250px] flex items-center justify-center group z-50"
    >
      <span 
        ref={textRef}
        className="relative flex flex-col items-center transition-transform duration-700 ease-out"
      >
        {/* Text with Pulsing Dot and Arrow */}
        <span className="flex items-center text-white/50 group-hover:text-white font-light tracking-[0.5em] uppercase text-[15px] transition-colors duration-700 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0)] group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] ml-[0.5em]">
          
          {/* Ethereal Pulsing Dot */}
          <span className="relative flex h-[8px] w-[8px] mr-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
            <span className="relative inline-flex rounded-full h-[8px] w-[8px] bg-white/60 group-hover:bg-white transition-colors duration-700"></span>
          </span>

          VIEW PORTFOLIO

          {/* Elegant Arrow that slides on hover */}
          <span className="ml-3 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2">
            →
          </span>
        </span>
        
        {/* Exquisite Light Blade Underline */}
        <div className="absolute -bottom-4 w-0 h-[1px] bg-white transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-[120%]" />
        
        {/* Ethereal breathing glow that expands on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 blur-[20px] transition-all duration-1000 rounded-full scale-50 group-hover:scale-150 pointer-events-none" />
      </span>
    </Link>
  );
};

export default function PhysicsCanvas() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 768);

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    // Touch support for mobile devices
    const handleTouchMove = (e: TouchEvent) => {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    let animationFrameId: number;
    const render = () => {
      // Heavy lerping for liquid cinematic feel
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (spotlightRef.current) {
        if (window.innerWidth < 768) {
          // Mobile: Smaller spotlight, no heavy SVG filter
          spotlightRef.current.style.maskImage = `radial-gradient(circle 150px at ${currentX}px ${currentY}px, black 10%, rgba(0,0,0,0.4) 35%, transparent 75%)`;
          spotlightRef.current.style.webkitMaskImage = `radial-gradient(circle 150px at ${currentX}px ${currentY}px, black 10%, rgba(0,0,0,0.4) 35%, transparent 75%)`;
          spotlightRef.current.style.filter = `drop-shadow(0 0 15px rgba(255,255,255,0.3))`;
        } else {
          // Desktop: Heavy cinematic refraction, larger spotlight
          spotlightRef.current.style.maskImage = `radial-gradient(circle 350px at ${currentX}px ${currentY}px, black 10%, rgba(0,0,0,0.4) 35%, transparent 75%)`;
          spotlightRef.current.style.webkitMaskImage = `radial-gradient(circle 350px at ${currentX}px ${currentY}px, black 10%, rgba(0,0,0,0.4) 35%, transparent 75%)`;
          spotlightRef.current.style.filter = `url(#liquid-distortion) drop-shadow(0 0 15px rgba(255,255,255,0.3))`;
        }
      }
      
      if (orbRef.current) {
        orbRef.current.style.transform = `translate(${currentX - 150}px, ${currentY - 150}px)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen bg-[#030303] overflow-hidden cursor-none selection:bg-white/20">
      {/* SVG Filter for Liquid Glass Refraction (Desktop Only to prevent X5 crash) */}
      {isDesktop && (
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <filter id="liquid-distortion" x="-20%" y="-20%" width="140%" height="140%">
              {/* Base frequency controls the 'waviness' of the glass */}
              <feTurbulence type="fractalNoise" baseFrequency="0.015 0.01" numOctaves="3" result="noise" />
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.5" in="noise" result="coloredNoise" />
              <feDisplacementMap in="SourceGraphic" in2="coloredNoise" scale="35" xChannelSelector="R" yChannelSelector="G" result="displaced" />
              <feGaussianBlur in="displaced" stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="displaced" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      )}

      {/* Layer 1: The Abyss Base Typography (Barely visible) */}
      <div className="absolute inset-0 z-0 text-white/[0.04]">
        <Typography />
      </div>

      {/* Layer 2: Refraction & Spotlight Masked Layer */}
      <div 
        ref={spotlightRef}
        className="absolute inset-0 z-10 text-white pointer-events-none"
        style={{
          willChange: "mask-image" // Optimize performance
        }}
      >
        <Typography />
      </div>

      {/* Layer 3: Glass Orb Specular Highlight (Smooth Lerp Follow) */}
      <div 
        ref={orbRef}
        className="absolute top-0 left-0 z-20 rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.15) 0%, transparent 45%)",
          boxShadow: "inset 0 0 25px rgba(255,255,255,0.03), inset 12px 12px 30px rgba(255,255,255,0.08), 0 0 40px rgba(255,255,255,0.05)",
          mixBlendMode: isDesktop ? "screen" : "normal",
          willChange: "transform"
        }}
      />

      {/* Layer 4: Cinematic Noise Overlay */}
      <div 
        className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay z-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Center CTA - Minimalist & Exquisite */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-50">
        <h2 className="text-white font-light tracking-[1em] text-xs mb-4 opacity-20 ml-[1em] mix-blend-difference">ENTER THE ABYSS</h2>
        <MagneticButton />
      </div>
    </div>
  );
}
