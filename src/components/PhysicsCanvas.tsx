"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

import { setHasEntered } from "@/lib/store";
import { markAssetReady } from "@/lib/preload";
import { useViewportWidth } from "@/lib/useViewportWidth";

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
  <div className="flex flex-col items-center justify-center w-full h-full space-y-3 sm:space-y-4 select-none px-4">
    {WORDS.map((word, i) => (
      <h1 
        key={i} 
        className="text-[clamp(1.15rem,6.8vw,5.5rem)] font-black tracking-[0.08em] sm:tracking-[0.15em] uppercase leading-none m-0 text-center whitespace-nowrap"
      >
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
      className="pointer-events-auto relative w-[85vw] max-w-[340px] sm:w-[400px] h-[100px] sm:h-[200px] flex items-center justify-center group z-50 touch-manipulation"
    >
      <span 
        ref={textRef}
        className="relative flex flex-col items-center transition-transform duration-700 ease-out"
      >
        {/* Text with Pulsing Dot and Arrow */}
        <span className="flex items-center text-white/60 group-hover:text-white font-light tracking-[0.35em] sm:tracking-[0.5em] uppercase text-[13px] sm:text-[15px] transition-colors duration-500 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0)] group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] ml-[0.35em]">
          
          {/* Ethereal Pulsing Dot */}
          <span className="relative flex h-[7px] w-[7px] sm:h-[8px] sm:w-[8px] mr-3 sm:mr-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50"></span>
            <span className="relative inline-flex rounded-full h-full w-full bg-white/70 group-hover:bg-white transition-colors duration-500"></span>
          </span>

          OPEN RESUME

          {/* Elegant Arrow that slides on hover */}
          <span className="ml-2.5 sm:ml-3 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2">
            →
          </span>
        </span>
        
        {/* Exquisite Light Blade Underline */}
        <div className="absolute -bottom-3 sm:-bottom-4 w-12 sm:w-0 h-[1px] bg-white/40 group-hover:bg-white transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-[120%]" />
        
        {/* Ethereal breathing glow */}
        <div className="absolute inset-0 bg-white/5 group-hover:bg-white/15 blur-[25px] transition-all duration-700 rounded-full scale-75 group-hover:scale-150 pointer-events-none" />
      </span>
    </Link>
  );
};

export default function PhysicsCanvas() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= 768;
  const isReady = viewportWidth > 0;

  useEffect(() => {

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;
    let isUserInteracting = false;
    let lastInteractionTime = Date.now();

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isUserInteracting = true;
      lastInteractionTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        isUserInteracting = true;
        lastInteractionTime = Date.now();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        isUserInteracting = true;
        lastInteractionTime = Date.now();
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    let animationFrameId: number;
    let clock = 0;
    let paintedFrames = 0;

    const render = () => {
      clock += 0.02;
      // Allow fonts and the first spotlight paints to finish behind the loader.
      if (document.fonts.status === "loaded" && ++paintedFrames === 3) {
        markAssetReady("spotlight");
      }

      // Ambient wandering flashlight when idle
      const timeSinceInteraction = Date.now() - lastInteractionTime;
      if (!isUserInteracting || timeSinceInteraction > 2500) {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const rx = window.innerWidth * 0.25;
        const ry = window.innerHeight * 0.2;
        targetX = cx + Math.sin(clock * 0.8) * rx + Math.cos(clock * 1.3) * (rx * 0.3);
        targetY = cy + Math.cos(clock * 0.6) * ry + Math.sin(clock * 1.1) * (ry * 0.3);
      }

      // Smooth liquid lag interpolation
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const radius = window.innerWidth < 768 ? 130 : 260;

      if (spotlightRef.current) {
        // Hardware-accelerated clipPath supported universally on iOS/Android/Chrome
        const clipVal = `circle(${radius}px at ${currentX}px ${currentY}px)`;
        spotlightRef.current.style.clipPath = clipVal;
        spotlightRef.current.style.setProperty("-webkit-clip-path", clipVal);
      }
      
      if (orbRef.current) {
        const orbSize = window.innerWidth < 768 ? 200 : 340;
        orbRef.current.style.transform = `translate3d(${currentX - orbSize / 2}px, ${currentY - orbSize / 2}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#030303] select-none">
      {/* Keep refraction on touch screens with a lighter noise filter. */}
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <filter id="liquid-distortion" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.015 0.01" numOctaves={isDesktop ? 3 : 1} result="noise" />
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.5" in="noise" result="coloredNoise" />
              <feDisplacementMap in="SourceGraphic" in2="coloredNoise" scale={isDesktop ? 25 : 18} xChannelSelector="R" yChannelSelector="G" result="displaced" />
              <feGaussianBlur in="displaced" stdDeviation="1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="displaced" />
              </feMerge>
            </filter>
          </defs>
        </svg>

      {/* Layer 1: Base Dark Abyss Typography (Faint silhouette) */}
      <div className="absolute inset-0 z-0 text-white/[0.04] pointer-events-none flex items-center justify-center">
        <Typography />
      </div>

      {/* Layer 2: Flashlight Illuminated Spotlight Typography */}
      <div 
        ref={spotlightRef}
        className="absolute inset-0 z-10 text-white pointer-events-none flex items-center justify-center transition-opacity duration-700"
        style={{
          opacity: isReady ? 1 : 0,
          filter: "url(#liquid-distortion) drop-shadow(0 0 10px rgba(255,255,255,0.3))",
          willChange: "clip-path"
        }}
      >
        <Typography />
      </div>

      {/* Layer 3: Glass Orb Specular Flashlight Halo */}
      <div 
        ref={orbRef}
        className="absolute top-0 left-0 z-20 rounded-full pointer-events-none transition-opacity duration-700"
        style={{
          width: isDesktop ? 340 : 200,
          height: isDesktop ? 340 : 200,
          opacity: isReady ? 1 : 0,
          background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)",
          boxShadow: "inset 0 0 25px rgba(255,255,255,0.05), inset 10px 10px 30px rgba(255,255,255,0.1), 0 0 50px rgba(255,255,255,0.08)",
          mixBlendMode: "screen",
          willChange: "transform"
        }}
      />

      <div className="pointer-events-none absolute bottom-5 left-4 z-50 max-w-[70vw] font-mono lg:left-28">
        <div className="text-[9px] tracking-[0.28em] text-white/35">INTERACTION GUIDE</div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] tracking-[0.16em] text-white/65">
          <span>DRAG LIGHT</span><span>HOLD TO FOCUS</span><span>TAP TO ENTER</span>
        </div>
      </div>

      <div className="pointer-events-none absolute right-4 top-20 z-50 hidden text-right font-mono sm:block lg:right-8">
        <div className="text-[9px] tracking-[0.28em] text-white/30">LIVE SYSTEM</div>
        <div className="mt-3 flex flex-col gap-1 text-[9px] tracking-[0.2em] text-white/55">
          <span>WEBGL / ACTIVE</span>
          <span>PHYSICS / READY</span>
          <span>INPUT / {isDesktop ? "POINTER" : "TOUCH"}</span>
        </div>
      </div>
      {/* Layer 4: Cinematic Noise Overlay (Desktop) */}
      <div 
        className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay z-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Center CTA Button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-50 px-4">
        <h2 className="text-white font-light tracking-[0.5em] sm:tracking-[1em] text-[10px] sm:text-xs mb-3 sm:mb-4 opacity-30 ml-[0.5em] sm:ml-[1em] mix-blend-difference text-center">
          ENTER THE ABYSS
        </h2>
        <MagneticButton />
        <Link
          href="/resume#projects"
          onClick={() => setHasEntered(true)}
          className="pointer-events-auto mt-1 border-b border-white/15 pb-1 font-mono text-[9px] tracking-[0.24em] text-white/45 transition-colors hover:border-white/60 hover:text-white sm:text-[10px]"
        >
          VIEW PROJECTS
        </Link>
      </div>
    </div>
  );
}
