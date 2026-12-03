'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  style?: React.CSSProperties;
  dark?: boolean;
}

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(225, 29, 72, 0.12)',
  style,
  dark = false,
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const surfaceClass = dark
    ? 'border-white/10 bg-slate-900/75 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] md:hover:border-white/20 md:hover:shadow-[0_24px_54px_-14px_rgba(0,0,0,0.75)]'
    : 'border-slate-200/80 bg-white/90 shadow-[0_8px_30px_rgb(15,23,42,0.04)] md:hover:border-slate-300/90 md:hover:shadow-[0_20px_44px_-12px_rgba(15,23,42,0.1)]';

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-700 md:hover:-translate-y-1 ${surfaceClass} ${className}`}
      style={style}
    >
      <div
        className="pointer-events-none hidden md:block absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(480px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {dark && (
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute inset-0"
          style={{
            background: `radial-gradient(240px circle at 85% 0%, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
