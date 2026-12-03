'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { heroMetrics, profile /* , techMarquee */ } from '@/data/portfolio';
import { ArrowRightIcon, DownloadIcon } from './Icons';
import CountUp from './reactbits/CountUp';
import Magnet from './reactbits/Magnet';
import BlurText from './reactbits/BlurText';
import StrokeText from './reactbits/StrokeText';
import ShinyText from './reactbits/ShinyText';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-reveal',
        { yPercent: 110, opacity: 0, rotateZ: 1.2 },
        { yPercent: 0, opacity: 1, rotateZ: 0, duration: 0.85, stagger: 0.12, ease: 'power4.out' }
      );

      gsap.fromTo(
        '.hero-stagger',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, delay: 0.15, ease: 'power3.out' }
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
      {/* Soft Pastel Radial Glows */}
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

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 text-center">
        <h1
          className="mx-auto max-w-4xl text-[2.5rem] sm:text-6xl lg:text-[4.4rem] font-light tracking-[-0.035em] leading-[1.08] text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <StrokeText
            text="Building Scalable Web Apps"
            strokeColor="#9333EA"
            fillColor="#0f172a"
            strokeStyle="solid"
            strokeWidth={1.35}
            dashLength={10}
            drawDuration={1.3}
            fillDelay={0.1}
            stagger={0.035}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={70}
            fontWeight={300}
            letterSpacing={-2.4}
            marching={false}
            hoverRedraw
            shadow={false}
            fontFamily="inherit"
            reverse={false}
          />
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-reveal block font-normal gradient-headline mt-1 will-change-transform">
              &amp; Modern UI Systems.
            </span>
          </span>
        </h1>

        <BlurText
          triggerOnScroll={false}
          delay={0.22}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-[17px] leading-relaxed text-slate-600"
        >
          I&apos;m{' '}
          <ShinyText
            text={profile.name}
            color="#0f172a"
            shineColor="#f43f5e"
            speed={3}
            shineWidth={10}
            softness={0.6}
            trigger="loop"
            delay={0}
            angle={120}
            bands={1}
            glow={0}
            direction="right"
            easing="smooth"
            yoyo={false}
            followPointer={false}
            pauseOnHover={false}
            disabled={false}
            className="font-semibold"
          />
          , a Software Developer with 3.6+ years of experience building React.js, Next.js, and TypeScript applications, enterprise SaaS portals, and API tools.
        </BlurText>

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

        <div className="hero-stagger mx-auto mt-14 sm:mt-16 max-w-3xl border-t border-slate-200/70 pt-8 sm:pt-10">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-8">
            {heroMetrics.map((metric, idx) => {
              const barColors = ['#E11D48', '#7C3AED', '#0EA5E9'];
              return (
                <div
                  key={metric.label}
                  className="text-center rounded-2xl border border-slate-200/80 bg-white/85 px-2.5 py-3.5 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.08)] sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
                >
                  <span
                    className="sm:hidden block mx-auto mb-2 h-1 w-6 rounded-full"
                    style={{ backgroundColor: barColors[idx % barColors.length] }}
                  />
                  <p
                    className="text-2xl sm:text-[2.6rem] font-extrabold tracking-tight text-slate-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <CountUp
                      to={metric.value}
                      decimals={metric.decimals}
                      suffix={metric.suffix}
                    />
                  </p>
                  <p
                    className="mt-1.5 text-[9.5px] sm:text-[11px] font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-slate-500 leading-snug"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Auto-scroll skills marquee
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
      */}
    </section>
  );
}
