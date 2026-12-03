'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { profile } from '@/data/portfolio';
import SplitText from './reactbits/SplitText';

export default function About() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.about-orbit-svg', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: 'center center',
      });

      gsap.to('.about-float-badge', {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: 'sine.inOut',
      });
    }, visualRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-t border-slate-200/70 bg-white/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <div ref={visualRef} className="relative flex items-center justify-center py-6">
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full blur-2xl opacity-60"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(225,29,72,0.2), rgba(124,58,237,0.2), rgba(14,165,233,0.16))',
                }}
              />

              <svg
                className="about-orbit-svg pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="portraitRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E11D48" />
                    <stop offset="50%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#0EA5E9" />
                  </linearGradient>
                </defs>
                <circle
                  cx="160"
                  cy="160"
                  r="148"
                  stroke="url(#portraitRing)"
                  strokeWidth="1.5"
                  strokeDasharray="10 12"
                />
                <circle cx="160" cy="12" r="4.5" fill="#E11D48" />
                <circle cx="308" cy="160" r="4" fill="#7C3AED" />
                <circle cx="160" cy="308" r="3.5" fill="#0EA5E9" />
              </svg>

              <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-full border-4 border-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)] bg-slate-100">
                <Image
                  src="/yasir.png"
                  alt="M Yasir Arafath - Software Developer and Frontend Engineer in Vijayawada and Hyderabad"
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div
                className="about-float-badge absolute -top-1 right-2 sm:right-0 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-md backdrop-blur-sm"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="text-rose-600">3.6+</span> Years Exp
              </div>

              <div
                className="about-float-badge absolute bottom-3 -left-2 sm:left-0 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-md backdrop-blur-sm"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="text-violet-600">React</span> · Next.js · GSAP
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-700 mb-4"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                About Me
              </span>
              <SplitText
                text="Clean Code, Predictable UI, Real Product Impact"
                className="text-3xl sm:text-4xl font-light tracking-[-0.03em] text-slate-900 leading-tight"
                as="h2"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
              <p>
                I&apos;m <strong className="font-semibold text-slate-900">{profile.name}</strong>, a
                Software Developer from Andhra Pradesh ({profile.location}) with{' '}
                <strong className="font-semibold text-slate-900">3.6+ years</strong> of experience
                building and maintaining web applications using React.js, Next.js, TypeScript,
                JavaScript, Node.js, and modern UI engineering tools.
              </p>
              <p>
                After earning my B.Tech at{' '}
                <span className="font-medium text-slate-800">RGUKT Nuzvid (2024)</span>, I
                progressed from a Frontend Intern at{' '}
                <span className="font-medium text-slate-800">Trangla Innovations</span> in
                Hyderabad into full-time software engineering. Currently I work at{' '}
                <span className="font-medium text-slate-800">Valueleaf Ltd</span> on enterprise SaaS
                platforms (<span className="font-medium text-rose-600">Areeva</span> and{' '}
                <span className="font-medium text-violet-600">Areeva CWM</span>), alongside freelance
                frontend work on <span className="font-medium text-sky-600">KERO</span>.
              </p>
              <p>
                Across frontend architecture, UI engineering, API integration and testing, and
                backend integrations with Node.js, Express, Prisma, MySQL, and Nodemailer, I focus
                on maintainable code, multilingual interfaces (<code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">next-intl</code>),
                and structured data (<code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">JSON-LD</code> for SEO and AEO). I collaborate with teams across Vijayawada, Guntur, Machilipatnam, Nuzvid, Hyderabad, Telangana, Andhra Pradesh, Bangalore, and remote roles worldwide.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
                  Languages
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  English, Telugu, Hindi
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
                  Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  UI Architecture &amp; SaaS
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
                  Availability
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-600">
                  Open to Opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
