'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
  variant?: 'rise' | 'blur' | 'chars';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export default function SplitText({
  text,
  className = '',
  style,
  delay = 0,
  stagger,
  triggerOnScroll = true,
  variant = 'rise',
  as: Tag = 'h2',
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = el.querySelectorAll('.rb-split-unit');
    if (!targets.length) return;

    const defaultStagger = variant === 'chars' ? 0.018 : 0.05;
    const fromVars: gsap.TweenVars =
      variant === 'blur'
        ? { y: 18, opacity: 0, filter: 'blur(8px)' }
        : { yPercent: 115, opacity: 0, rotateZ: 1.5 };

    const toVars: gsap.TweenVars =
      variant === 'blur'
        ? {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.75,
            stagger: stagger ?? defaultStagger,
            delay,
            ease: 'power3.out',
          }
        : {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.8,
            stagger: stagger ?? defaultStagger,
            delay,
            ease: 'power4.out',
          };

    if (triggerOnScroll) {
      toVars.scrollTrigger = {
        trigger: el,
        start: 'top 92%',
        once: true,
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, fromVars, toVars);
    }, containerRef);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll, variant, text]);

  if (variant === 'chars') {
    const words = text.split(' ');
    return (
      <Tag ref={containerRef as React.RefObject<HTMLHeadingElement>} className={className} style={{ fontFamily: 'var(--font-display)', ...style }}>
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
            {word.split('').map((char, cIdx) => (
              <span key={`${char}-${cIdx}`} className="inline-block overflow-hidden align-bottom">
                <span className="rb-split-unit inline-block will-change-transform">
                  {char}
                </span>
              </span>
            ))}
          </span>
        ))}
      </Tag>
    );
  }

  const wordList = text.split(' ');

  return (
    <Tag ref={containerRef as React.RefObject<HTMLHeadingElement>} className={className} style={{ fontFamily: 'var(--font-display)', ...style }}>
      {wordList.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`inline-block align-bottom mr-[0.25em] last:mr-0 ${
            variant === 'rise' ? 'overflow-hidden pb-[0.06em] -mb-[0.06em]' : ''
          }`}
        >
          <span className="rb-split-unit inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
