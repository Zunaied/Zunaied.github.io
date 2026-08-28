import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/content.js';

/** Sticky bar that only appears once you have scrolled past the hero and are heading back up. */
export default function Nav({ scrollDir }) {
  const [goingUp, setGoingUp] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setGoingUp(scrollDir === 'up');
    setScrolled(window.scrollY > 80);
  }, [scrollDir]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const shown = goingUp && scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        shown ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
      aria-label="Primary"
      inert={shown ? undefined : ""}
      style={{
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        background: 'rgba(10,10,11,0.7)',
        borderBottom: '1px solid rgba(180,251,255,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-xs tracking-[0.3em] text-[#B4FBFF] uppercase opacity-70">
          RZT
        </span>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-[0.2em] uppercase text-[#E4E4E7] opacity-50 hover:opacity-100 hover:text-[#B4FBFF] transition-all duration-300 py-3 -my-3"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex md:hidden items-center gap-5">
          {['#projects', '#contact'].map((href) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs tracking-[0.15em] uppercase opacity-50 hover:opacity-100 hover:text-[#B4FBFF] transition-all duration-300 py-3 -my-3"
            >
              {href.replace('#', '')}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
