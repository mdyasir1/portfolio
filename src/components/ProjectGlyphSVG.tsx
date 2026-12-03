'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectGlyphSVGProps {
  glyph: ProjectItem['glyph'];
  accentFrom: string;
  accentTo: string;
}

export default function ProjectGlyphSVG({
  glyph,
  accentFrom,
  accentTo,
}: ProjectGlyphSVGProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradId = `grad-${glyph}`;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      gsap.to('.glyph-flow', {
        strokeDashoffset: -32,
        duration: 2.8,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.glyph-pulse', {
        scale: 1.18,
        opacity: 0.75,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });

      gsap.to('.glyph-float', {
        y: -3,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentFrom} />
          <stop offset="100%" stopColor={accentTo} />
        </linearGradient>
      </defs>

      {glyph === 'ai-nodes' && (
        <g>
          <path
            className="glyph-flow"
            d="M18 32 C 50 10, 75 54, 108 32 C 128 18, 148 32, 164 32"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle className="glyph-pulse" cx="18" cy="32" r="6" fill={accentFrom} fillOpacity="0.2" />
          <circle cx="18" cy="32" r="3" fill={accentFrom} />
          <rect className="glyph-float" x="62" y="16" width="32" height="32" rx="9" fill="#FFF" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <circle cx="78" cy="32" r="5" fill={`url(#${gradId})`} />
          <circle className="glyph-pulse" cx="132" cy="24" r="5" fill={accentTo} fillOpacity="0.25" />
          <circle cx="132" cy="24" r="2.8" fill={accentTo} />
          <circle cx="164" cy="32" r="4" fill={`url(#${gradId})`} />
        </g>
      )}

      {glyph === 'multi-portal' && (
        <g>
          {[22, 56, 90, 124, 158].map((cx, i) => (
            <g key={cx}>
              <line
                className="glyph-flow"
                x1="90"
                y1="14"
                x2={cx}
                y2="46"
                stroke={`url(#${gradId})`}
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <rect
                className={i === 2 ? 'glyph-float' : 'glyph-pulse'}
                x={cx - 9}
                y="40"
                width="18"
                height="16"
                rx="4"
                fill="#FFF"
                stroke={`url(#${gradId})`}
                strokeWidth="1.5"
              />
            </g>
          ))}
          <rect x="74" y="6" width="32" height="14" rx="7" fill={`url(#${gradId})`} />
        </g>
      )}

      {glyph === 'api-flow' && (
        <g>
          <rect x="10" y="18" width="42" height="28" rx="8" fill="#FFF" stroke={accentFrom} strokeWidth="1.6" />
          <path d="M22 32l5-5m-5 5l5 5m10-10l5 5-5 5" stroke={accentFrom} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path
            className="glyph-flow"
            d="M54 32 H126"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <rect className="glyph-float" x="128" y="18" width="42" height="28" rx="8" fill={`url(#${gradId})`} />
          <circle className="glyph-pulse" cx="90" cy="32" r="6" fill={accentTo} fillOpacity="0.22" />
          <circle cx="90" cy="32" r="3" fill={accentTo} />
          <path d="M140 32h18" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {glyph === 'global-edu' && (
        <g>
          <circle cx="42" cy="32" r="20" stroke={`url(#${gradId})`} strokeWidth="1.6" fill="#FFF" />
          <ellipse cx="42" cy="32" rx="9" ry="20" stroke={accentFrom} strokeWidth="1.2" opacity="0.7" />
          <line x1="22" y1="32" x2="62" y2="32" stroke={accentTo} strokeWidth="1.2" opacity="0.7" />
          <path
            className="glyph-flow"
            d="M64 32 Q 112 8, 158 30"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <circle className="glyph-pulse" cx="158" cy="30" r="6" fill={accentTo} fillOpacity="0.22" />
          <circle cx="158" cy="30" r="3.2" fill={accentTo} />
        </g>
      )}

      {glyph === 'fitness-pulse' && (
        <g>
          <path
            d="M12 36 H42 L54 16 L68 48 L82 22 L96 40 L110 36 H168"
            stroke="rgba(15,23,42,0.08)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="glyph-flow"
            d="M12 36 H42 L54 16 L68 48 L82 22 L96 40 L110 36 H168"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            strokeDasharray="10 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="glyph-pulse" cx="138" cy="36" r="6" fill={accentFrom} fillOpacity="0.25" />
          <circle cx="138" cy="36" r="3" fill={accentFrom} />
        </g>
      )}

      {glyph === 'booking-grid' && (
        <g>
          {[0, 1, 2, 3].map((col) => (
            <rect
              key={col}
              className={col === 2 ? 'glyph-float' : ''}
              x={14 + col * 40}
              y="14"
              width="32"
              height="36"
              rx="8"
              fill={col === 2 ? `url(#${gradId})` : '#FFF'}
              stroke={col === 2 ? 'transparent' : 'rgba(15,23,42,0.12)'}
              strokeWidth="1.4"
            />
          ))}
          <path d="M104 32l4 4 8-8" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {glyph === 'fleet-route' && (
        <g>
          <path
            d="M16 46 C 48 46, 52 18, 90 18 C 128 18, 132 46, 164 22"
            stroke="rgba(15,23,42,0.08)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="glyph-flow"
            d="M16 46 C 48 46, 52 18, 90 18 C 128 18, 132 46, 164 22"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            strokeDasharray="7 6"
            strokeLinecap="round"
          />
          <circle className="glyph-pulse" cx="16" cy="46" r="5.5" fill={accentFrom} fillOpacity="0.25" />
          <circle cx="16" cy="46" r="3" fill={accentFrom} />
          <circle className="glyph-float" cx="90" cy="18" r="5" fill={accentTo} />
          <circle className="glyph-pulse" cx="164" cy="22" r="5.5" fill={accentTo} fillOpacity="0.25" />
          <circle cx="164" cy="22" r="3" fill={accentTo} />
        </g>
      )}
    </svg>
  );
}
