"use client";

import React, { useRef, ElementType, memo, useCallback } from 'react';

// Types
interface InteractiveGlowContainerOwnProps<C extends ElementType> {
  as?: C;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  glowColorVar?: string;
  glowOpacity?: number;
  glowSize?: string;
  borderRadius?: string;
}

type InteractiveGlowContainerProps<C extends ElementType> = InteractiveGlowContainerOwnProps<C> &
  Omit<React.ComponentPropsWithoutRef<C>, keyof InteractiveGlowContainerOwnProps<C>>;

// Component
const InteractiveGlowContainer = <C extends ElementType = 'div'>({
  as,
  children,
  className = '',
  contentClassName = '',
  glowColorVar = '--color-on-tertiary-fixed-variant',
  glowOpacity = 0.35,
  glowSize = '40%',
  borderRadius = '1rem',
  ...rest
}: InteractiveGlowContainerProps<C>) => {
  const Component = as || 'div';
  const glowRef = useRef<HTMLDivElement>(null);

  // Handlers
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const glow = glowRef.current;
    if (!glow) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glow.style.setProperty('--glow-x', `${x}px`);
    glow.style.setProperty('--glow-y', `${y}px`);
  }, []);

  return (
    <Component
      className={`group relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      {...rest}
    >
      <div
        ref={glowRef}
        style={
          {
            '--glow-color': `var(${glowColorVar})`,
            '--glow-opacity': glowOpacity,
            '--glow-size': glowSize,
            '--glow-border-radius': borderRadius,
          } as React.CSSProperties
        }
        className="
          pointer-events-none absolute inset-0 rounded-[var(--glow-border-radius)]
          bg-[radial-gradient(circle_at_var(--glow-x)_var(--glow-y),color-mix(in_srgb,var(--glow-color)_calc(var(--glow-opacity)*100%),transparent)_0%,transparent_var(--glow-size))]
          opacity-0 transition-opacity duration-500 group-hover:opacity-100
        "
        aria-hidden="true"
      />

      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </Component>
  );
};

// Memoize the component to prevent unnecessary re-renders
export default memo(InteractiveGlowContainer) as typeof InteractiveGlowContainer;
