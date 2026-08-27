import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'PHILOSOPHY', href: '#philosophy' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!barRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(barRef.current, {
        y: -100,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        delay: 0.3,
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        ref={barRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-cinematic ${
          scrolled
            ? 'bg-ink-950/85 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12 md:py-6">
          <a
            href="#top"
            data-cursor="hover"
            className="font-display text-2xl tracking-[0.2em] text-bone-100 transition-opacity duration-300 hover:opacity-70 md:text-3xl"
            aria-label="ORYZO home"
          >
            ORYZO
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  className="group relative text-[11px] font-medium uppercase tracking-[0.25em] text-bone-300/80 transition-colors duration-500 hover:text-bone-100"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-500 ease-cinematic group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center text-bone-100 md:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink-950 transition-all duration-700 ease-cinematic md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="font-display text-2xl tracking-[0.2em] text-bone-100">ORYZO</span>
          <button
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center text-bone-100"
            aria-label="Close menu"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-white/10 py-5 font-display text-4xl text-bone-100 transition-colors duration-300 hover:text-accent"
                style={{
                  transform: open ? 'translateY(0)' : 'translateY(20px)',
                  opacity: open ? 1 : 0,
                  transition: `transform 0.6s ease-cinematic ${0.15 + i * 0.08}s, opacity 0.6s ease ${0.15 + i * 0.08}s`,
                }}
              >
                <span className="mr-4 text-xs align-middle font-sans tracking-[0.2em] text-bone-400">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="px-8 pb-12">
          <p className="text-[11px] uppercase tracking-[0.25em] text-bone-400">
            Pretoria, South Africa
          </p>
          <a
            href="mailto:qmaubane@gmail.com"
            className="mt-2 block text-sm text-bone-300/70"
          >
            qmaubane@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
