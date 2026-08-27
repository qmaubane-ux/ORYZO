import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Register GSAP once. Safe to call in multiple components. */
export function useGsapRegister() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);
}

/** Reveal child elements with a staggered fade-up when the container scrolls into view. */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  selector = '[data-reveal]',
  options?: gsap.TweenVars & { stagger?: number }
) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll<HTMLElement>(selector);
    if (!items.length) return;

    const ctx = gsap.context(() => {
      items.forEach((item) => {
        gsap.set(item, { y: 40, opacity: 0 });
      });

      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(items, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            stagger: options?.stagger ?? 0.12,
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [selector, options]);

  return ref;
}

/** Subtly scale an image as its section scrolls through the viewport. */
export function useParallaxScale<T extends HTMLElement = HTMLDivElement>(scaleFrom = 1.15) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const img = el.querySelector<HTMLElement>('[data-parallax-img]');
    if (!img) return;

    const ctx = gsap.context(() => {
      gsap.set(img, { scale: scaleFrom });

      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(img, { scale: scaleFrom - p * (scaleFrom - 1) });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [scaleFrom]);

  return ref;
}

export { gsap, ScrollTrigger };
