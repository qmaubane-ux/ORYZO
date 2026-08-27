import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { IMAGES } from '@/lib/images';

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-phil-word]');

      gsap.from(words, {
        opacity: 0.1,
        y: 60,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.5,
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'center 35%',
          scrub: 1,
        },
      });

      gsap.to('[data-phil-bg]', {
        yPercent: 20,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Faint rotating ring for atmosphere
      gsap.to('[data-phil-ring]', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-950 py-32 md:py-48"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          data-phil-bg
          src={IMAGES.fog}
          alt=""
          className="h-full w-full object-cover opacity-25 will-change-transform"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/70 to-ink-950" />
      </div>

      {/* Decorative rotating ring */}
      <div
        data-phil-ring
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vw] w-[70vw] max-h-[800px] max-w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 text-center md:px-12">
        <span className="mb-12 block text-[11px] uppercase tracking-[0.3em] text-bone-400 md:mb-20">
          06 — Philosophy
        </span>

        <h2 className="font-display font-medium leading-[0.85] text-bone-100">
          <span data-phil-word className="block text-statement md:text-[10vw]">
            LESS NOISE.
          </span>
          <span data-phil-word className="block text-statement md:text-[10vw]">
            MORE <span className="italic text-accent">IMPACT.</span>
          </span>
        </h2>

        <p className="mx-auto mt-14 max-w-xl text-sm leading-relaxed text-bone-300/60 md:mt-20 md:text-base">
          Restraint is not emptiness. It is the discipline to leave out everything
          that does not serve the experience — so what remains can be fully felt.
        </p>
      </div>
    </section>
  );
}
