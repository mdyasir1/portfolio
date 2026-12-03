'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { heroMetrics, profile, techMarquee } from '@/data/portfolio';
import { ArrowRightIcon, ChevronRightIcon, DownloadIcon } from './Icons';
import HeroAmbientSVG from './HeroAmbientSVG';
import CountUp from './reactbits/CountUp';
import Magnet from './reactbits/Magnet';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' }
      );

      gsap.to('.hero-blob-left', {
        x: 24,
        y: 16,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-blob-right', {
        x: -24,
        y: -16,
        duration: 10.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-28 pb-8 sm:pt-36 sm:pb-12"
    >
      {/* Clean Pastel Radial Glows matching reference serenity */}
      <div
        aria-hidden="true"
        className="hero-blob-left pointer-events-none absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full opacity-80 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.14) 0%, rgba(251, 146, 60, 0.06) 60%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hero-blob-right pointer-events-none absolute -top-16 -right-24 h-[480px] w-[480px] rounded-full opacity-80 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.13) 0%, rgba(14, 165, 233, 0.08) 60%, transparent 100%)',
        }}
      />

      {/* Subtle Edge-Only GSAP Animated SVG Curves */}
      <HeroAmbientSVG />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 text-center">
        {/* Status Pill */}
        <a
          href="#experience"
          className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 px-4 py-1.5 text-xs sm:text-[13px] font-medium text-slate-700 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.08)] transition-colors hover:border-slate-300 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{profile.tagline}</span>
          <span className="text-slate-300">·</span>
          <span className="font-semibold text-rose-600">{profile.badgeHighlight}</span>
          <ChevronRightIcon className="w-3.5 h-3.5 text-slate-400" />
        </a>

        {/* Clean Display Headline */}
        <h1
          className="hero-stagger mx-auto max-w-4xl text-[2.5rem] sm:text-6xl lg:text-[4.4rem] font-light tracking-[-0.035em] leading-[1.08] text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Senior Frontend Engineering
          <span className="block font-normal gradient-headline mt-1 pb-1">
            for Modern Web Products.
          </span>
        </h1>

        {/* Grounded Senior Subheadline */}
        <p className="hero-stagger mx-auto mt-6 max-w-2xl text-base sm:text-[17px] leading-relaxed text-slate-600">
          Hi, I&apos;m <strong className="font-semibold text-slate-900">{profile.name}</strong>. I build fast, maintainable React and Next.js applications, multi-portal SaaS platforms, and interactive web experiences with TypeScript, Tailwind CSS, and GSAP.
        </p>

        {/* Dual Pill CTAs */}
        <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Magnet padding={28} magnetStrength={4}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-red-500 px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_12px_28px_-6px_rgba(225,29,72,0.45)] transition-all duration-300 hover:brightness-105 active:scale-95"
            >
              View My Work
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Magnet>

          <Magnet padding={26} magnetStrength={5}>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-800 shadow-[0_4px_16px_-6px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-slate-300 hover:bg-slate-50/70 active:scale-95"
            >
              <DownloadIcon className="w-4 h-4 text-rose-600" />
              Download Resume
            </a>
          </Magnet>
        </div>

        {/* Open 4-Column Metrics Row (No Heavy Card Wrapper) */}
        <div className="hero-stagger mx-auto mt-16 max-w-4xl border-t border-slate-200/70 pt-10">
          <div className="grid grid-cols-2 gap-y-8 gap-x-6 sm:grid-cols-4">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <p
                  className="text-3xl sm:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <CountUp
                    to={metric.value}
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                  />
                </p>
                <p
                  className="mt-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Minimal Tech Strip */}
      <div className="relative z-10 mt-14 border-y border-slate-200/60 bg-white/50 py-3.5 overflow-hidden">
        <div className="logo-loop-track items-center gap-10">
          {[...Array(2)].map((_, copyIdx) => (
            <div key={copyIdx} className="flex items-center gap-10 pr-10">
              {techMarquee.map((tech) => (
                <div key={`${copyIdx}-${tech.name}`} className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                  <span
                    className="whitespace-nowrap text-xs font-medium tracking-wide text-slate-600"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
