'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { setHasEntered } from '@/lib/store';

const WORDS = [
  'TRANSCENDENCE',
  'METICULOUS',
  'EQUILIBRIUM',
  'RESONANCE',
  'OBLIVION',
  'VISIONARY',
  'ELEGANCE',
];

const Typography = () => (
  <div className="flex flex-col items-center justify-center w-full h-full space-y-3 sm:space-y-4 select-none px-4">
    {WORDS.map((word, i) => (
      <h1
        key={i}
        className="text-[clamp(1.15rem,6.8vw,5.5rem)] font-black tracking-[0.08em] sm:tracking-[0.15em] uppercase leading-none m-0 text-center whitespace-nowrap"
      >
        {word}
      </h1>
    ))}
  </div>
);

const MagneticButton = () => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current || !textRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;

    textRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (!textRef.current) return;
    textRef.current.style.transform = `translate(0px, 0px)`;
  };

  return (
    <Link
      href="/resume"
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setHasEntered(true)}
      className="pointer-events-auto relative w-[85vw] max-w-[340px] sm:w-[400px] h-[100px] sm:h-[200px] flex items-center justify-center group z-50 touch-manipulation"
    >
      <span
        ref={textRef}
        className="relative flex flex-col items-center transition-transform duration-700 ease-out"
      >
        <span className="flex items-center text-white/60 group-hover:text-white font-light tracking-[0.35em] sm:tracking-[0.5em] uppercase text-[13px] sm:text-[15px] transition-colors duration-500 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0)] group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] ml-[0.35em]">
          <span className="relative flex h-[7px] w-[7px] sm:h-[8px] sm:w-[8px] mr-3 sm:mr-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50"></span>
            <span className="relative inline-flex rounded-full h-full w-full bg-white/70 group-hover:bg-white transition-colors duration-500"></span>
          </span>
          OPEN RESUME
          <span className="ml-2.5 sm:ml-3 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2">
            →
          </span>
        </span>
        <div className="absolute -bottom-3 sm:-bottom-4 w-12 sm:w-0 h-[1px] bg-white/40 group-hover:bg-white transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-[120%]" />
        <div className="absolute inset-0 bg-white/5 group-hover:bg-white/15 blur-[25px] transition-all duration-700 rounded-full scale-75 group-hover:scale-150 pointer-events-none" />
      </span>
    </Link>
  );
};

/**
 * 觉醒序列 + 手电筒效果组合
 */
