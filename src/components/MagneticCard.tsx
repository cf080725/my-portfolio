'use client';

import { useRef, useState, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface MagneticCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number; // 磁性强度
}

/**
 * 磁性卡片组件
 * 鼠标靠近时被吸引，hover 时出现全息边框和扫描线
 */
export default function MagneticCard({
  children,
  className = '',
  onClick,
  strength = 0.3,
}: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 磁性效果的运动值
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 添加弹簧动画
  const springConfig = { damping: 20, stiffness: 300 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // 旋转效果
  const rotateX = useTransform(springY, [-100, 100], [10, -10]);
  const rotateY = useTransform(springX, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    // 磁性吸引效果
    x.set(deltaX * strength);
    y.set(deltaY * strength);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        x: springX,
        y: springY,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* 主卡片内容 */}
      <div className="relative z-10">{children}</div>

      {/* 全息边框效果 */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* 四角光点 */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/60" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/60" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/60" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/60" />

        {/* 扫描线动画 */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{
              top: ['0%', '100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>

        {/* 边框发光 */}
        <div
          className="absolute inset-0 border border-white/10"
          style={{
            boxShadow: isHovered ? '0 0 20px rgba(255,255,255,0.1)' : 'none',
          }}
        />
      </motion.div>

      {/* 涟漪效果（点击时触发） */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className="absolute inset-0 border border-white/20 rounded-full" />
        </motion.div>
      )}
    </motion.div>
  );
}
