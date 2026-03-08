'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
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

const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  className = '',
  particleCount = 100,
  lightColors = DEFAULT_LIGHT_COLORS,
  darkColors = DEFAULT_DARK_COLORS,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDark, setIsDark] = useState(false);

  // Theme Detection
  useEffect(() => {
    const checkTheme = () => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  // Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let logicalWidth = 0;
    let logicalHeight = 0;

    const initParticles = (width: number, height: number) => {
      particles = [];
      const colorSet = isDark ? darkColors : lightColors;

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: 1 + Math.random() * 2,
          color: colorSet[Math.floor(Math.random() * colorSet.length)],
        });
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      logicalWidth = rect.width;
      logicalHeight = rect.height;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      // Scale context to ensure correct drawing operations on high DPI screens
      ctx.scale(dpr, dpr);

      initParticles(logicalWidth, logicalHeight);
    };

    const animate = () => {
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x < 0 || p.x > logicalWidth) p.vx *= -1;
        if (p.y < 0 || p.y > logicalHeight) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Initial setup
    resize();
    animate();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => resize());
        resizeObserver.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [isDark, particleCount, lightColors, darkColors]);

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
