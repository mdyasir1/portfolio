'use client';

import React, { useRef } from 'react';

interface GlareHoverProps {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
  glareOpacity?: number;
  glareAngle?: number;
  glareSize?: number;
  transitionDuration?: number;
}

export default function GlareHover({
  children,
  className = '',
  glareColor = '#ffffff',
  glareOpacity = 0.55,
  glareAngle = -45,
  glareSize = 220,
  transitionDuration = 650,
}: GlareHoverProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const hex = glareColor.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16) || 255;
  const g = parseInt(hex.slice(2, 4), 16) || 255;
  const b = parseInt(hex.slice(4, 6), 16) || 255;
  const rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;

  const animateIn = () => {
    const el = overlayRef.current;
    if (!el) return;
    el.style.transition = 'none';
    el.style.backgroundPosition = '-100% -100%, 0 0';
    // Force reflow so transition starts cleanly from -100%
    void el.offsetHeight;
    el.style.transition = `${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    el.style.backgroundPosition = '100% 100%, 0 0';
  };

  const animateOut = () => {
    const el = overlayRef.current;
    if (!el) return;
    el.style.transition = `${transitionDuration}ms ease`;
    el.style.backgroundPosition = '-100% -100%, 0 0';
  };

  return (
    <div
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 z-20"
        style={{
          background: `linear-gradient(${glareAngle}deg, transparent 40%, ${rgba} 50%, transparent 60%)`,
          backgroundSize: `${glareSize}% ${glareSize}%, 100% 100%`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '-100% -100%, 0 0',
        }}
      />
    </div>
  );
}
