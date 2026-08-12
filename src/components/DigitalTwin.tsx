"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

export default function DigitalTwin() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className="fixed bottom-12 right-12 z-[100] font-mono"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="relative flex items-end justify-end">
        
        {/* Expanded Chat UI */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="absolute bottom-16 right-0 w-80 mb-4 glass-panel rounded-lg p-6 overflow-hidden origin-bottom-right"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_10px_white]"></div>
                <span className="text-xs text-white/60 uppercase tracking-widest">TWIN CORE // V2.0</span>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3 text-sm">
                  <Terminal className="w-4 h-4 text-white/40 flex-shrink-0 mt-1" />
                  <p className="text-white/80 leading-relaxed font-light">
                    系统已接入。你可以通过我了解关于“程福”的任何专业背景或项目细节。
                  </p>
                </div>
                
                <div className="pt-4 mt-4 border-t border-white/10">
                  <input 
                    type="text" 
                    placeholder="Ask me anything..." 
                    className="w-full bg-transparent border-none text-white text-sm focus:outline-none focus:ring-0 placeholder-white/30"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Orb / Button */}
        <motion.div 
          className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-none hoverable group relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Inner glowing aura */}
          <div className="absolute inset-0 rounded-full bg-white/5 blur-xl group-hover:bg-white/20 transition-all duration-500"></div>
          <Sparkles className="w-5 h-5 text-white/80 group-hover:text-white transition-colors relative z-10" />
        </motion.div>

      </div>
    </div>
  );
}
