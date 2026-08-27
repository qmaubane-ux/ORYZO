import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

const WORDS = ['DESIGN', 'MOTION', 'CULTURE', 'TECHNOLOGY'];

export default function HorizontalTypography() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;

    const track = el.querySelector('[data-h-track]');
    if (!track) return;

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative h-screen w-full overflow-hidden bg-ink-950"
    >
      {/* Faint grid lines for depth */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-20">
        <div className="h-px w-full bg-white/[0.04]" />
        <div className="h-px w-full bg-white/[0.04]" />
      </div>

      {/* Horizontal track — desktop */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 md:flex">
        <div data-h-track className="flex items-center gap-[0.15em] whitespace-nowrap will-change-transform">
          {WORDS.map((w, i) => (
            <span key={i} className="flex items-center gap-[0.15em]">
              <span className="font-display font-medium text-[20vw] leading-none text-bone-100 md:text-[16vw]">
                {w}
              </span>
              <span className="font-display text-[16vw] leading-none text-accent/40 md:text-[12vw]">
                /
              </span>
            </span>
          ))}
          {/* trailing tag */}
          <span className="ml-12 flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-bone-400">
            <span>The four currents</span>
            <span className="text-accent">that run through every project</span>
          </span>
        </div>
      </div>

      {/* Mobile: simplified vertical stack */}
      <div className="flex h-full flex-col items-center justify-center gap-4 px-6 md:hidden">
        <span className="text-[11px] uppercase tracking-[0.3em] text-bone-400">The four currents</span>
        {WORDS.map((w) => (
          <span key={w} className="font-display text-4xl text-bone-100">
            {w}
          </span>
        ))}
      </div>

      {/* Side labels */}
      <div className="pointer-events-none absolute bottom-8 left-6 text-[11px] uppercase tracking-[0.3em] text-bone-400 md:left-12">
        Scroll to explore
      </div>
      <div className="pointer-events-none absolute bottom-8 right-6 text-[11px] uppercase tracking-[0.3em] text-bone-400 md:right-12">
        04 — Currents
      </div>
    </section>
  );
}
