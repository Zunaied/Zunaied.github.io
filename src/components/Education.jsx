import { useReveal } from '../hooks/useReveal.js';
import { EDUCATION } from '../data/content.js';

function EducationRow({ edu, index }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-8"
        style={{ borderBottom: '1px solid rgba(180,251,255,0.06)' }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: '1.3rem',
              fontWeight: 300,
              letterSpacing: '-0.02em',
              color: '#E4E4E7',
            }}
          >
            {edu.institution}
          </h3>
          <p className="text-sm opacity-50 mt-1">{edu.degree}</p>
        </div>
        <p className="font-mono text-xs tracking-[0.2em] uppercase opacity-30 flex-shrink-0">
          {edu.period}
        </p>
      </div>
    </div>
  );
}

export default function Education() {
  const { ref, visible } = useReveal();

  return (
    <section aria-labelledby="education-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
      <div
        ref={ref}
        className={`transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
      >
        <p
          className="font-mono text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: '#B4FBFF', opacity: 0.5 }}
        >
          Education
        </p>
        <h2
          id="education-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Academic
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>foundation.</span>
        </h2>
      </div>

      <div className="mt-16 max-w-3xl">
        {EDUCATION.map((edu, i) => (
          <EducationRow key={edu.institution} edu={edu} index={i} />
        ))}
      </div>
    </section>
  );
}
