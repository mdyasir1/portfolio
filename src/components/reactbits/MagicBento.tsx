'use client';

import React, { useRef, useState, useCallback } from 'react';

interface MagicBentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function MagicBentoGrid({ children, className = '' }: MagicBentoGridProps) {
  return <div className={`relative ${className}`}>{children}</div>;
}

interface MagicBentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function MagicBentoCard({
  children,
  className = '',
  glowColor = '225, 29, 72',
}: MagicBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200/85 bg-white/95 shadow-[0_8px_28px_-10px_rgba(15,23,42,0.06)] transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_22px_44px_-16px_rgba(15,23,42,0.12)] ${className}`}
    >
      {/* Dynamic border glow mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          padding: '1.5px',
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(${glowColor}, 0.55), transparent 65%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Subtle ambient radial fill */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(${glowColor}, 0.06), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
