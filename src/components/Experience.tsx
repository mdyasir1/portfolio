'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, education, experiences } from '@/data/portfolio';
import { CheckIcon, GraduationCapIcon, MapPinIcon } from './Icons';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const runnerRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        const length = 1000;
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-timeline-wrapper',
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.6,
          },
        });
      }

      if (runnerRef.current) {
        gsap.fromTo(
          runnerRef.current,
          { attr: { cy: 0 } },
          {
            attr: { cy: 1000 },
            ease: 'none',
            scrollTrigger: {
              trigger: '.exp-timeline-wrapper',
              start: 'top 75%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-timeline-wrapper',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 sm:py-24 border-t border-slate-200/70 bg-white/50"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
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
            Progression from frontend internship foundations to enterprise SaaS platforms and freelance developer tooling.
          </BlurText>
        </div>

        <div className="exp-timeline-wrapper relative pl-7 sm:pl-10">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 sm:left-3.5 top-2 bottom-2 h-[calc(100%-16px)] w-2 overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 4 1000"
          >
            <defs>
              <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E11D48" />
                <stop offset="40%" stopColor="#7C3AED" />
                <stop offset="75%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            <line x1="2" y1="0" x2="2" y2="1000" stroke="rgba(15,23,42,0.08)" strokeWidth="2" />
            <line
              ref={lineRef}
              x1="2"
              y1="0"
              x2="2"
              y2="1000"
              stroke="url(#timelineGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              ref={runnerRef}
              cx="2"
              cy="0"
              r="4.5"
              fill="#E11D48"
              stroke="#FFF"
              strokeWidth="1.5"
            />
          </svg>

          <div className="space-y-7">
            {experiences.map((exp) => (
              <div key={exp.id} className="exp-card relative">
                <span
                  className="absolute -left-[25px] sm:-left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: exp.accentColor }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <SpotlightCard spotlightColor={`${exp.accentColor}16`} className="p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3
                          className="text-xl font-semibold tracking-tight text-slate-900"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {exp.role}
                        </h3>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            backgroundColor: `${exp.accentColor}12`,
                            color: exp.accentColor,
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: exp.accentColor }}
                      >
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500">
                      <span
                        className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-700"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-4">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: exp.accentColor }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <SpotlightCard spotlightColor="rgba(14, 165, 233, 0.14)" className="p-6">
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
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.14)" className="p-6">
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
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
