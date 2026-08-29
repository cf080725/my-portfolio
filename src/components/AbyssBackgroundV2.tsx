'use client';

import { useEffect, useRef } from 'react';

/**
 * 深渊背景系统 V2 - 空间扭曲场
 * 包含：量子涨落 + 引力井扭曲 + 深度雾气 + 声呐脉冲
 */

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  layer: number; // 0=远景, 1=中景, 2=近景
}

interface Pulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

export default function AbyssBackgroundV2() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const pulsesRef = useRef<Pulse[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // 初始化量子粒子（三层深度）
    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = Math.min(300, Math.floor((canvas.width * canvas.height) / 5000));

      for (let i = 0; i < particleCount; i++) {
        const layer = Math.floor(Math.random() * 3); // 0, 1, 2
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;

        particlesRef.current.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size: (0.5 + Math.random() * 1.5) * (layer + 1), // 近景更大
          opacity: 0.02 + Math.random() * 0.03,
          life: Math.random() * 200,
          maxLife: 100 + Math.random() * 200,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          layer,
        });
      }
    };

    // 设置 canvas 尺寸
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };
    resize();
    window.addEventListener('resize', resize);

    // 鼠标跟踪
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 定期生成声呐脉冲
    const pulseInterval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% 概率
        pulsesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: 0,
          maxRadius: 200 + Math.random() * 300,
          opacity: 0.08,
        });
      }
    }, 3000);

    // 动画循环
    let animationFrame: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = Math.min(currentTime - lastTime, 32); // 限制最大 delta
      lastTime = currentTime;

      // 平滑鼠标移动
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.08;

      // 清空画布
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 1. 绘制深度雾气（量子粒子）
      particlesRef.current.forEach((particle) => {
        // 量子涨落（生命周期）
        particle.life += deltaTime * 0.05;
        if (particle.life > particle.maxLife) {
          particle.life = 0;
          particle.opacity = 0.02 + Math.random() * 0.03;
        }

        // 生命周期影响透明度
        const lifeFactor = Math.sin((particle.life / particle.maxLife) * Math.PI);
        const currentOpacity = particle.opacity * lifeFactor;

        // 引力井效果（鼠标吸引）
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const gravityRadius = 250;

        if (distance < gravityRadius && distance > 0) {
          // 引力强度（距离越近越强）
          const force = (1 - distance / gravityRadius) * 0.5;
          const angle = Math.atan2(dy, dx);

          // 螺旋吸引（不是直线）
          const spiralAngle = angle + Math.sin(distance * 0.02) * 0.5;
          particle.vx += Math.cos(spiralAngle) * force * 0.1;
          particle.vy += Math.sin(spiralAngle) * force * 0.1;
        }

        // 回弹到原位
        particle.vx += (particle.baseX - particle.x) * 0.001;
        particle.vy += (particle.baseY - particle.y) * 0.001;

        // 阻尼
        particle.vx *= 0.95;
        particle.vy *= 0.95;

        // 更新位置
        particle.x += particle.vx * (deltaTime / 16);
        particle.y += particle.vy * (deltaTime / 16);

        // 视差速度（根据层次）
        const parallaxSpeed = (particle.layer + 1) * 0.3;

        // 绘制粒子
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // 粒子连线（近距离的同层粒子）
        if (particle.layer === 2) { // 只有近景层连线
          particlesRef.current.forEach((other) => {
            if (other.layer !== 2 || other === particle) return;
            const d = Math.sqrt((particle.x - other.x) ** 2 + (particle.y - other.y) ** 2);
            if (d < 80) {
              const lineOpacity = (1 - d / 80) * currentOpacity * 0.3;
              ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
          });
        }
      });

      // 2. 绘制声呐脉冲
      pulsesRef.current = pulsesRef.current.filter((pulse) => {
        pulse.radius += deltaTime * 0.15;
        pulse.opacity *= 0.98;

        if (pulse.radius < pulse.maxRadius && pulse.opacity > 0.01) {
          // 绘制同心圆
          ctx.strokeStyle = `rgba(255, 255, 255, ${pulse.opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
          ctx.stroke();

          // 内圈
          ctx.strokeStyle = `rgba(255, 255, 255, ${pulse.opacity * 0.5})`;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.radius * 0.7, 0, Math.PI * 2);
          ctx.stroke();

          return true;
        }
        return false;
      });

      // 3. 绘制引力井扭曲可视化（鼠标周围的空间弯曲）
      const distortionRadius = 200;
      const gradient = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        distortionRadius
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.02)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.01)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(mouseRef.current.x, mouseRef.current.y, distortionRadius, 0, Math.PI * 2);
      ctx.fill();

      // 引力井边缘环（扭曲视界）
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mouseRef.current.x, mouseRef.current.y, distortionRadius * 0.8, 0, Math.PI * 2);
      ctx.stroke();

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(pulseInterval);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 1 }}
    />
  );
}
