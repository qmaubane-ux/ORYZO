import { STUDIO } from '@/lib/images';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
        {/* Top: big wordmark */}
        <div className="flex flex-col gap-12 border-b border-white/10 pb-16 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="font-display text-6xl tracking-[0.15em] text-bone-100 md:text-8xl lg:text-9xl">
              ORYZO
            </h2>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone-300/60">
              An independent creative studio crafting digital experiences that
              feel like places.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {/* Navigation */}
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[0.25em] text-bone-400">
                Navigation
              </p>
              <ul className="flex flex-col gap-3">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      data-cursor="hover"
                      className="text-sm text-bone-300/70 transition-colors duration-300 hover:text-accent"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[0.25em] text-bone-400">
                Social
              </p>
              <ul className="flex flex-col gap-3">
                {SOCIAL.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="hover"
                      className="text-sm text-bone-300/70 transition-colors duration-300 hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-5 text-[11px] uppercase tracking-[0.25em] text-bone-400">
                Contact
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${STUDIO.email}`}
                    data-cursor="hover"
                    className="text-sm text-bone-300/70 transition-colors duration-300 hover:text-accent"
                  >
                    {STUDIO.email}
                  </a>
                </li>
                <li className="text-sm text-bone-300/70">
                  {STUDIO.location}
                  <br />
                  {STUDIO.country}
                </li>
                <li className="text-sm text-bone-300/50">
                  Led by {STUDIO.owner}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] uppercase tracking-[0.25em] text-bone-400">
            © {STUDIO.year} ORYZO Studio. All rights reserved.
          </p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-bone-400">
            Crafted with restraint in Pretoria
          </p>
        </div>
      </div>
    </footer>
  );
}
