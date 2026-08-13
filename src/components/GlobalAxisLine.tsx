"use client";



import { motion, useScroll, useVelocity, useSpring, useTransform } from "framer-motion";

export default function GlobalAxisLine() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });

  // When idle, height is 6px. When scrolling fast, it stretches to 120px.
  const height = useTransform(smoothVelocity, [-1500, 0, 1500], [120, 6, 120]);
  
  // Flip the gradient direction based on scroll direction
  const scaleY = useTransform(smoothVelocity, (v) => (v < -20 ? -1 : 1));

  return (
    <div className="fixed top-0 bottom-0 left-[25vw] w-[1px] bg-white/10 z-0 hidden md:block mix-blend-difference pointer-events-none">
      <motion.div 
        className="absolute w-[2px] bg-gradient-to-b from-transparent via-white/60 to-white rounded-full left-[-0.5px]"
        style={{
          top: "40vh",
          height,
          scaleY,
          originY: "50%",
          y: "-50%",
          filter: "drop-shadow(0 0 10px rgba(255,255,255,0.8))"
        }}
      />
    </div>
  );
}
