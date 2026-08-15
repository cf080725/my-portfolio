"use client";

import { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

const CYBER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+<>[]{}";

function DecryptText({ text, defaultText }: { text: string, defaultText: string }) {
  const [displayText, setDisplayText] = useState(defaultText);
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isHovered) {
      let iterations = 0;
      const maxIterations = 20; 
      
      interval = setInterval(() => {
        if (iterations >= maxIterations) {
          setDisplayText(text);
          clearInterval(interval);
        } else {
          const scrambled = text.split("").map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations / 1.5) return text[index];
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)];
          }).join("");
          setDisplayText(scrambled);
          iterations++;
        }
      }, 30);
    } else {
      setDisplayText(defaultText);
    }
    return () => clearInterval(interval);
  }, [isHovered, text, defaultText]);

  const handleTrigger = () => {
    setIsHovered(true);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="relative group/item cursor-pointer md:cursor-crosshair py-5 md:py-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden touch-manipulation"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleTrigger}
    >
      {/* Background Hover Glitch */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/0 via-cyan-900/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 z-0"></div>
      
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-16 relative z-10 px-2 md:px-8 w-full">
        <span className="text-white/40 font-mono text-xs md:text-sm tracking-[0.2em] uppercase w-36 md:w-48 shrink-0">
          // {defaultText.split(' ')[0]}
        </span>
        <span className="text-xl sm:text-3xl md:text-5xl font-black font-mono tracking-tighter text-white transition-colors duration-300 group-hover/item:text-cyan-400 w-full break-all md:whitespace-nowrap">
          {displayText}
        </span>
      </div>

      <div className="relative z-10 px-2 md:px-8 shrink-0 flex justify-end">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            handleTrigger();
          }}
          className={`px-4 py-2 md:px-6 md:py-3 font-mono text-[10px] md:text-xs tracking-[0.2em] transition-all duration-300 whitespace-nowrap border rounded ${
            copied 
              ? 'border-green-400 text-green-400 bg-green-400/15' 
              : 'border-white/30 text-white/80 bg-black/40 hover:bg-cyan-900/50 hover:border-cyan-400 hover:text-cyan-400'
          }`}
        >
          {copied ? '[ COPIED_OK ]' : '[ COPY_DATA ]'}
        </button>
      </div>
    </div>
  );
}

export default function CyberContact() {
  return (
    <div className="w-full">
      {/* Massive Typography Terminal Header */}
      <ScrollReveal>
        <div className="group relative mb-12 md:mb-24 cursor-crosshair pb-8 md:pb-12 border-b border-white/5">
          <h2 className="text-[clamp(2.4rem,8vw,9rem)] font-black leading-[0.9] tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.15)" }}>
            <span className="group-hover:text-white transition-colors duration-500 delay-75" style={{ WebkitTextStroke: "0px" }}>&gt; INITIATE_</span>
            <br/>
            <span className="group-hover:text-cyan-400 transition-colors duration-500 delay-150" style={{ WebkitTextStroke: "0px" }}>CONTACT</span>
            <span className="inline-block w-[clamp(0.8rem,2vw,3rem)] h-[clamp(1.8rem,6vw,7rem)] bg-cyan-400 ml-3 md:ml-4 animate-pulse relative top-1 md:top-2"></span>
          </h2>
          
          {/* Scrolling hex background revealed on hover */}
          <div className="absolute inset-0 z-[-1] overflow-hidden opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none flex flex-wrap font-mono text-[0.6rem] text-cyan-400 break-all leading-tight opacity-50 select-none">
            {"01A4 F92B C78D 1100 44FF 99AA 33BB EEDD 55CC 8844 2211 ".repeat(150)}
          </div>
        </div>
      </ScrollReveal>

      {/* Cyber Decryption Interactive List */}
      <p className="mb-5 font-mono text-[10px] tracking-[0.2em] text-white/40">TAP A ROW TO REVEAL AND COPY</p>
      <div className="flex flex-col">
        <ScrollReveal delay={0.2}>
          <DecryptText defaultText="WeChat [TAP_TO_REVEAL]" text="cfzwt1116" />
        </ScrollReveal>
        
        <ScrollReveal delay={0.3}>
          <DecryptText defaultText="Phone [TAP_TO_REVEAL]" text="15155011136" />
        </ScrollReveal>
        
        <ScrollReveal delay={0.4}>
          <DecryptText defaultText="Email [TAP_TO_REVEAL]" text="cfzwt@qq.com" />
        </ScrollReveal>
      </div>
    </div>
  );
}
