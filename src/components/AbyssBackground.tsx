'use client';

import { useEffect, useRef } from 'react';

/**
 * 深渊背景系统
 * 包含：动态网格变形 + 噪点纹理 + 扫描线
 */
export default function AbyssBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置 canvas 尺寸
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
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

    // 网格参数
    const gridSize = 50;
    const cols = Math.ceil(canvas.width / gridSize) + 2;
    const rows = Math.ceil(canvas.height / gridSize) + 2;

    // 创建网格点
    const createGrid = () => {
      const points: { x: number; y: number; baseX: number; baseY: number }[] = [];
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const x = j * gridSize - gridSize;
          const y = i * gridSize - gridSize;
          points.push({ x, y, baseX: x, baseY: y });
        }
      }
      return points;
    };

    const points = createGrid();

    // 噪点生成器
    let noiseOffset = 0;

    // 扫描线位置
    let scanlineY = 0;

    // 动画循环
    const animate = () => {
      // 平滑鼠标移动
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.1;

      // 清空画布
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 1. 绘制动态网格（重力场变形）
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;

      // 更新网格点位置（受鼠标影响）
      points.forEach((point) => {
        const dx = mouseRef.current.x - point.baseX;
        const dy = mouseRef.current.y - point.baseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 300;

        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * 30;
          const angle = Math.atan2(dy, dx);
          point.x = point.baseX + Math.cos(angle) * force;
          point.y = point.baseY + Math.sin(angle) * force;
        } else {
          // 回弹到原位
          point.x += (point.baseX - point.x) * 0.1;
          point.y += (point.baseY - point.y) * 0.1;
        }
      });

      // 绘制网格线
      ctx.beginPath();
      // 横线
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols - 1; j++) {
          const p1 = points[i * cols + j];
          const p2 = points[i * cols + j + 1];
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
      }
      // 竖线
      for (let i = 0; i < rows - 1; i++) {
        for (let j = 0; j < cols; j++) {
          const p1 = points[i * cols + j];
          const p2 = points[(i + 1) * cols + j];
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
      }
      ctx.stroke();

      // 2. 绘制噪点纹理（深海微粒感）
      noiseOffset += 0.5;
      const noiseCount = 100;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
      for (let i = 0; i < noiseCount; i++) {
        const x = (Math.sin(i * 0.5 + noiseOffset * 0.01) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(i * 0.7 + noiseOffset * 0.008) * 0.5 + 0.5) * canvas.height;
        const size = Math.random() * 2;
        ctx.fillRect(x, y, size, size);
      }

      // 3. 绘制扫描线（缓慢下移）
      scanlineY += 0.5;
      if (scanlineY > canvas.height) scanlineY = 0;

      const gradient = ctx.createLinearGradient(0, scanlineY - 100, 0, scanlineY + 100);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, scanlineY - 100, canvas.width, 200);

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
}
