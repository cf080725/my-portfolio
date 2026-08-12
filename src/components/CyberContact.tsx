"use client";

import { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

const CYBER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+<>[]{}";

function DecryptText({ text, defaultText }: { text: string, defaultText: string }) {
  const [displayText, setDisplayText] = useState(defaultText);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovered) {
      let iterations = 0;
      // Controls how many times the characters scramble before landing on the final text
      const maxIterations = 15; 
      
      interval = setInterval(() => {
        if (iterations >= maxIterations) {
          setDisplayText(text);
          clearInterval(interval);
        } else {
          const scrambled = text.split("").map((char, index) => {
            if (char === " ") return " ";
            // Reveal actual characters one by one from left to right
            if (index < iterations / 1.5) return text[index];
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)];
          }).join("");
          setDisplayText(scrambled);
          iterations++;
        }
      }, 40);
    } else {
      setDisplayText(defaultText);
    }
    return () => clearInterval(interval);
  }, [isHovered, text, defaultText]);

  return (
    <div 
      className="relative group/item cursor-crosshair py-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Hover Glitch */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/0 via-cyan-900/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 z-0"></div>
      
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-16 relative z-10 px-4 md:px-8 w-full">
        <span className="text-white/40 font-mono text-sm tracking-[0.2em] uppercase w-48 shrink-0">
          // {defaultText.split(' ')[0]}
        </span>
        <span className="text-3xl md:text-5xl font-black font-mono tracking-tighter text-white transition-colors duration-300 group-hover/item:text-cyan-400 w-full whitespace-nowrap">
          {displayText}
        </span>
      </div>

      <CopyButton textToCopy={text} isHovered={isHovered} />
    </div>
  );
}

function CopyButton({ textToCopy, isHovered }: { textToCopy: string, isHovered: boolean }) {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative z-10 px-8 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 md:pointer-events-none'}`}>
      <button 
        onClick={handleCopy}
        className={`px-6 py-3 font-mono text-xs tracking-[0.2em] transition-all duration-300 whitespace-nowrap border ${copied ? 'border-green-400 text-green-400 bg-green-400/10' : 'border-white/30 text-white/80 hover:bg-cyan-900/50 hover:border-cyan-400 hover:text-cyan-400'}`}
      >
        {copied ? '[ COPIED_OK ]' : '[ COPY_DATA ]'}
      </button>
    </div>
  );
}

export default function CyberContact() {
  return (
    <div className="w-full">
      {/* Massive Typography Terminal Header */}
      <ScrollReveal>
        <div className="group relative mb-24 cursor-crosshair pb-12 border-b border-white/5">
          <h2 className="text-[clamp(3.5rem,8vw,9rem)] font-black leading-[0.9] tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.15)" }}>
            <span className="group-hover:text-white transition-colors duration-500 delay-75" style={{ WebkitTextStroke: "0px" }}>&gt; INITIATE_</span>
            <br/>
            <span className="group-hover:text-cyan-400 transition-colors duration-500 delay-150" style={{ WebkitTextStroke: "0px" }}>CONTACT</span>
            <span className="inline-block w-[clamp(1rem,2vw,3rem)] h-[clamp(2.5rem,6vw,7rem)] bg-cyan-400 ml-4 animate-pulse relative top-2"></span>
          </h2>
          
          {/* Scrolling hex background revealed on hover */}
          <div className="absolute inset-0 z-[-1] overflow-hidden opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none flex flex-wrap font-mono text-[0.6rem] text-cyan-400 break-all leading-tight opacity-50 select-none">
            {"01A4 F92B C78D 1100 44FF 99AA 33BB EEDD 55CC 8844 2211 ".repeat(150)}
          </div>
        </div>
      </ScrollReveal>

      {/* Cyber Decryption Interactive List */}
      <div className="flex flex-col">
        <ScrollReveal delay={0.2}>
          <DecryptText defaultText="WeChat [ENCRYPTED_]" text="cfzwt1116" />
        </ScrollReveal>
        
        <ScrollReveal delay={0.3}>
          <DecryptText defaultText="Phone [ENCRYPTED_]" text="15155011136" />
        </ScrollReveal>
        
        <ScrollReveal delay={0.4}>
          <DecryptText defaultText="Email [ENCRYPTED_]" text="cfzwt@qq.com" />
        </ScrollReveal>
        
        <ScrollReveal delay={0.5}>
          <DecryptText defaultText="Location [ENCRYPTED_]" text="BEIJING, CN" />
        </ScrollReveal>
      </div>
    </div>
  );
}
