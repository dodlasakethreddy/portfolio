import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Theme } from '../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

interface BackgroundProps {
  theme: Theme;
  scrollY: number;
}

/**
 * Interactive particle/neural canvas + soft gradient mesh with parallax decorative orbs.
 * Automatically pauses animation when the browser tab is hidden and respects `prefers-reduced-motion`.
 */
export const Background: React.FC<BackgroundProps> = ({ theme, scrollY }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let isRunning = false;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const mouse = { x: -9999, y: -9999, radius: 135 };
    let particles: Particle[] = [];

    const particleColor = theme === 'dark' ? '#22D3EE' : '#0E7490';
    const secondaryColor = theme === 'dark' ? '#818CF8' : '#4338CA';

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(Math.floor((width * height) / 22000), 58);
      particles = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.4 + 0.8,
        alpha: Math.random() * 0.35 + 0.15,
      }));
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < mouse.radius) {
            const force = ((mouse.radius - dist) / mouse.radius) * 0.65;
            p.x -= (dx / dist) * force;
            p.y -= (dy / dist) * force;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? secondaryColor : particleColor;
        ctx.globalAlpha = theme === 'dark' ? p.alpha : p.alpha * 0.65;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist2 < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = particleColor;
            ctx.globalAlpha = (1 - dist2 / 120) * (theme === 'dark' ? 0.12 : 0.08);
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        const mouseDist = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        if (animate && mouseDist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = particleColor;
          ctx.globalAlpha = (1 - mouseDist / mouse.radius) * (theme === 'dark' ? 0.28 : 0.18);
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!isRunning) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion) {
        drawFrame(false);
        return;
      }
      if (!isRunning && document.visibilityState === 'visible') {
        isRunning = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      isRunning = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stop();
      } else {
        start();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    start();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [theme, reducedMotion]);

  const orbOffset1 = reducedMotion ? 0 : Math.min(scrollY * 0.08, 160);
  const orbOffset2 = reducedMotion ? 0 : Math.min(scrollY * -0.06, 0);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 subtle-grid-bg opacity-70" />

      {/* Parallax soft gradient mesh orbs */}
      <div
        className="absolute -top-36 -left-24 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-25 dark:opacity-20 will-change-transform"
        style={{
          background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
          transform: `translate3d(0, ${orbOffset1}px, 0)`,
        }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-20 dark:opacity-15 will-change-transform"
        style={{
          background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)',
          transform: `translate3d(0, ${orbOffset2}px, 0)`,
        }}
      />

      {/* Interactive neural particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
