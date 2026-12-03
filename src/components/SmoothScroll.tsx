'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function smoothScrollTo(
  target: string | HTMLElement,
  options?: { offset?: number; duration?: number }
) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.05,
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
  window.scrollTo({ top, behavior: 'smooth' });
}

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      anchors: true,
    });

    activeLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
    };
  }, []);

  return null;
}
