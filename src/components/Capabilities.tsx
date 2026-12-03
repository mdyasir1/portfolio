'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { capabilityGroups } from '@/data/portfolio';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import GlareHover from './reactbits/GlareHover';
import BounceCards from './reactbits/BounceCards';
import { MagicBentoCard, MagicBentoGrid } from './reactbits/MagicBento';
import { SkillIcon } from './SkillIcons';

gsap.registerPlugin(ScrollTrigger);

const glowRgbMap: Record<string, string> = {
  '#E11D48': '225, 29, 72',
  '#7C3AED': '124, 58, 237',
  '#0EA5E9': '14, 165, 233',
  '#10B981': '16, 185, 129',
};

interface BounceTab {
  id: string;
  label: string;
  accent: string;
  tint: string;
  skills: string[];
}

const bounceTabs: BounceTab[] = [
  {
    id: 'featured',
    label: 'Core Stack',
    accent: '#E11D48',
    tint: '#FFF1F2',
    skills: [
      'React.js',
      'Next.js (SSR / SSG)',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'GSAP',
      'Motion',
      'Node.js',
      'Prisma',
      'Git',
    ],
  },
  {
    id: 'frontend-core',
    label: 'Frontend',
    accent: '#E11D48',
    tint: '#FFF1F2',
    skills: capabilityGroups[0].items,
  },
  {
    id: 'ui-motion',
    label: 'UI & Motion',
    accent: '#7C3AED',
    tint: '#F5F3FF',
    skills: capabilityGroups[1].items,
  },
  {
    id: 'seo-i18n',
    label: 'SEO & i18n',
    accent: '#0EA5E9',
    tint: '#F0F9FF',
    skills: capabilityGroups[2].items,
  },
  {
    id: 'backend-apis',
    label: 'Backend & APIs',
    accent: '#10B981',
    tint: '#ECFDF5',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'REST APIs',
      'Nodemailer',
      'MongoDB',
      'MySQL',
      'Prisma',
      'Postman',
    ],
  },
  {
    id: 'dev-tools',
    label: 'Dev Tools',
    accent: '#0F172A',
    tint: '#F8FAFC',
    skills: [
      'Git',
      'GitHub',
      'Figma',
      'Docker',
      'Vercel',
      'Netlify',
      'ESLint',
    ],
  },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTabId, setActiveTabId] = useState<string>('featured');

  const currentTab = useMemo(
    () => bounceTabs.find((t) => t.id === activeTabId) ?? bounceTabs[0],
    [activeTabId]
  );

  const bounceItems = useMemo(
    () =>
      currentTab.skills.map((skillName) => ({
        alt: skillName,
        content: (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-2.5 text-center"
            style={{
              background: `linear-gradient(155deg, #ffffff 15%, ${currentTab.tint} 100%)`,
            }}
          >
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-white shadow-2xs">
              <SkillIcon name={skillName} className="w-6 h-6" />
            </div>
            <p
              className="text-[11px] font-semibold leading-tight text-slate-900 line-clamp-2 px-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {skillName}
            </p>
          </div>
        ),
      })),
    [currentTab]
  );

  const count = currentTab.skills.length;
  const cardSize = count > 9 ? 118 : 132;
  const spread = count > 9 ? 66 : 80;
  const containerWidth = Math.min(980, Math.max(540, (count - 1) * spread + cardSize + 130));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cap-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cap-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.to('.cap-icon-float', {
        y: -3,
        rotation: 4,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative py-20 sm:py-24 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-sky-700 mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Technical Stack
          </span>
          <SplitText
            text="Skills & Engineering Tools"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-slate-900"
            as="h2"
          />
          <BlurText delay={0.1} className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-600">
            Technologies and libraries I work with across frontend engineering, UI animation, API integration, and backend workflows.
          </BlurText>
        </div>

        {/* Category Selector (Desktop BounceCards & Mobile Stack Switcher) */}
        <div className="mb-5 md:mb-4 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200/85 bg-white/95 p-1 shadow-xs">
            {bounceTabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="bounce-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl shadow-sm"
                      style={{ backgroundColor: tab.accent }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.label}
                    <span className={`text-[10px] ${active ? 'text-white/80' : 'text-slate-400'}`}>
                      {tab.skills.length}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Animated Stack Switcher (Replaces overlapping BounceCards fan on mobile) */}
        <div className="md:hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="grid grid-cols-2 gap-2.5 rounded-3xl border border-slate-200/80 bg-white/90 p-3.5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]"
            >
              {currentTab.skills.map((skillName) => (
                <div
                  key={skillName}
                  className="flex items-center gap-2.5 rounded-2xl border border-slate-200/75 px-3 py-2.5 shadow-2xs"
                  style={{
                    background: `linear-gradient(135deg, #ffffff 30%, ${currentTab.tint} 100%)`,
                  }}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white">
                    <SkillIcon name={skillName} className="w-4 h-4" />
                  </div>
                  <span
                    className="text-[11.5px] font-semibold leading-tight text-slate-800 line-clamp-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {skillName}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* React Bits BounceCards Fan (Desktop & Tablet) */}
        <div className="mb-12 hidden md:flex justify-center">
          <div className="md:scale-[0.82] lg:scale-100 origin-center transition-transform">
            <BounceCards
              key={activeTabId}
              images={bounceItems}
              containerWidth={containerWidth}
              containerHeight={215}
              cardSize={cardSize}
              spread={spread}
              rotation={8}
              arc={14}
              pushDistance={56}
              hoverScale={1.1}
              bounciness={0.6}
              animationDelay={0.08}
              animationStagger={0.045}
              borderWidth={3}
              borderColor="#ffffff"
              radius={20}
              shadow
              enableHover
            />
          </div>
        </div>

        {/* 4-Pillar Icon-Rich Skill Matrix */}
        <MagicBentoGrid className="cap-grid grid gap-6 sm:grid-cols-2">
          {capabilityGroups.map((group, idx) => (
            <div key={group.id} className="cap-card">
              <MagicBentoCard
                glowColor={glowRgbMap[group.accent] || '225, 29, 72'}
                className="h-full"
              >
                <GlareHover glareColor={group.accent} glareOpacity={0.09} className="h-full p-5 sm:p-7">
                  <div
                    className="md:hidden -mx-5 -mt-5 mb-4 h-1"
                    style={{ backgroundColor: group.accent }}
                  />
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span
                        className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5"
                        style={{ fontFamily: 'var(--font-mono)', color: group.accent }}
                      >
                        {group.subtitle}
                      </span>
                      <SplitText
                        text={group.title}
                        variant="chars"
                        className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900"
                        as="h3"
                      />
                    </div>

                    <div
                      className="cap-icon-float flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70"
                      style={{ backgroundColor: group.bgTint }}
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke={group.accent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        {idx === 0 && (
                          <>
                            <rect x="3" y="3" width="7" height="7" rx="1.5" />
                            <rect x="14" y="3" width="7" height="7" rx="1.5" />
                            <rect x="3" y="14" width="7" height="7" rx="1.5" />
                            <path d="M14 17.5h7M17.5 14v7" />
                          </>
                        )}
                        {idx === 1 && (
                          <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z" />
                        )}
                        {idx === 2 && (
                          <>
                            <circle cx="12" cy="12" r="9" />
                            <path d="M3.6 9h16.8M3.6 15h16.8" />
                            <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18" />
                          </>
                        )}
                        {idx === 3 && (
                          <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13 7l-2 10" />
                        )}
                      </svg>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill, chipIdx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: Math.min(chipIdx * 0.025, 0.35) }}
                        whileHover={{ y: -2, scale: 1.04 }}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200/85 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300 hover:text-slate-900 cursor-default"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <SkillIcon name={skill} className="w-4 h-4 shrink-0" />
                        <span>{skill}</span>
                      </motion.span>
                    ))}
                  </div>
                </GlareHover>
              </MagicBentoCard>
            </div>
          ))}
        </MagicBentoGrid>
      </div>
    </section>
  );
}
