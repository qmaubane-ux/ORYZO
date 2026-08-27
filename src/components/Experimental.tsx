import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { IMAGES, STUDIO } from '@/lib/images';

export default function Experimental() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Clip-path reveal for the portrait image
      gsap.fromTo(
        '[data-exp-img-wrap]',
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.6,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 75%' },
        }
      );

      gsap.fromTo(
        '[data-exp-img]',
        { scale: 1.25 },
        {
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Background liquid image drifts opposite
      gsap.to('[data-exp-bg]', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text stagger
      gsap.from('[data-exp-text]', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 60%' },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-ink-900 py-24 md:py-40">
      {/* Background liquid image — very faint, parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          data-exp-bg
          src={IMAGES.experimental}
          alt=""
          className="h-[120%] w-full object-cover opacity-[0.08] will-change-transform"
          loading="lazy"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* Portrait image */}
          <div className="md:col-span-5 lg:col-span-4">
            <div data-exp-img-wrap className="overflow-hidden">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  data-exp-img
                  src={IMAGES.storyPortrait}
                  alt="Experimental study"
                  className="h-full w-full object-cover will-change-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
              </div>
            </div>
            <p data-exp-text className="mt-4 text-[11px] uppercase tracking-[0.25em] text-bone-400">
              Fig. 01 — Study in motion
            </p>
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center md:col-span-7 lg:col-span-7 md:col-start-7">
            <span data-exp-text className="text-[11px] uppercase tracking-[0.3em] text-bone-400">
              05 — Experiment
            </span>
            <h2 data-exp-text className="mt-6 font-display text-4xl leading-[0.95] text-bone-100 md:text-7xl">
              The boundary between
              <span className="block italic text-accent">image and interface</span>
              is where we work.
            </h2>
            <p data-exp-text className="mt-8 max-w-lg text-sm leading-relaxed text-bone-300/80 md:text-base">
              Every project is an experiment in how far a surface can be pushed
              before it becomes something else entirely. We treat the screen as
              a material — something to be shaped, lit, and allowed to breathe.
            </p>

            <div data-exp-text className="mt-10 flex items-center gap-6">
              <a
                href="#contact"
                data-cursor="hover"
                className="group inline-flex items-center gap-3 border-b border-bone-300/30 pb-2 text-sm uppercase tracking-[0.2em] text-bone-100 transition-colors duration-500 hover:border-accent hover:text-accent"
              >
                Begin a study
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </a>
              <span className="text-[11px] uppercase tracking-[0.25em] text-bone-400">
                Led by {STUDIO.owner}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
