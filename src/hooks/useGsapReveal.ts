import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  selector?: string;
  start?: string;
}

/**
 * Attaches a gentle GSAP ScrollTrigger reveal to a container ref.
 * Uses gsap.matchMedia() to honor prefers-reduced-motion and reduce
 * travel distance on smaller mobile screens for smooth Android performance.
 */
export function useGsapReveal<T extends HTMLElement>({
  y = 24,
  duration = 0.72,
  stagger = 0.08,
  selector,
  start = 'top 86%',
}: RevealOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        const targets = selector
          ? Array.from(el.querySelectorAll<HTMLElement>(selector))
          : [el];

        if (!targets.length) return;

        gsap.fromTo(
          targets,
          { opacity: 0, y: isMobile ? Math.min(y, 16) : y },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? Math.min(duration, 0.55) : duration,
            stagger: selector ? stagger : 0,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          }
        );
      }
    );

    return () => {
      mm.revert();
    };
  }, [duration, selector, stagger, start, y]);

  return ref;
}
