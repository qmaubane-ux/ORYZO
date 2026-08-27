import { useRevealOnScroll } from '@/lib/gsap';

const SERVICES = [
  {
    num: '01',
    title: 'DIGITAL EXPERIENCES',
    desc: 'Immersive websites, interactive narratives, and environments that translate a brand into a place you can move through.',
  },
  {
    num: '02',
    title: 'BRAND SYSTEMS',
    desc: 'Identity, typography, art direction, and the design language that holds a brand together across every surface.',
  },
  {
    num: '03',
    title: 'CREATIVE TECHNOLOGY',
    desc: 'WebGL, generative design, real-time graphics, and the engineering that makes ambitious ideas run smoothly in a browser.',
  },
  {
    num: '04',
    title: 'MOTION & INTERACTION',
    desc: 'Choreographed transitions, micro-interactions, and the movement that gives an interface its sense of life.',
  },
];

export default function Services() {
  const ref = useRevealOnScroll<HTMLDivElement>('[data-svc]', { stagger: 0.1 });

  return (
    <section className="relative bg-ink-950 py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 border-b border-white/10 pb-10 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-bone-400">
              07 — Services
            </span>
            <h2 className="mt-4 font-display text-4xl text-bone-100 md:text-6xl">
              What we make
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone-300/70">
            Four disciplines, practiced in depth. We rarely take on work that sits
            outside these — focus is part of the craft.
          </p>
        </div>

        {/* Vertical list */}
        <div ref={ref} className="flex flex-col">
          {SERVICES.map((s) => (
            <div
              key={s.num}
              data-svc
              data-cursor="hover"
              className="group relative grid grid-cols-1 gap-4 border-b border-white/10 py-10 transition-colors duration-500 last:border-b-0 hover:bg-ink-900/40 md:grid-cols-12 md:items-center md:gap-8 md:py-16"
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-bone-400 transition-colors duration-500 group-hover:text-accent md:col-span-1">
                {s.num}
              </span>

              <h3 className="font-display text-2xl text-bone-100 transition-all duration-500 ease-cinematic group-hover:translate-x-3 group-hover:text-accent md:col-span-5 md:text-5xl">
                {s.title}
              </h3>

              <p className="text-sm leading-relaxed text-bone-300/50 transition-colors duration-500 group-hover:text-bone-300/90 md:col-span-5 md:col-start-8">
                {s.desc}
              </p>

              <span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-700 ease-cinematic group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
