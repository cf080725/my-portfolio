'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AwakeningHeroProps {
  onComplete?: () => void;
}

/**
 * 觉醒序列 Hero 区
 * 开场动画：全黑 → 光点 → 爆发 → 文字显现
 * 交互状态：观察者光锥 + 量子叠加态文字
 */
export default function AwakeningHero({ onComplete }: AwakeningHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [awakened, setAwakened] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lightConeRef = useRef({ x: 0, y: 0, radius: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    let animationFrame: number;
    let phase = 0; // 0=全黑, 1=光点, 2=爆发, 3=交互
    let explosionProgress = 0;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      opacity: number;
      size: number;
    }> = [];

    // 开场动画序列
    const startAwakeningSequence = () => {
      // Phase 0: 全黑 2 秒
      setTimeout(() => {
        phase = 1;
      }, 2000);

      // Phase 1: 光点出现，持续 1 秒
      setTimeout(() => {
        phase = 2;
        // 创建爆发粒子
        for (let i = 0; i < 200; i++) {
          const angle = (Math.PI * 2 * i) / 200;
          const speed = 2 + Math.random() * 3;
          particles.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            opacity: 0.8,
            size: 1 + Math.random() * 2,
          });
        }
      }, 3000);

      // Phase 2: 爆发动画，持续 1.5 秒
      setTimeout(() => {
        phase = 3;
        setAwakened(true);
        setTimeout(() => setShowButton(true), 500);
      }, 4500);
    };

    startAwakeningSequence();

    // 鼠标跟踪
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (phase === 1) {
        // 光点脉动
        const pulseSize = 5 + Math.sin(Date.now() * 0.005) * 3;
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseSize * 3);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, pulseSize * 3, 0, Math.PI * 2);
        ctx.fill();

        // 核心光点
        ctx.fillStyle = 'rgba(255, 255, 255, 1)';
        ctx.beginPath();
        ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2);
        ctx.fill();
      } else if (phase === 2) {
        // 爆发动画
        explosionProgress += 0.02;

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.98;
          p.vy *= 0.98;
          p.opacity *= 0.97;

          if (p.opacity > 0.01) {
            ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // 爆发波纹
        const waveRadius = explosionProgress * 1000;
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, 0.5 - explosionProgress)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
        ctx.stroke();

        // 内圈波纹
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, 0.3 - explosionProgress * 0.8)})`;
        ctx.beginPath();
        ctx.arc(centerX, centerY, waveRadius * 0.7, 0, Math.PI * 2);
        ctx.stroke();
      } else if (phase === 3) {
        // 交互状态：观察者光锥
        lightConeRef.current.x += (mouseRef.current.x - lightConeRef.current.x) * 0.1;
        lightConeRef.current.y += (mouseRef.current.y - lightConeRef.current.y) * 0.1;
        lightConeRef.current.radius = 300;

        // 光锥渐变
        const gradient = ctx.createRadialGradient(
          lightConeRef.current.x,
          lightConeRef.current.y,
          0,
          lightConeRef.current.x,
          lightConeRef.current.y,
          lightConeRef.current.radius
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(
          lightConeRef.current.x,
          lightConeRef.current.y,
          lightConeRef.current.radius,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // 光锥边缘衍射
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(
          lightConeRef.current.x,
          lightConeRef.current.y,
          lightConeRef.current.radius,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Canvas 背景 */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* 文字内容 */}
      <AnimatePresence>
        {awakened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center"
          >
            {/* 主标题 */}
            <motion.h1
              className="text-[clamp(3rem,12vw,16rem)] font-black leading-[0.9] tracking-tighter mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* 每个字符分别动画 */}
              {'虚怀若谷'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, filter: 'blur(20px)', scale: 0.5 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + i * 0.1,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  style={{
                    textShadow:
                      '0px 2px 0px #333, 0px 4px 0px #222, 0px 6px 10px rgba(0,0,0,0.8)',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            {/* 副标题 */}
            <motion.h2
              className="text-[clamp(2rem,8vw,12rem)] font-light tracking-wider text-transparent"
              style={{
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)',
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              {'格物致知'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, filter: 'blur(20px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.8,
                    delay: 1.2 + i * 0.1,
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h2>

            {/* 按钮 */}
            <AnimatePresence>
              {showButton && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-16"
                >
                  <DataSealButton />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/**
 * 数据封印按钮
 * Hover：封印纹路发光
 * 点击：封印破碎
 */
function DataSealButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);

  const handleClick = () => {
    setIsBreaking(true);
    setTimeout(() => {
      window.location.href = '/resume';
    }, 1000);
  };

  return (
    <motion.button
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* 六边形封印框架 */}
      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        className="absolute inset-0 m-auto"
        style={{ filter: isHovered ? 'drop-shadow(0 0 10px rgba(255,255,255,0.3))' : 'none' }}
      >
        {/* 外圈六边形 */}
        <motion.polygon
          points="100,20 170,60 170,140 100,180 30,140 30,60"
          fill="none"
          stroke="white"
          strokeWidth="1"
          opacity={isHovered ? 0.6 : 0.3}
          animate={isBreaking ? { opacity: 0, scale: 1.5 } : {}}
          transition={{ duration: 0.6 }}
        />

        {/* 内圈六边形 */}
        <motion.polygon
          points="100,40 155,70 155,130 100,160 45,130 45,70"
          fill="none"
          stroke="white"
          strokeWidth="1"
          opacity={isHovered ? 0.4 : 0.2}
          animate={isBreaking ? { opacity: 0, scale: 0.5 } : {}}
          transition={{ duration: 0.6 }}
        />

        {/* 连接线（6条） */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 100 + Math.cos(rad) * 40;
          const y1 = 100 + Math.sin(rad) * 40;
          const x2 = 100 + Math.cos(rad) * 70;
          const y2 = 100 + Math.sin(rad) * 70;

          return (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="white"
              strokeWidth="1"
              opacity={isHovered ? 0.5 : 0.2}
              animate={isBreaking ? { opacity: 0, pathLength: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            />
          );
        })}

        {/* 中心圆 */}
        <motion.circle
          cx="100"
          cy="100"
          r="15"
          fill="none"
          stroke="white"
          strokeWidth="1"
          opacity={isHovered ? 0.6 : 0.3}
          animate={isBreaking ? { opacity: 0, r: 50 } : {}}
          transition={{ duration: 0.6 }}
        />
      </svg>

      {/* 文字 */}
      <span
        className={`
          relative z-10 block px-8 py-4 text-sm tracking-[0.3em] font-light
          ${isHovered ? 'text-white' : 'text-white/60'}
          transition-colors duration-300
        `}
      >
        OPEN RESUME
      </span>

      {/* Hover 发光效果 */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 blur-xl bg-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.button>
  );
}
