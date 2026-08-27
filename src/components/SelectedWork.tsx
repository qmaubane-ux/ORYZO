import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { IMAGES } from '@/lib/images';

export default function SelectedWork() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-work-item]').forEach((item) => {
        const img = item.querySelector('[data-work-img]');
        const overlay = item.querySelector('[data-work-overlay]');

        gsap.from(item.querySelector('[data-work-meta]'), {
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 88%' },
        });

        gsap.from(item.querySelector('[data-work-img-wrap]'), {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: item, start: 'top 88%' },
        });

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }

        if (overlay) {
          gsap.fromTo(
            overlay,
            { opacity: 0.4 },
            {
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const projects = IMAGES.works;

  return (
    <section id="work" ref={root} className="relative bg-ink-950 py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 border-b border-white/10 pb-10 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-bone-400">
              03 — Selected Work
            </span>
            <h2 className="mt-4 font-display text-4xl text-bone-100 md:text-6xl">
              A quiet archive
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone-300/70">
            Four projects from recent seasons. Each one an attempt to make the
            digital feel tangible.
          </p>
        </div>

        {/* Projects — asymmetric */}
        <div className="flex flex-col gap-20 md:gap-36">
          {projects.map((p, i) => {
            const isOdd = i % 2 === 1;
            const isPortrait = i === 1 || i === 3;

            return (
              <article
                key={p.title}
                data-work-item
                className="group block"
              >
                <div className={`flex flex-col gap-6 md:gap-10 ${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                  {/* Image */}
                  <a
                    href="#contact"
                    data-cursor="view"
                    className={`relative block overflow-hidden ${
                      isPortrait ? 'md:w-[42%]' : 'md:w-[60%]'
                    }`}
                  >
                    <div data-work-img-wrap className="overflow-hidden">
                      <div className={`overflow-hidden ${isPortrait ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}>
                        <img
                          data-work-img
                          src={p.src}
                          alt={p.title}
                          className="h-full w-full object-cover will-change-transform transition-transform duration-[1.4s] ease-cinematic group-hover:scale-[1.06]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div data-work-overlay className="absolute inset-0 bg-ink-950/50 transition-opacity duration-700 group-hover:bg-ink-950/0" />
                  </a>

                  {/* Meta */}
                  <div
                    data-work-meta
                    className={`flex flex-col justify-end md:pb-8 ${
                      isPortrait ? 'md:w-[50%]' : 'md:w-[35%]'
                    } ${isOdd ? 'md:items-start' : 'md:items-end md:text-right'}`}
                  >
                    <span className="text-[11px] uppercase tracking-[0.3em] text-accent">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-3xl leading-tight text-bone-100 transition-all duration-500 ease-cinematic group-hover:text-accent group-hover:translate-x-1 md:text-6xl">
                      {p.title}
                    </h3>
                    <div className={`mt-4 flex flex-col gap-1 ${isOdd ? '' : 'md:items-end'}`}>
                      <p className="text-sm uppercase tracking-[0.2em] text-bone-300/60">
                        {p.category}
                      </p>
                      <p className="text-sm text-bone-400">{p.year}</p>
                    </div>
                    {/* Reveal line on hover */}
                    <span className={`mt-6 h-px w-12 bg-bone-300/30 transition-all duration-700 ease-cinematic group-hover:w-24 group-hover:bg-accent ${isOdd ? '' : 'md:self-end'}`} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
