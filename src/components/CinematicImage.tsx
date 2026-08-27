import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { IMAGES } from '@/lib/images';

export default function CinematicImage() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cine-frame]',
        { clipPath: 'inset(15% 20% 15% 20%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'center 50%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '[data-cine-img]',
        { scale: 1.35 },
        {
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'center 50%',
            scrub: 1,
          },
        }
      );

      gsap.from('[data-cine-text]', {
        y: 70,
        opacity: 0,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'center 70%' },
      });

      // Label reveal
      gsap.from('[data-cine-label]', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="relative bg-ink-950 py-24 md:py-40">
      {/* Section label */}
      <div className="mx-auto mb-12 flex max-w-[1600px] items-center justify-between px-6 md:mb-20 md:px-12">
        <span data-cine-label className="text-[11px] uppercase tracking-[0.3em] text-bone-400">01 — Atmosphere</span>
        <span data-cine-label className="hidden text-[11px] uppercase tracking-[0.3em] text-bone-400 md:block">
          The space between
        </span>
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
        {/* Image frame that expands */}
        <div data-cine-frame className="relative overflow-hidden">
          <div className="aspect-[16/10] md:aspect-[21/9]">
            <img
              data-cine-img
              src={IMAGES.cinematic}
              alt="Architectural light and shadow"
              className="h-full w-full object-cover will-change-transform"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 bg-ink-950/25" />
          {/* Corner ticks for editorial feel */}
          <div className="absolute left-5 top-5 h-4 w-4 border-l border-t border-bone-100/30" />
          <div className="absolute right-5 top-5 h-4 w-4 border-r border-t border-bone-100/30" />
          <div className="absolute bottom-5 left-5 h-4 w-4 border-b border-l border-bone-100/30" />
          <div className="absolute bottom-5 right-5 h-4 w-4 border-b border-r border-bone-100/30" />
        </div>

        {/* Overlapping editorial text */}
        <div
          data-cine-text
          className="relative z-10 -mt-24 max-w-xl bg-ink-950/95 p-8 md:-mt-32 md:p-12 lg:max-w-2xl"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-accent">Approach</p>
          <h2 className="mt-5 font-display text-3xl leading-tight text-bone-100 md:text-5xl">
            Atmosphere is the first material we work with.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-bone-300/80 md:text-base">
            Before a single pixel is placed, we study the feeling a space should hold.
            Light, silence, tension, breath — the qualities that make a room memorable
            are the same ones that make a screen feel alive.
          </p>
        </div>
      </div>
    </section>
  );
}
