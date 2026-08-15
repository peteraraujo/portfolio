'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  colorIndex: number; // 0–1 float → adapts to any color array length
}

interface AuroraBackgroundProps {
  className?: string;
  particleCount?: number;
  lightColors?: string[];
  darkColors?: string[];
}

const DEFAULT_LIGHT_COLORS = [
  'hsla(180, 70%, 75%, 0.8)',
  'hsla(120, 60%, 80%, 0.8)',
  'hsla(280, 70%, 80%, 0.7)',
];

const DEFAULT_DARK_COLORS = [
  'hsla(120, 70%, 60%, 0.5)',
  'hsla(260, 70%, 60%, 0.5)',
];

const PI2 = Math.PI * 2;

const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
                                                             className = '',
                                                             particleCount = 100,
                                                             lightColors = DEFAULT_LIGHT_COLORS,
                                                             darkColors = DEFAULT_DARK_COLORS,
                                                           }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(false);
  const colorsRef = useRef({ light: lightColors, dark: darkColors });

  // Keep color arrays up-to-date without restarting the canvas
  useEffect(() => {
    colorsRef.current = { light: lightColors, dark: darkColors };
  }, [lightColors, darkColors]);

  // Theme detection
  useEffect(() => {
    const checkTheme = () => {
      themeRef.current = document.documentElement.classList.contains('dark');
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let logicalWidth = 0;
    let logicalHeight = 0;
    let isVisible = true;          // intersection
    let isPageVisible = true;      // tab visibility
    let resizeTimeout = 0;

    const shouldRun = () => isVisible && isPageVisible;

    const initParticles = (w: number, h: number) => {
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: 1 + Math.random() * 2,
        colorIndex: Math.random(), // [0, 1)
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // ← cap at 2
      const rect = canvas.getBoundingClientRect();

      logicalWidth = rect.width;
      logicalHeight = rect.height;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // cleaner than scale()
      initParticles(logicalWidth, logicalHeight);
    };

    const animate = () => {
      if (!shouldRun()) return;

      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      const activeColors = themeRef.current
          ? colorsRef.current.dark
          : colorsRef.current.light;
      const colorLen = activeColors.length;

      // tight for-loop
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // soft bounce + clamp
        if (p.x < 0) {
          p.x = 0;
          p.vx = Math.abs(p.vx);
        } else if (p.x > logicalWidth) {
          p.x = logicalWidth;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < 0) {
          p.y = 0;
          p.vy = Math.abs(p.vy);
        } else if (p.y > logicalHeight) {
          p.y = logicalHeight;
          p.vy = -Math.abs(p.vy);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, PI2);
        ctx.fillStyle = activeColors[(p.colorIndex * colorLen) | 0];
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const start = () => {
      cancelAnimationFrame(animationFrameId);
      if (shouldRun()) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    // --- observers ---
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resize, 120);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      isPageVisible = document.visibilityState === 'visible';
      start();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // initial
    resize();
    start();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [particleCount]);

  return (
      <div
          className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
          aria-hidden="true"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
  );
};

export default AuroraBackground;
