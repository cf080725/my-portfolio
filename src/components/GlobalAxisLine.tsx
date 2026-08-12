"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function GlobalAxisLine() {
  const { scrollYProgress } = useScroll();
  // Map scroll progress to vertical position of the shooting star
  const top = useTransform(scrollYProgress, [0, 1], ["-10%", "110%"]);

  return (
    <div className="fixed top-0 bottom-0 left-[25vw] w-[1px] bg-white/10 z-0 hidden md:block mix-blend-difference pointer-events-none">
      <motion.div 
        className="absolute left-[-1px] w-[3px] h-32 bg-gradient-to-b from-transparent via-white to-transparent"
        style={{ top }}
      />
    </div>
  );
}
