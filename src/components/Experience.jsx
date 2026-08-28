import { useReveal } from '../hooks/useReveal.js';
import { EXPERIENCE } from '../data/content.js';

function ExperienceCard({ exp, index }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-1000 ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div
        className="p-10 rounded-sm group hover:border-[rgba(180,251,255,0.15)] transition-all duration-500"
        style={{ background: '#1E1E22', border: '1px solid rgba(180,251,255,0.05)' }}
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <div>
            <h3
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                fontWeight: 300,
                letterSpacing: '-0.03em',
                color: '#E4E4E7',
              }}
            >
              {exp.company}
            </h3>
            <p
              className="font-mono text-xs tracking-[0.2em] uppercase mt-2"
              style={{ color: '#B4FBFF', opacity: 0.6 }}
            >
              {exp.role}
            </p>
          </div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase whitespace-nowrap opacity-30 pt-1">
            {exp.period}
          </p>
        </div>

        <div className="space-y-4">
          {exp.highlights.map((line, i) => (
            <div
              key={i}
              className="flex items-start gap-4 opacity-50 hover:opacity-80 transition-opacity duration-300"
            >
              <span
                className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: '#B4FBFF' }}
              />
              <p className="text-sm leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, visible } = useReveal();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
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
          Experience
        </p>
        <h2
          id="experience-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Where I&apos;ve
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>worked.</span>
        </h2>
      </div>

      <div className="mt-20 space-y-6 max-w-4xl">
        {EXPERIENCE.map((exp, i) => (
          <ExperienceCard key={exp.company} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}
