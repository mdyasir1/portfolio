'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { profile } from '@/data/portfolio';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';

export default function About() {
  const visualRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.about-prism-back', {
        rotation: -8,
        y: -5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.about-prism-mid', {
        rotation: 6,
        y: 5,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, visualRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || (typeof window !== 'undefined' && window.innerWidth < 768)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-t border-slate-200/70 bg-white/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <motion.div
            ref={visualRef}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex items-center justify-center py-6"
          >
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              className="relative h-72 w-72 sm:h-80 sm:w-80 flex items-center justify-center [perspective:900px]"
            >
              {/* Soft Ambient Aura */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-[2.5rem] blur-2xl opacity-55"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(225,29,72,0.22), rgba(124,58,237,0.2), rgba(14,165,233,0.18))',
                }}
              />

              {/* Layered Kinetic Glass Prism Cards */}
              <div
                aria-hidden="true"
                className="about-prism-back pointer-events-none absolute inset-4 rounded-[2.25rem] border border-rose-200/70 bg-gradient-to-br from-rose-500/12 via-violet-500/10 to-sky-500/12 shadow-[0_18px_40px_-16px_rgba(225,29,72,0.2)] -rotate-5"
              />
              <div
                aria-hidden="true"
                className="about-prism-mid pointer-events-none absolute inset-5 rounded-[2.15rem] border border-white/80 bg-white/45 backdrop-blur-md shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)] rotate-4"
              />

              {/* 3D Interactive Portrait Frame */}
              <div
                className="relative h-60 w-60 sm:h-68 sm:w-68 overflow-hidden rounded-[2rem] border-2 border-white/95 bg-slate-100 shadow-[0_24px_55px_-15px_rgba(15,23,42,0.24)] transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.active ? 1.02 : 1})`,
                }}
              >
                <Image
                  src="/yasir.png"
                  alt="M Yasir Arafath - Software Developer and Frontend Engineer in Vijayawada and Hyderabad"
                  fill
                  sizes="(max-width: 640px) 240px, 272px"
                  className="object-cover object-top"
                  priority
                />

                {/* Subtle Soft Gloss Highlight (Desktop Hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.active ? 0.55 : 0,
                    background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.42), transparent 65%)`,
                  }}
                />

                {/* Bottom Studio Gradient Accent Strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rose-500 via-violet-500 to-sky-500"
                />
              </div>
            </div>
          </motion.div>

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
              <BlurText delay={0.05}>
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
                , a Software Developer from Andhra Pradesh ({profile.location}) with{' '}
                <strong className="font-semibold text-slate-900">3.6+ years</strong> of experience
                building and maintaining web applications using React.js, Next.js, TypeScript,
                JavaScript, Node.js, and modern UI engineering tools.
              </BlurText>
              <BlurText delay={0.14}>
                After earning my B.Tech at{' '}
                <span className="font-medium text-slate-800">RGUKT Nuzvid (2024)</span>, I
                progressed from a Frontend Intern at{' '}
                <span className="font-medium text-slate-800">Trangla Innovations</span> in
                Hyderabad into full-time software engineering. Currently I work at{' '}
                <span className="font-medium text-slate-800">Valueleaf Ltd</span> on enterprise SaaS
                platforms (<span className="font-medium text-rose-600">Areeva</span> and{' '}
                <span className="font-medium text-violet-600">Areeva CWM</span>), alongside freelance
                frontend work on <span className="font-medium text-sky-600">KERO</span>.
              </BlurText>
              <BlurText delay={0.22}>
                Across frontend architecture, UI engineering, API integration and testing, and
                backend integrations with Node.js, Express, Prisma, MySQL, MongoDB, and Nodemailer,
                I focus on maintainable code, multilingual interfaces (
                <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">
                  next-intl
                </code>
                ), and structured data (
                <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">
                  JSON-LD
                </code>{' '}
                for SEO and AEO).
              </BlurText>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80">
              <div>
                <p
                  className="text-xs uppercase tracking-wider text-slate-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Languages
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  English, Telugu, Hindi
                </p>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-wider text-slate-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  UI Architecture &amp; SaaS
                </p>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-wider text-slate-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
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
