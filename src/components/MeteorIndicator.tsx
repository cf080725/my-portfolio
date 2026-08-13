"use client";

import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";

export default function MeteorIndicator() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });

  // When idle, height is 6px. When scrolling fast, it stretches to 120px.
  const height = useTransform(smoothVelocity, [-1500, 0, 1500], [120, 6, 120]);
  
  // Flip the gradient direction based on scroll direction
  const scaleY = useTransform(smoothVelocity, (v) => (v < -20 ? -1 : 1));

  return (
    <motion.div 
      className="absolute w-[2px] bg-gradient-to-b from-transparent via-white/60 to-white rounded-full left-[-0.5px]"
      style={{
        height,
        scaleY,
        originY: "50%",
        y: "-50%",
        filter: "drop-shadow(0 0 10px rgba(255,255,255,0.8))"
      }}
    />
  );
}
