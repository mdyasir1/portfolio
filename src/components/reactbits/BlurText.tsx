'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BlurTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  triggerOnScroll?: boolean;
  as?: 'p' | 'div' | 'span';
}

export default function BlurText({
  children,
  className = '',
  delay = 0,
  triggerOnScroll = true,
  as: Tag = 'p',
}: BlurTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const toVars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.75,
        delay,
        ease: 'power3.out',
      };

      if (triggerOnScroll) {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 92%',
          once: true,
        };
      }

      gsap.fromTo(
        el,
        { y: 18, opacity: 0, filter: 'blur(6px)' },
        toVars
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, triggerOnScroll]);

  return (
    <Tag ref={ref as React.RefObject<HTMLParagraphElement>} className={className}>
      {children}
    </Tag>
  );
}
