import { useRevealOnScroll } from '@/lib/gsap';

export default function Statement() {
  const ref = useRevealOnScroll<HTMLDivElement>('[data-stmt]');

  const lines = [
    'WE BELIEVE DIGITAL',
    'EXPERIENCES SHOULD',
    'FEEL LIKE PLACES.',
  ];

  return (
    <section className="relative bg-ink-950 py-32 md:py-56">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div ref={ref}>
          <div className="mb-12 flex items-center justify-between md:mb-20">
            <p data-stmt className="text-[11px] uppercase tracking-[0.3em] text-bone-400">
              02 — Manifesto
            </p>
            <p data-stmt className="hidden text-[11px] uppercase tracking-[0.3em] text-bone-400 md:block">
              A belief, not a tagline
            </p>
          </div>

          <h2 className="font-display font-medium tracking-tight text-bone-100">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span
                  data-stmt
                  className="block text-statement md:text-[7.5vw]"
                  style={{ lineHeight: '0.95' }}
                >
                  {line}
                  {i === 2 && <span className="text-accent">.</span>}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:mt-24 md:grid-cols-3 md:gap-12 md:pt-16">
            <p data-stmt className="text-sm leading-relaxed text-bone-300/70">
              We are not a factory of templates. Every project begins with a question
              and ends with a world you can step into.
            </p>
            <p data-stmt className="text-sm leading-relaxed text-bone-300/70">
              Precision over noise. Atmosphere over decoration. We design for the
              feeling that remains after the screen goes dark.
            </p>
            <p data-stmt className="text-sm leading-relaxed text-bone-300/70">
              A small studio, deliberately so. We take on few projects each year —
              and give each one the room it deserves.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