export default function AwakeningHeroV2() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState(0); // 0=黑暗, 1=光点, 2=爆发, 3=手电筒
  const [isDesktop, setIsDesktop] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // 开场动画序列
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
    let explosionProgress = 0;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      opacity: number;
      size: number;
    }> = [];

    // 开场动画时间轴
    setTimeout(() => setPhase(1), 2000); // 2秒后显示光点
    setTimeout(() => {
      setPhase(2);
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
    }, 3000); // 3秒后爆发

    setTimeout(() => {
      setPhase(3); // 4.5秒后进入手电筒阶段
      setIsReady(true);
    }, 4500);

    const animate = () => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (phase === 1) {
        // 光点脉动
        const pulseSize = 5 + Math.sin(Date.now() * 0.005) * 3;
        const gradient = ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          pulseSize * 3
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, pulseSize * 3, 0, Math.PI * 2);
        ctx.fill();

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

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, 0.3 - explosionProgress * 0.8)})`;
        ctx.beginPath();
        ctx.arc(centerX, centerY, waveRadius * 0.7, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [phase]);

  // 手电筒效果
  useEffect(() => {
    if (phase !== 3) return;

    const desktop = window.innerWidth >= 768;
    setIsDesktop(desktop);

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;
    let isUserInteracting = false;
    let lastInteractionTime = Date.now();

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isUserInteracting = true;
      lastInteractionTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        isUserInteracting = true;
        lastInteractionTime = Date.now();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    let animationFrameId: number;
    let clock = 0;

    const render = () => {
      clock += 0.02;

      // 闲置时自动漫游
      const timeSinceInteraction = Date.now() - lastInteractionTime;
      if (!isUserInteracting || timeSinceInteraction > 2500) {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const rx = window.innerWidth * 0.25;
        const ry = window.innerHeight * 0.2;
        targetX = cx + Math.sin(clock * 0.8) * rx + Math.cos(clock * 1.3) * (rx * 0.3);
        targetY = cy + Math.cos(clock * 0.6) * ry + Math.sin(clock * 1.1) * (ry * 0.3);
      }

      // 平滑插值
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const radius = window.innerWidth < 768 ? 130 : 260;

      if (spotlightRef.current) {
        const clipVal = `circle(${radius}px at ${currentX}px ${currentY}px)`;
        spotlightRef.current.style.clipPath = clipVal;
        spotlightRef.current.style.setProperty('-webkit-clip-path', clipVal);
      }

      if (orbRef.current) {
        const orbSize = window.innerWidth < 768 ? 200 : 340;
        orbRef.current.style.transform = `translate3d(${currentX - orbSize / 2}px, ${
          currentY - orbSize / 2
        }px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [phase]);

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#030303] select-none">
      {/* 开场动画 Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-30 pointer-events-none" />

      {/* SVG 滤镜 */}
      {isDesktop && phase === 3 && (
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <filter id="liquid-distortion" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.01"
                numOctaves="3"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.5"
                in="noise"
                result="coloredNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="coloredNoise"
                scale="25"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation="1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="displaced" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      )}

      {/* 手电筒效果层 */}
      <AnimatePresence>
        {phase === 3 && (
          <>
            {/* 基础暗文字 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-0 text-white/[0.04] pointer-events-none flex items-center justify-center"
            >
              <Typography />
            </motion.div>

            {/* 手电筒照亮的文字 */}
            <div
              ref={spotlightRef}
              className="absolute inset-0 z-10 text-white pointer-events-none flex items-center justify-center transition-opacity duration-700"
              style={{
                opacity: isReady ? 1 : 0,
                filter: isDesktop
                  ? 'url(#liquid-distortion) drop-shadow(0 0 15px rgba(255,255,255,0.4))'
                  : 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
                willChange: 'clip-path',
              }}
            >
              <Typography />
            </div>

            {/* 玻璃球光晕 */}
            <div
              ref={orbRef}
              className="absolute top-0 left-0 z-20 rounded-full pointer-events-none transition-opacity duration-700"
              style={{
                width: isDesktop ? 340 : 200,
                height: isDesktop ? 340 : 200,
                opacity: isReady ? 1 : 0,
                background:
                  'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)',
                boxShadow:
                  'inset 0 0 25px rgba(255,255,255,0.05), inset 10px 10px 30px rgba(255,255,255,0.1), 0 0 50px rgba(255,255,255,0.08)',
                mixBlendMode: 'screen',
                willChange: 'transform',
              }}
            />

            {/* 按钮和提示 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-50 px-4"
            >
              <h2 className="text-white font-light tracking-[0.5em] sm:tracking-[1em] text-[10px] sm:text-xs mb-3 sm:mb-4 opacity-30 ml-[0.5em] sm:ml-[1em] mix-blend-difference text-center">
                ENTER THE ABYSS
              </h2>
              <MagneticButton />
              <Link
                href="/resume#projects"
                onClick={() => setHasEntered(true)}
                className="pointer-events-auto mt-1 border-b border-white/15 pb-1 font-mono text-[9px] tracking-[0.24em] text-white/45 transition-colors hover:border-white/60 hover:text-white sm:text-[10px]"
              >
                VIEW PROJECTS
              </Link>
            </motion.div>

            {/* 操作提示 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="pointer-events-none absolute bottom-5 left-4 z-50 max-w-[70vw] font-mono lg:left-28"
            >
              <div className="text-[9px] tracking-[0.28em] text-white/35">INTERACTION GUIDE</div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] tracking-[0.16em] text-white/65">
                <span>DRAG LIGHT</span>
                <span>HOLD TO FOCUS</span>
                <span>TAP TO ENTER</span>
              </div>
            </motion.div>

            {/* 系统状态 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="pointer-events-none absolute right-4 top-20 z-50 hidden text-right font-mono sm:block lg:right-8"
            >
              <div className="text-[9px] tracking-[0.28em] text-white/30">LIVE SYSTEM</div>
              <div className="mt-3 flex flex-col gap-1 text-[9px] tracking-[0.2em] text-white/55">
                <span>WEBGL / ACTIVE</span>
                <span>PHYSICS / READY</span>
                <span>INPUT / {isDesktop ? 'POINTER' : 'TOUCH'}</span>
              </div>
            </motion.div>

            {/* 噪点纹理 */}
            <div
              className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay z-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
