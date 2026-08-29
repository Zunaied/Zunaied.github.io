import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/content.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Soft cyan orb that trails the cursor across the hero.
  const handleMouseMove = (e) => {
    if (!glowRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate(${x - 120}px, ${y - 120}px)`;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#0A0A0B' }}
    >
      <div
        className="absolute left-[15vw] top-0 bottom-0 w-px opacity-20"
        style={{ background: 'linear-gradient(to bottom, transparent, #B4FBFF, transparent)' }}
      />
      <div
        className="absolute right-[15vw] top-0 bottom-0 w-px opacity-20"
        style={{ background: 'linear-gradient(to bottom, transparent, #B4FBFF, transparent)' }}
      />

      <div
        ref={glowRef}
        className="pointer-events-none absolute w-60 h-60 rounded-full z-20 transition-transform duration-75"
        style={{
          background: 'radial-gradient(circle, rgba(180,251,255,0.04) 0%, transparent 70%)',
          border: '1px solid rgba(180,251,255,0.12)',
          filter: 'blur(2px)',
        }}
      />

      <div
        className={`absolute top-16 left-[8vw] z-10 transition-all duration-1000 ${
          entered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        }`}
      >
        <span
          className="font-heading text-[clamp(1rem,2.5vw,2rem)] tracking-[0.4em] uppercase text-[#E4E4E7] opacity-30 font-light"
          style={{ fontFamily: "'Inter Tight', sans-serif" }}
        >
          {PROFILE.lastName}
        </span>
      </div>
      <div
        className={`absolute bottom-16 right-[8vw] z-10 transition-all duration-1000 delay-200 ${
          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span
          className="font-heading text-[clamp(1rem,2.5vw,2rem)] tracking-[0.4em] uppercase text-[#E4E4E7] opacity-30 font-light"
          style={{ fontFamily: "'Inter Tight', sans-serif" }}
        >
          {PROFILE.firstName}
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-8">
        <div
          className={`relative mb-12 transition-all duration-1000 delay-300 ${
            entered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <div
            className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden"
            style={{
              border: '1px solid rgba(180,251,255,0.15)',
              boxShadow: '0 0 80px rgba(180,251,255,0.06), 0 0 160px rgba(180,251,255,0.03)',
            }}
          >
            <img
              src={PROFILE.photo}
              alt={`${PROFILE.firstName} ${PROFILE.lastName}, ${PROFILE.jobTitle}`}
              width="864"
              height="1020"
              fetchpriority="high"
              decoding="async"
              className="w-full h-full object-cover object-top transition-all duration-700"
            />
          </div>
          <div
            className="absolute inset-0 rounded-full animate-pulse"
            style={{ boxShadow: '0 0 40px rgba(180,251,255,0.08)' }}
          />
        </div>

        <h1
          className={`transition-all duration-1000 delay-500 ${
            entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(3rem, 8vw, 9rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          {PROFILE.firstName}
          <br />
          <span style={{ color: '#B4FBFF' }}>{PROFILE.lastName}</span>
        </h1>

        <div
          className={`mt-8 transition-all duration-1000 delay-700 ${
            entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: '#B4FBFF', opacity: 0.6 }}
          >
            {PROFILE.tagline}
          </p>
        </div>

        <div
          className={`mt-20 flex flex-col items-center gap-3 transition-all duration-1000 delay-1000 ${
            entered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-30">Scroll</span>
          <div
            className="w-px h-16 relative overflow-hidden opacity-30"
            style={{ background: 'rgba(180,251,255,0.2)' }}
          >
            <div
              className="absolute top-0 w-full"
              style={{
                height: '40%',
                background: 'linear-gradient(to bottom, #B4FBFF, transparent)',
                animation: 'scrollSlide 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
