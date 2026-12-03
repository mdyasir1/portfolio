'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

const BottomThemeContext = createContext(false);

export function useBottomDark(): boolean {
  return useContext(BottomThemeContext);
}

export default function BottomDarkSection({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'start 20%'],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.35, 0.72, 1],
    ['#f8f9fc', '#1e293b', '#0f172a', '#060912']
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsDark(scrollYProgress.get() >= 0.25);
    });
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextDark = latest >= 0.25;
    setIsDark((prev) => (prev === nextDark ? prev : nextDark));
  });

  return (
    <BottomThemeContext.Provider value={isDark}>
      <motion.div
        ref={sectionRef}
        style={{ backgroundColor }}
        className="relative transition-colors"
      >
        {children}
      </motion.div>
    </BottomThemeContext.Provider>
  );
}
