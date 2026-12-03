'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/portfolio';
import { ArrowRightIcon, ArrowUpRightIcon, LayersIcon } from './Icons';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import CardSwap, { Card, type CardSwapHandle } from './reactbits/CardSwap';

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isListHovered, setIsListHovered] = useState(false);
  const swapRef = useRef<CardSwapHandle>(null);

  const selectProject = (idx: number) => {
    setActiveIndex(idx);
    swapRef.current?.goTo(idx);
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Clean Header (No Tabs, No Grid Toggle) */}
        <div className="mb-10 sm:mb-12">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-rose-50/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-rose-600 mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <LayersIcon className="w-3.5 h-3.5" />
            Selected Work
          </div>
          <SplitText
            text="Production Projects & Platforms"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-slate-900 leading-tight"
            as="h2"
          />
          <BlurText delay={0.08} className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            Enterprise SaaS products, multi-portal systems, freelance developer tools, and client web platforms built across 3.6+ years of professional work.
          </BlurText>
        </div>

        {/* Card Stack Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] gap-10 lg:gap-12 items-center">
          {/* Left Interactive Project List (Hover or Click selects card) */}
          <div
            className="space-y-2"
            onMouseEnter={() => setIsListHovered(true)}
            onMouseLeave={() => setIsListHovered(false)}
          >
            {projects.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => selectProject(idx)}
                  onFocus={() => selectProject(idx)}
                  onClick={() => selectProject(idx)}
                  className={`group relative w-full text-left rounded-2xl px-4 py-3.5 transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'border-slate-200/90 bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]'
                      : 'border-transparent hover:border-slate-200/60 hover:bg-white/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-index-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-full"
                      style={{ backgroundColor: project.accentFrom }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-3 pl-2">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="text-xs font-semibold tabular-nums shrink-0"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: isSelected ? project.accentFrom : '#94A3B8',
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-base font-semibold tracking-tight truncate ${
                            isSelected ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {project.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {project.subtitle} · {project.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.domain && (
                        <span
                          className="hidden sm:inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-600"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {project.domain}
                        </span>
                      )}
                        <ArrowRightIcon
                          className={`w-3.5 h-3.5 transition-transform ${
                            isSelected ? 'translate-x-0.5 text-slate-900' : 'text-slate-300 group-hover:text-slate-500'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Mobile Inline Project Details (replaces CardSwap on small screens) */}
                    {isSelected && (
                      <div className="md:hidden mt-3.5 pt-3 border-t border-slate-100 pl-2 space-y-2.5 text-left">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="text-[11px] font-medium text-slate-500"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {project.period}
                          </span>
                          {project.url && project.domain && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {project.domain}
                              <ArrowUpRightIcon className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600">{project.summary}</p>
                        <ul className="space-y-1">
                          {project.highlights.slice(0, 2).map((item) => (
                            <li key={item} className="flex items-start gap-2 text-[11.5px] text-slate-600 leading-snug">
                              <span
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: project.accentFrom }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.stack.slice(0, 5).map((tech) => (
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
                    )}
                </button>
              );
            })}

            <div className="pt-3 pl-2">
              <span
                className="text-xs text-slate-400"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                0{activeIndex + 1} / 0{projects.length} ·{' '}
                <span className="hidden md:inline">Hover, click, or drag cards</span>
                <span className="md:hidden">Tap any project to expand details</span>
              </span>
            </div>
          </div>

          {/* Right: React Bits Spring-Physics CardSwap Stack (Hidden on Mobile) */}
          <div className="hidden md:flex items-center justify-center min-h-[420px]">
            <CardSwap
              ref={swapRef}
              width={480}
              height={345}
              cardDistance={38}
              verticalDistance={38}
              depth={70}
              skewAmount={4}
              visibleCards={4}
              cardRadius={20}
              delay={4200}
              speed={1}
              bounce={0.35}
              parallax={0.45}
              hoverSpread={0.12}
              dim={0.32}
              theme="light"
              autoplay={!isListHovered}
              pauseOnHover
              draggable
              onChange={(idx) => setActiveIndex(idx)}
            >
              {projects.map((project) => (
                <Card key={project.id} className="flex flex-col">
                  <div
                    className="h-1.5 w-full shrink-0"
                    style={{
                      background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
                    }}
                  />
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between overflow-hidden">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              backgroundColor: `${project.accentFrom}14`,
                              color: project.accentFrom,
                            }}
                          >
                            {project.company}
                          </span>
                          <span
                            className="text-[11px] text-slate-500"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {project.period}
                          </span>
                        </div>

                        {project.url && project.domain && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-rose-600"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {project.domain}
                            <ArrowUpRightIcon className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      <h3
                        className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {project.subtitle}
                      </p>

                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-600 line-clamp-2">
                        {project.summary}
                      </p>

                      <ul className="mt-2.5 space-y-1 border-t border-slate-100 pt-2.5">
                        {project.highlights.slice(0, 2).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[11.5px] text-slate-600 leading-snug">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                              style={{ backgroundColor: project.accentFrom }}
                            />
                            <span className="line-clamp-2">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5 pt-2.5 border-t border-slate-100">
                      {project.stack.slice(0, 6).map((tech) => (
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
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}
