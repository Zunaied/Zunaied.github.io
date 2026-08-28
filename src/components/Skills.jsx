import { useReveal } from '../hooks/useReveal.js';
import { SKILLS } from '../data/content.js';

function SkillGroup({ group, index }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`p-8 rounded-sm group hover:border-[rgba(180,251,255,0.12)] transition-all duration-500 cursor-default ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{
        background: '#1E1E22',
        border: '1px solid rgba(180,251,255,0.05)',
        transitionDelay: `${(index % 4) * 80}ms`,
        transitionProperty: 'opacity, transform, border-color',
      }}
    >
      <p
        className="font-mono text-xs tracking-[0.3em] uppercase mb-5"
        style={{ color: '#B4FBFF', opacity: 0.45 }}
      >
        {group.category}
      </p>
      <div className="flex flex-wrap gap-2 mb-5">
        {group.items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 rounded-full font-mono text-xs tracking-wide"
            style={{
              background: 'rgba(180,251,255,0.05)',
              border: '1px solid rgba(180,251,255,0.12)',
              color: '#E4E4E7',
            }}
          >
            {item}
          </span>
        ))}
      </div>
      <p className="text-xs opacity-30 leading-relaxed">{group.detail}</p>
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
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
          Skills
        </p>
        <h2
          id="skills-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Technical
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>arsenal.</span>
        </h2>
      </div>

      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SKILLS.map((group, i) => (
          <SkillGroup key={group.category} group={group} index={i} />
        ))}
      </div>
    </section>
  );
}
