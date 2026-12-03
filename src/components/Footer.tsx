'use client';

import { profile } from '@/data/portfolio';
import ParticleText from './reactbits/ParticleText';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-4 pb-8 text-slate-300">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_38%,rgba(225,29,72,0.12),rgba(124,58,237,0.06)_50%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div
          className="relative w-full h-[180px] sm:h-[210px]"
          style={{ fontFamily: 'var(--font-display), sans-serif' }}
        >
          <ParticleText
            text={profile.name}
            particleSize={2.2}
            density={4}
            color="#ffffff"
            highlightColor="#fb7185"
            highlightMode="motion"
            shape="circle"
            intro="gather"
            scatter={150}
            gatherDuration={1450}
            stagger={360}
            clickBurst
            burstStrength={1}
            pointerRepel={42}
            repelRadius={120}
            idleDrift={0.7}
            trigger="mount"
            fontSize="clamp(2.4rem, 7.5vw, 5.25rem)"
            fontWeight={800}
            fontFamily="inherit"
            glow
          />
        </div>

        <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:text-sm text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>{profile.role}</span>
            <span className="text-slate-600">·</span>
            <span>{profile.location}</span>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-400"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <a href="#projects" className="hover:text-rose-400 transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-rose-400 transition-colors">
              Experience
            </a>
            <a href="#capabilities" className="hover:text-rose-400 transition-colors">
              Skills
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition-colors">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
