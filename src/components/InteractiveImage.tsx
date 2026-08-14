"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface InteractiveImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  layoutId: string;
}

export default function InteractiveImage({ src, alt, className = "", aspectRatio = "aspect-[4/3]", layoutId }: InteractiveImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div 
        layoutId={`container-${layoutId}`}
        className={`relative overflow-hidden cursor-pointer md:cursor-none group ${aspectRatio} ${className} rounded-lg border border-white/10`}
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <motion.div layoutId={`image-${layoutId}`} className="w-full h-full relative">
          <Image 
            src={src} 
            alt={alt} 
            fill 
            className="object-cover opacity-85 md:opacity-60 md:grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
          />
        </motion.div>
        
        {/* Hover overlay hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/40 hidden md:flex items-center justify-center transition-opacity"
        >
          <span className="text-white text-xs tracking-widest border border-white/30 px-4 py-2 rounded-full backdrop-blur-md">
            VIEW
          </span>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] flex items-center justify-center cursor-pointer p-4 md:p-20"
            onClick={() => setIsOpen(false)}
          >
            {/* Dark glass backdrop */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-xl"></div>
            
            <motion.div 
              layoutId={`container-${layoutId}`}
              className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] z-10 border border-white/15"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div layoutId={`image-${layoutId}`} className="w-full h-full relative">
                <Image 
                  src={src} 
                  alt={alt} 
                  fill 
                  className="object-contain bg-black/50" 
                />
              </motion.div>
              
              {/* Info panel inside the modal */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-0 left-0 right-0 p-5 md:p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
              >
                <p className="text-white font-medium text-base md:text-xl tracking-wide">{alt}</p>
                <p className="text-white/50 text-xs md:text-sm mt-1.5 md:mt-2 font-light">点击任意处关闭 / Click anywhere to close</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
