import { useRef, useState } from 'react';
import { FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';
import { PROFILE } from '../data/content.js';

const linkClass =
  'flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase opacity-30 hover:opacity-80 hover:text-[#B4FBFF] transition-all duration-300 min-h-[48px]';

export default function Contact() {
  const { ref, visible } = useReveal();
  const emailRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Magnetic pull: the address drifts a quarter of the way toward the cursor.
  const handleMouseMove = (e) => {
    if (!emailRef.current) return;
    const rect = emailRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({ x: (e.clientX - cx) * 0.25, y: (e.clientY - cy) * 0.25 });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-[8vw] py-24 md:py-40 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, #B4FBFF 0%, transparent 70%)' }}
      />

      <div
        ref={ref}
        className={`w-full text-center transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
      >
        <p
          className="font-mono text-xs tracking-[0.4em] uppercase mb-12"
          style={{ color: '#B4FBFF', opacity: 0.5 }}
        >
          Contact
        </p>
        <p className="text-sm opacity-40 mb-8 font-light">Let&apos;s build something remarkable.</p>

        <a
          href={`mailto:${PROFILE.email}`}
          ref={emailRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block transition-all duration-300"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <span
            className="block hover:opacity-70 transition-opacity duration-300"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 'clamp(1.8rem, 4vw, 5rem)',
              fontWeight: 300,
              letterSpacing: '-0.04em',
              color: '#B4FBFF',
            }}
          >
            {PROFILE.email}
          </span>
        </a>

        <div
          className="mx-auto my-16 w-px h-16 opacity-20"
          style={{ background: 'linear-gradient(to bottom, #B4FBFF, transparent)' }}
        />

        <div className="flex items-center justify-center gap-12 flex-wrap">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Github aria-hidden="true" size={16} />
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Linkedin aria-hidden="true" size={16} />
            LinkedIn
          </a>
          <a href={`tel:${PROFILE.phone}`} className={linkClass}>
            <Phone aria-hidden="true" size={16} />
            {PROFILE.phone}
          </a>
          <a href={`mailto:${PROFILE.email}`} className={linkClass}>
            <Mail aria-hidden="true" size={16} />
            Email
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <FileText aria-hidden="true" size={16} />
            Résumé
          </a>
        </div>

        <p className="mt-24 font-mono text-xs tracking-[0.2em] uppercase opacity-15">
          {PROFILE.firstName} {PROFILE.lastName} · {PROFILE.location} · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
