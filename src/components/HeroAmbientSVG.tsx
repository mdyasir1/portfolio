'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroAmbientSVG() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-edge-flow', {
        strokeDashoffset: -140,
        duration: 9,
        ease: 'none',
        repeat: -1,
      });

      gsap.to('.hero-edge-flow-slow', {
        strokeDashoffset: 140,
        duration: 12,
        ease: 'none',
        repeat: -1,
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1440 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="edgeFlowLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E11D48" stopOpacity="0" />
          <stop offset="45%" stopColor="#E11D48" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="edgeFlowRight" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
          <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Clean perimeter flow curves kept strictly below and outside the hero typography */}
      <path
        d="M -60 640 C 320 585, 680 685, 1080 625 C 1260 598, 1380 620, 1500 600"
        stroke="rgba(15, 23, 42, 0.04)"
        strokeWidth="1"
      />
      <path
        className="hero-edge-flow"
        d="M -60 640 C 320 585, 680 685, 1080 625 C 1260 598, 1380 620, 1500 600"
        stroke="url(#edgeFlowLeft)"
        strokeWidth="1.5"
        strokeDasharray="24 36"
        strokeLinecap="round"
      />

      <path
        d="M -60 668 C 360 705, 740 615, 1120 660 C 1290 680, 1400 645, 1500 658"
        stroke="rgba(15, 23, 42, 0.035)"
        strokeWidth="1"
      />
      <path
        className="hero-edge-flow-slow"
        d="M -60 668 C 360 705, 740 615, 1120 660 C 1290 680, 1400 645, 1500 658"
        stroke="url(#edgeFlowRight)"
        strokeWidth="1.5"
        strokeDasharray="18 42"
        strokeLinecap="round"
      />
    </svg>
  );
}
