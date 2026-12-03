'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { achievements, education, experiences } from '@/data/portfolio';
import { ArrowRightIcon, CheckIcon, GraduationCapIcon, MapPinIcon } from './Icons';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import GlareHover from './reactbits/GlareHover';
import TiltedCard from './reactbits/TiltedCard';
import { MagicBentoCard } from './reactbits/MagicBento';
import { smoothScrollTo } from './SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_CURVE_PATH =
  'M 60 12 C 16 90, 16 175, 60 255 C 104 335, 104 420, 60 500 C 16 580, 16 665, 60 745 C 104 825, 104 905, 60 982';

export default function Experience() {
  const orderedExperiences = [...experiences].reverse();
  const sectionRef = useRef<HTMLElement>(null);
  const desktopSvgRef = useRef<SVGSVGElement>(null);
  const curveDesktopRef = useRef<SVGPathElement>(null);
  const curveFlowRef = useRef<SVGPathElement>(null);
  const arrowRunnerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const desktopPath = curveDesktopRef.current;
      const desktopSvg = desktopSvgRef.current;
      const arrowRunner = arrowRunnerRef.current;

      if (desktopPath) {
        const totalLen = desktopPath.getTotalLength();
        gsap.set(desktopPath, { strokeDasharray: totalLen, strokeDashoffset: totalLen });
        gsap.to(desktopPath, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-timeline-wrapper',
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.5,
            onUpdate: (self) => {
              if (!arrowRunner || !desktopSvg) return;
              const d = Math.min(totalLen - 2, Math.max(0, self.progress * totalLen));
              const p1 = desktopPath.getPointAtLength(d);
              const p2 = desktopPath.getPointAtLength(Math.min(totalLen, d + 2));

              const rect = desktopSvg.getBoundingClientRect();
              const sx = rect.width / 120 || 1;
              const sy = rect.height / 1000 || 1;
              const angle =
                (Math.atan2((p2.y - p1.y) * sy, (p2.x - p1.x) * sx) * 180) / Math.PI;

              arrowRunner.style.left = `${(p1.x / 120) * 100}%`;
              arrowRunner.style.top = `${(p1.y / 1000) * 100}%`;
              arrowRunner.style.transform = `translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
            },
          },
        });
      }

      if (curveFlowRef.current) {
        gsap.to(curveFlowRef.current, {
          strokeDashoffset: -72,
          duration: 2.2,
          repeat: -1,
          ease: 'none',
        });
      }

      gsap.to('.exp-curve-arrow', {
        scale: 1.15,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });

      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const card = row.querySelector('.exp-card-box');
        const dateCol = row.querySelector('.exp-date-box');
        const node = row.querySelector('.exp-node-dot');
        const isEven = idx % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true,
            onEnter: () => setActiveStep(idx),
          },
        });

        ScrollTrigger.create({
          trigger: row,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });

        if (node) {
          tl.fromTo(
            node,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' },
            0
          );
        }

        if (card) {
          tl.fromTo(
            card,
            {
              x: isEven ? -36 : 36,
              y: 18,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
            },
            0.1
          );
        }

        if (dateCol) {
          tl.fromTo(
            dateCol,
            {
              x: isEven ? 24 : -24,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
            },
            0.14
          );
        }
      });

      gsap.fromTo(
        '.exp-bottom-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-bottom-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => mm.revert();
  }, []);

  const scrollToMilestone = (idx: number) => {
    setActiveStep(idx);
    const el = rowRefs.current[idx];
    if (el) {
      smoothScrollTo(el, { offset: -120, duration: 0.8 });
    }
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 sm:py-24 border-t border-slate-200/70 bg-white/55 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-violet-700 mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Career History · 3.6+ Years
          </span>
          <SplitText
            text="Work Experience"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-slate-900"
            as="h2"
          />
          <BlurText delay={0.1} className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-slate-600">
            Progression from frontend internship foundations to enterprise SaaS platforms.
            <span className="hidden md:inline"> Hover or tap any card to view full details.</span>
          </BlurText>
        </div>

        {/* Interactive Career Milestone Stepper */}
        <div className="mb-12 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200/85 bg-white/95 p-1.5 shadow-xs">
            {orderedExperiences.map((exp, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => scrollToMilestone(idx)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-stepper-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl shadow-sm"
                      style={{ backgroundColor: exp.accentColor }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-[10px] opacity-80" style={{ fontFamily: 'var(--font-mono)' }}>
                      0{idx + 1}
                    </span>
                    <span>{exp.company}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Curved Animated Timeline */}
        <div className="exp-timeline-wrapper relative">
          {/* Desktop Winding S-Curve Spine + Rotating Traveling Arrow */}
          <div className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-28">
            <svg
              ref={desktopSvgRef}
              aria-hidden="true"
              className="h-full w-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 120 1000"
            >
              <defs>
                <linearGradient id="timelineCurveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="35%" stopColor="#0EA5E9" />
                  <stop offset="70%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
              </defs>

              <path
                d={DESKTOP_CURVE_PATH}
                fill="none"
                stroke="rgba(15,23,42,0.07)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />

              <path
                ref={curveDesktopRef}
                d={DESKTOP_CURVE_PATH}
                fill="none"
                stroke="url(#timelineCurveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              <path
                ref={curveFlowRef}
                d={DESKTOP_CURVE_PATH}
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="2"
                strokeDasharray="6 18"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {[
              { top: '25.5%', rotate: 62, color: '#0EA5E9' },
              { top: '50%', rotate: 118, color: '#7C3AED' },
              { top: '74.5%', rotate: 62, color: '#E11D48' },
            ].map((marker, i) => (
              <div
                key={i}
                className="exp-curve-arrow absolute left-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/90 bg-white shadow-xs"
                style={{ top: marker.top }}
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{ transform: `rotate(${marker.rotate}deg)` }}
                >
                  <path
                    d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5"
                    stroke={marker.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ))}

            <div
              ref={arrowRunnerRef}
              className="absolute z-30 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-violet-600 text-white shadow-[0_4px_14px_rgba(225,29,72,0.45)] ring-4 ring-rose-500/15"
              style={{ left: '50%', top: '1.2%', transform: 'translate(-50%, -50%) rotate(90deg)' }}
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2.5 8h10m0 0L8.5 4M12.5 8l-4 4"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="md:hidden pointer-events-none absolute left-3 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-emerald-500 via-sky-500 via-violet-500 to-rose-500 opacity-35" />

          <div className="space-y-4 md:space-y-14">
            {orderedExperiences.map((exp, idx) => {
              const isLeftCard = idx % 2 === 0;
              const isCurrent = idx === activeStep;
              const isFlipped = flippedId === exp.id;
              const isMobileExpanded = activeStep === idx;

              return (
                <div
                  key={exp.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-16 items-center"
                >
                  {/* Mobile Straight Rail Dot */}
                  <span
                    className="md:hidden absolute left-[7px] top-6 z-10 h-3 w-3 rounded-full border-2 border-white shadow-xs transition-transform duration-300"
                    style={{
                      backgroundColor: exp.accentColor,
                      transform: isMobileExpanded ? 'scale(1.25)' : 'scale(1)',
                    }}
                  />

                  {/* Waypoint Node (Desktop Curved Timeline) */}
                  <div className="exp-node-dot hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 items-center justify-center left-1/2 -translate-x-1/2">
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white shadow-md transition-transform duration-300"
                      style={{
                        backgroundColor: exp.accentColor,
                        transform: isCurrent ? 'scale(1.2)' : 'scale(1)',
                        boxShadow: isCurrent ? `0 0 0 6px ${exp.accentColor}22` : undefined,
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                  </div>

                  {/* Mobile Clean Rail Accordion Card (No arrows / no 3D flip) */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35 }}
                    className="md:hidden relative overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ backgroundColor: exp.accentColor }}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveStep(isMobileExpanded ? -1 : idx)}
                      className="w-full p-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            backgroundColor: `${exp.accentColor}14`,
                            color: exp.accentColor,
                          }}
                        >
                          0{idx + 1} · {exp.type}
                        </span>
                        <span
                          className="text-[11px] font-medium text-slate-500"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {exp.period}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3
                            className="text-[17px] font-semibold tracking-tight text-slate-900"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold" style={{ color: exp.accentColor }}>
                            {exp.company}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                            {exp.location}
                          </p>
                        </div>
                        <span
                          className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-transform duration-200 ${
                            isMobileExpanded ? 'rotate-90 text-slate-900' : ''
                          }`}
                        >
                          <ArrowRightIcon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isMobileExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-4 pb-4 pt-3">
                            <p className="text-xs leading-relaxed text-slate-600">{exp.summary}</p>
                            <ul className="mt-2.5 space-y-1.5">
                              {exp.highlights.slice(0, 3).map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2 text-xs text-slate-600 leading-snug"
                                >
                                  <span
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                    style={{ backgroundColor: exp.accentColor }}
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-3 flex flex-wrap gap-1.5 pt-2.5 border-t border-slate-100">
                              {exp.stack.slice(0, 5).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Desktop TiltedCard Flipping Column */}
                  <div
                    className={`hidden md:block relative ${
                      isLeftCard ? 'md:col-start-1 md:pr-2' : 'md:col-start-2 md:pl-2'
                    }`}
                  >
                    <div
                      className="exp-card-box"
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') setFlippedId(exp.id);
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === 'mouse') setFlippedId((prev) => (prev === exp.id ? null : prev));
                      }}
                    >
                      <TiltedCard
                        containerWidth="100%"
                        containerHeight="auto"
                        imageWidth="100%"
                        imageHeight="auto"
                        rotateAmplitude={8}
                        scaleOnHover={1.03}
                        glare={0.35}
                        glareColor={exp.accentColor}
                        shadow={0.3}
                        radius={22}
                        showTooltip={false}
                        captionText={`${exp.role} at ${exp.company}`}
                        flipped={isFlipped}
                        onFlip={(next) => setFlippedId(next ? exp.id : null)}
                        style={
                          {
                            '--tc-shadow-color': 'rgba(15, 23, 42, 0.14)',
                            '--tc-rim-color': 'rgba(15, 23, 42, 0.09)',
                            '--tc-rim-light': 'rgba(255, 255, 255, 0.95)',
                          } as CSSProperties
                        }
                        backContent={
                          <div className="relative flex h-full w-full flex-col justify-between bg-white p-5 text-left">
                            <div
                              className="absolute top-0 left-0 right-0 h-1"
                              style={{ backgroundColor: exp.accentColor }}
                            />
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1.5 pt-0.5">
                                <span
                                  className="text-[11px] font-semibold"
                                  style={{ color: exp.accentColor, fontFamily: 'var(--font-mono)' }}
                                >
                                  {exp.company} · {exp.period}
                                </span>
                                <span
                                  className="text-[10px] uppercase tracking-wider text-slate-400"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  Details
                                </span>
                              </div>

                              <p className="text-xs leading-relaxed text-slate-600 mb-2.5">
                                {exp.summary}
                              </p>

                              <ul className="space-y-1 mb-3">
                                {exp.highlights.slice(0, 3).map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2 text-[11.5px] text-slate-600 leading-snug"
                                  >
                                    <span
                                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                      style={{ backgroundColor: exp.accentColor }}
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                              {exp.stack.slice(0, 5).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        }
                      >
                        {/* Front Face: Compact Content-Sized Summary */}
                        <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-white to-slate-50/90 p-5 sm:p-6 text-left">
                          <div
                            className="absolute top-0 left-0 right-0 h-1.5"
                            style={{ backgroundColor: exp.accentColor }}
                          />

                          <div className="pt-0.5">
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  backgroundColor: `${exp.accentColor}14`,
                                  color: exp.accentColor,
                                }}
                              >
                                0{idx + 1} · {exp.type}
                              </span>

                              <span
                                className="text-[11px] font-medium text-slate-500"
                                style={{ fontFamily: 'var(--font-mono)' }}
                              >
                                {exp.period}
                              </span>
                            </div>

                            <h3
                              className="text-xl sm:text-[1.4rem] font-semibold tracking-tight text-slate-900"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {exp.role}
                            </h3>

                            <p
                              className="mt-1 text-sm font-semibold"
                              style={{ color: exp.accentColor }}
                            >
                              {exp.company}
                            </p>

                            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                              <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                              {exp.location}
                            </p>
                          </div>

                          <div className="mt-4 space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {exp.stack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-slate-700 shadow-2xs"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  {tech}
                                </span>
                              ))}
                              {exp.stack.length > 4 && (
                                <span
                                  className="rounded-lg border border-slate-200/70 bg-slate-50 px-2 py-0.5 text-[10.5px] font-medium text-slate-500"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  +{exp.stack.length - 4}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-medium text-slate-500">
                              <span style={{ fontFamily: 'var(--font-mono)' }}>
                                Hover or tap for details
                              </span>
                              <ArrowRightIcon className="w-3.5 h-3.5 text-slate-400" />
                            </div>
                          </div>
                        </div>
                      </TiltedCard>
                    </div>
                  </div>

                  {/* Opposite Date & Location Column (Desktop) */}
                  <div
                    className={`exp-date-box hidden md:flex flex-col ${
                      isLeftCard
                        ? 'md:col-start-2 md:row-start-1 md:items-start md:pl-4'
                        : 'md:col-start-1 md:row-start-1 md:items-end md:pr-4 md:text-right'
                    }`}
                  >
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-xs"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: exp.accentColor }}
                      />
                      {exp.period}
                    </span>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Key Highlights */}
        <div className="exp-bottom-grid mt-14 grid gap-6 md:grid-cols-2">
          <div className="exp-bottom-card">
            <MagicBentoCard glowColor="14, 165, 233" className="h-full">
              <GlareHover glareColor="#0EA5E9" glareOpacity={0.08} className="h-full p-6">
                <div className="flex items-center gap-2.5 text-sky-600 mb-3">
                  <GraduationCapIcon className="w-5 h-5" />
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Education
                  </span>
                </div>
                <h3
                  className="text-lg font-semibold text-slate-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {education.institution}
                </p>
                <div
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>{education.location}</span>
                  <span className="rounded-md bg-sky-50 px-2.5 py-0.5 font-semibold text-sky-700">
                    {education.period}
                  </span>
                </div>
              </GlareHover>
            </MagicBentoCard>
          </div>

          <div className="exp-bottom-card">
            <MagicBentoCard glowColor="16, 185, 129" className="h-full">
              <GlareHover glareColor="#10B981" glareOpacity={0.08} className="h-full p-6">
                <div className="flex items-center gap-2.5 text-emerald-600 mb-3">
                  <CheckIcon className="w-5 h-5" />
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Key Highlights
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlareHover>
            </MagicBentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
