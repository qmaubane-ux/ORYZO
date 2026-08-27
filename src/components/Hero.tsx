import { useLayoutEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { IMAGES, STUDIO } from '@/lib/images';

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Opening sequence: image expands from a narrow band
      tl.fromTo(
        '[data-hero-image-wrap]',
        { clipPath: 'inset(35% 0% 35% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'power3.out' }
      )
        .from(
          '[data-hero-image]',
          { scale: 1.3, duration: 2.4, ease: 'power3.out' },
          '<'
        )
        .from(
          '[data-hero-overlay]',
          { opacity: 0, duration: 1.4 },
          '-=1.6'
        )
        // Letters rise from behind a mask
        .from(
          '[data-hero-letter]',
          {
            yPercent: 120,
            duration: 1.5,
            stagger: 0.07,
            ease: 'power5.out',
          },
          '-=1.4'
        )
        // Outline ghost letters drift in behind
        .from(
          '[data-hero-ghost]',
          { opacity: 0, scale: 1.1, duration: 2, ease: 'power2.out' },
          '-=1.2'
        )
        .from(
          '[data-hero-sub]',
          { y: 30, opacity: 0, duration: 1.1 },
          '-=0.8'
        )
        .from(
          '[data-hero-meta]',
          { y: 20, opacity: 0, duration: 0.9, stagger: 0.12 },
          '-=0.7'
        )
        .from(
          '[data-hero-divider]',
          { scaleX: 0, duration: 1, ease: 'power3.inOut' },
          '-=0.6'
        )
        .from(
          '[data-hero-scroll]',
          { opacity: 0, duration: 0.8 },
          '-=0.3'
        );

      // Scroll parallax
      gsap.to('[data-hero-image]', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-ghost]', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-content]', {
        yPercent: -35,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const letters = 'ORYZO'.split('');

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-950"
    >
      {/* Background image with clip-path reveal */}
      <div data-hero-image-wrap className="absolute inset-0 overflow-hidden">
        <img
          data-hero-image
          src={IMAGES.hero}
          alt=""
          className="h-full w-full object-cover object-center will-change-transform"
          loading="eager"
        />
      </div>

      {/* Layered overlays */}
      <div data-hero-overlay className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/20 to-ink-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/50 via-transparent to-ink-950/40" />

      {/* Ghost outline wordmark — sits behind the main letters */}
      <h2
        data-hero-ghost
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[28vw] leading-none text-transparent will-change-transform md:text-[22vw]"
        style={{
          WebkitTextStroke: '1px rgba(245,245,244,0.08)',
        }}
        aria-hidden
      >
        ORYZO
      </h2>

      {/* Content */}
      <div
        data-hero-content
        className="relative z-10 flex h-full flex-col justify-between px-6 pb-10 pt-28 md:px-12 md:pb-14 md:pt-32"
      >
        {/* Top meta row */}
        <div className="flex items-start justify-between">
          <div data-hero-meta className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-[0.3em] text-bone-300/60 md:text-[11px]">
              {STUDIO.location} / {STUDIO.country}
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-bone-300/60 md:text-[11px]">
              Independent Creative Studio
            </span>
          </div>
          <div data-hero-meta className="hidden text-right md:block">
            <span className="block text-[10px] uppercase tracking-[0.3em] text-bone-300/60 md:text-[11px]">
              {STUDIO.year}
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-accent md:text-[11px]">
              Selected commissions
            </span>
          </div>
        </div>

        {/* Main title */}
        <div className="flex flex-col items-center">
          <h1 className="font-display font-medium text-bone-100 text-mega text-center select-none">
            {letters.map((l, i) => (
              <span key={i} className="reveal-line inline-block">
                <span data-hero-letter className="reveal-line-inner inline-block">
                  {l}
                </span>
              </span>
            ))}
          </h1>

          <div
            data-hero-divider
            className="mt-5 h-px w-24 origin-center bg-accent/40 md:mt-7 md:w-32"
          />

          <p
            data-hero-sub
            className="mt-5 max-w-md text-center text-sm leading-relaxed text-bone-300/80 md:mt-7 md:text-base"
          >
            We build digital experiences that feel like places — immersive, considered, and quietly unforgettable.
          </p>
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between">
          <div data-hero-meta className="hidden md:block">
            <p className="text-[10px] uppercase tracking-[0.3em] text-bone-300/50">
              25°44'S / 28°11'E
            </p>
          </div>

          <a
            data-hero-scroll
            href="#about"
            className="group flex flex-col items-center gap-2 text-bone-300/70 transition-colors duration-500 hover:text-bone-100"
            data-cursor="hover"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <ArrowDown
              size={15}
              strokeWidth={1.5}
              className="animate-bounce"
              style={{ animationDuration: '2.5s' }}
            />
          </a>

          <div data-hero-meta className="hidden md:block">
            <p className="text-right text-[10px] uppercase tracking-[0.3em] text-bone-300/50">
              Film · Design · Code
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
