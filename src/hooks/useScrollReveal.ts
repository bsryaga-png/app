import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal<T extends HTMLElement>(
  options?: {
    y?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    threshold?: number;
    ease?: string;
    start?: string;
  }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const {
      y = 30,
      duration = 0.6,
      delay = 0,
      ease = 'power2.out',
      start = 'top 85%',
    } = options || {};

    const tl = gsap.fromTo(
      el,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [options?.y, options?.duration, options?.delay, options?.ease, options?.start]);

  return ref;
}

export function useStaggerReveal<T extends HTMLElement>(
  childSelector: string,
  options?: {
    x?: number;
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    start?: string;
  }
) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const children = container.querySelectorAll(childSelector);

    if (prefersReduced) {
      gsap.set(children, { opacity: 1, y: 0 });
      return;
    }

    const {
      x = 0,
      y = 40,
      duration = 0.7,
      stagger = 0.1,
      ease = 'power3.out',
      start = 'top 80%',
    } = options || {};

    const fromVars: gsap.TweenVars = { opacity: 0, y };
    if (x !== 0) fromVars.x = x;

    const toVars: gsap.TweenVars = { opacity: 1, y: 0, duration, stagger, ease };
    if (x !== 0) toVars.x = 0;

    const tl = gsap.fromTo(children, fromVars, {
      ...toVars,
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tl.kill();
    };
  }, [childSelector, options?.y, options?.duration, options?.stagger, options?.ease, options?.start]);

  return containerRef;
}
