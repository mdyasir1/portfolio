'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, type ProjectItem } from '@/data/portfolio';
import { ArrowUpRightIcon, LayersIcon } from './Icons';
import ProjectGlyphSVG from './ProjectGlyphSVG';
import SpotlightCard from './reactbits/SpotlightCard';
import SplitText from './reactbits/SplitText';

const categories: Array<'All' | ProjectItem['category']> = [
  'All',
  'Enterprise SaaS',
  'API & DevTools',
  'Web Platforms',
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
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
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
              Enterprise SaaS products, multi-portal systems, freelance developer tools, and client web platforms built across 3.6+ years of professional work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-xs self-start lg:self-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {cat}
                    <span className={`text-[10px] ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={idx === 0 && selectedCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <SpotlightCard
                  spotlightColor={`${project.accentFrom}18`}
                  className="h-full p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="mb-5 rounded-2xl border border-slate-200/70 px-4 py-3.5"
                      style={{
                        background: `linear-gradient(135deg, ${project.badgeColor} 0%, rgba(255,255,255,0.96) 100%)`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase border border-slate-200/70"
                          style={{ fontFamily: 'var(--font-mono)', color: project.accentFrom }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: project.accentFrom }}
                          />
                          {project.company}
                        </span>
                        <span
                          className="text-[11px] font-medium text-slate-500"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {project.period}
                        </span>
                      </div>

                      <ProjectGlyphSVG
                        glyph={project.glyph}
                        accentFrom={project.accentFrom}
                        accentTo={project.accentTo}
                      />
                    </div>

                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h3
                          className="text-xl sm:text-[1.35rem] font-semibold tracking-tight text-slate-900"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>

                      {project.url && project.domain && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-white hover:text-rose-600"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {project.domain}
                          <ArrowUpRightIcon className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.accentFrom }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                    {project.stack.map((tech) => (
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
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
