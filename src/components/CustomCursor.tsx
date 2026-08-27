import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

type CursorMode = 'default' | 'hover' | 'view' | 'open';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on fine-pointer devices that support hover
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('cursor-none');

    const dot = dotRef.current!;
    const label = labelRef.current!;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const render = { x: pos.x, y: pos.y };
    let mode: CursorMode = 'default';
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;

      const t = e.target as HTMLElement;
      const interactive = t.closest('[data-cursor]') as HTMLElement | null;

      const next: CursorMode = interactive
        ? (interactive.dataset.cursor as CursorMode)
        : t.closest('a, button')
          ? 'hover'
          : 'default';

      if (next !== mode) {
        mode = next;
        applyMode(mode);
      }
    };

    const applyMode = (m: CursorMode) => {
      switch (m) {
        case 'hover':
          gsap.to(dot, { width: 48, height: 48, borderColor: 'rgba(196,184,154,0.8)', backgroundColor: 'transparent', duration: 0.4, ease: 'power3.out' });
          gsap.to(label, { opacity: 0, duration: 0.2 });
          break;
        case 'view':
        case 'open':
          gsap.to(dot, { width: 90, height: 90, borderColor: 'rgba(196,184,154,0)', backgroundColor: 'rgba(196,184,154,0.95)', duration: 0.4, ease: 'power3.out' });
          label.textContent = m === 'view' ? 'VIEW' : 'OPEN';
          gsap.to(label, { opacity: 1, duration: 0.3, delay: 0.1 });
          break;
        default:
          gsap.to(dot, { width: 12, height: 12, borderColor: 'rgba(245,245,244,0.5)', backgroundColor: 'transparent', duration: 0.4, ease: 'power3.out' });
          gsap.to(label, { opacity: 0, duration: 0.2 });
      }
    };

    const onLeave = () => gsap.to([dot, label], { opacity: 0, duration: 0.3 });
    const onEnter = () => gsap.to([dot, label], { opacity: 1, duration: 0.3 });

    const tick = () => {
      render.x += (pos.x - render.x) * 0.18;
      render.y += (pos.y - render.y) * 0.18;
      const w = dot.offsetWidth;
      const h = dot.offsetHeight;
      gsap.set(dot, { x: render.x - w / 2, y: render.y - h / 2 });
      gsap.set(label, { x: render.x - label.offsetWidth / 2, y: render.y - label.offsetHeight / 2 });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(tick);
    applyMode('default');

    return () => {
      document.documentElement.classList.remove('cursor-none');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="oryzo-cursor" style={{ width: 12, height: 12, opacity: 0 }} />
      <span ref={labelRef} className="oryzo-cursor__label" />
    </>
  );
}
