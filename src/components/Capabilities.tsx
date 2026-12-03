'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { capabilityGroups } from '@/data/portfolio';
import SplitText from './reactbits/SplitText';
import SpotlightCard from './reactbits/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cap-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cap-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative py-20 sm:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-sky-700 mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Technical Stack
          </span>
          <SplitText
            text="Skills & Tools"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-slate-900"
            as="h2"
          />
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-600">
            Technologies and practices I use day to day across component systems, state management, animation, internationalization, and SEO.
          </p>
        </div>

        <div className="cap-grid grid gap-6 sm:grid-cols-2">
          {capabilityGroups.map((group, idx) => (
            <div key={group.id} className="cap-card">
              <SpotlightCard spotlightColor={`${group.accent}1A`} className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span
                      className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5"
                      style={{ fontFamily: 'var(--font-mono)', color: group.accent }}
                    >
                      0{idx + 1} / {group.subtitle}
                    </span>
                    <h3
                      className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {group.title}
                    </h3>
                  </div>

                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70"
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
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
