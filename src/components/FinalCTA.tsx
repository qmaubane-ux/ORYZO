import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { STUDIO } from '@/lib/images';

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-cta-line]', {
        y: 100,
        opacity: 0,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 75%' },
      });

      gsap.from('[data-cta-btn]', {
        y: 30,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        delay: 0.4,
        scrollTrigger: { trigger: el, start: 'top 75%' },
      });

      gsap.from('[data-cta-meta]', {
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        delay: 0.6,
        scrollTrigger: { trigger: el, start: 'top 75%' },
      });

      // Pulsing glow
      gsap.to('[data-cta-glow]', {
        scale: 1.15,
        opacity: 0.08,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={root}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink-950 py-32 text-center md:py-48"
    >
      {/* Pulsing glow */}
      <div
        data-cta-glow
        className="pointer-events-none absolute left-1/2 top-1/2 h-[50vw] w-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[140px]"
      />

      {/* Grid lines */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-20 opacity-50">
        <div className="h-px w-full bg-white/[0.03]" />
        <div className="h-px w-full bg-white/[0.03]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <span data-cta-line className="block text-[11px] uppercase tracking-[0.3em] text-bone-400">
          08 — Begin
        </span>

        <h2 className="mt-10 font-display font-medium leading-[0.85] text-bone-100 md:mt-16">
          <span data-cta-line className="block text-display md:text-[9vw]">
            LET'S MAKE
          </span>
          <span data-cta-line className="block text-display italic text-accent md:text-[9vw]">
            SOMETHING
          </span>
          <span data-cta-line className="block text-display md:text-[9vw]">
            IMPOSSIBLE.
          </span>
        </h2>

        <a
          data-cta-btn
          data-cursor="open"
          href={`mailto:${STUDIO.email}`}
          className="group mt-14 inline-flex items-center gap-4 border border-bone-300/30 px-10 py-5 text-sm uppercase tracking-[0.25em] text-bone-100 transition-all duration-500 ease-cinematic hover:border-accent hover:bg-accent hover:text-ink-950 md:mt-20"
        >
          Start a project
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

        {/* Contact strip */}
        <div className="mt-16 flex flex-col items-center gap-4 md:mt-20 md:flex-row md:justify-center md:gap-12">
          <a
            data-cta-meta
            href={`mailto:${STUDIO.email}`}
            data-cursor="hover"
            className="text-sm text-bone-300/70 transition-colors duration-300 hover:text-accent"
          >
            {STUDIO.email}
          </a>
          <span data-cta-meta className="hidden text-bone-400 md:inline">/</span>
          <p data-cta-meta className="text-sm text-bone-300/70">
            {STUDIO.location}, {STUDIO.country}
          </p>
        </div>
      </div>
    </section>
  );
}
