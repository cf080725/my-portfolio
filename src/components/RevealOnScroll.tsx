'use client';

import { useRef, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  parallaxSpeed?: number; // 视差速度（0-1，0最慢，1最快）
}

/**
 * 滚动揭示组件
 * 支持多种方向的揭示动画 + 视差深度效果
 */
export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  parallaxSpeed = 0.5,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'], // 从进入视口到离开视口
  });

  // 视差效果
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [100 * (1 - parallaxSpeed), -100 * (1 - parallaxSpeed)]
  );

  // 透明度变化
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // 根据方向设置初始位置
  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return { y: 100, opacity: 0 };
      case 'down':
        return { y: -100, opacity: 0 };
      case 'left':
        return { x: 100, opacity: 0 };
      case 'right':
        return { x: -100, opacity: 0 };
      case 'fade':
        return { opacity: 0 };
      default:
        return { y: 100, opacity: 0 };
    }
  };

  const getAnimateTransform = () => {
    switch (direction) {
      case 'up':
        return { y: 0, opacity: 1 };
      case 'down':
        return { y: 0, opacity: 1 };
      case 'left':
        return { x: 0, opacity: 1 };
      case 'right':
        return { x: 0, opacity: 1 };
      case 'fade':
        return { opacity: 1 };
      default:
        return { y: 0, opacity: 1 };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitialTransform()}
      whileInView={getAnimateTransform()}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{
        y: direction === 'up' || direction === 'down' ? y : undefined,
        opacity,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * 多层视差容器
 * 用于创建深度层次感
 */
interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number; // -1 到 1，负数向上，正数向下
  className?: string;
}

export function ParallaxLayer({ children, speed = 0, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100 * speed, 100 * speed]);

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/**
 * 剪切路径揭示（类似手电筒效果）
 */
interface ClipRevealProps {
  children: ReactNode;
  className?: string;
}

export function ClipReveal({ children, className = '' }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      'circle(0% at 50% 50%)',
      'circle(100% at 50% 50%)',
      'circle(100% at 50% 50%)',
    ]
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ clipPath }}
    >
      {children}
    </motion.div>
  );
}
