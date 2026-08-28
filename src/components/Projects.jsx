import { ExternalLink } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';
import { PROJECTS } from '../data/content.js';

function ProjectCard({ project }) {
  const { ref, visible } = useReveal();

  return (
    <a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col h-full rounded-sm p-6 transition-all duration-500 hover:border-[rgba(180,251,255,0.2)] hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ background: '#1E1E22', border: '1px solid rgba(180,251,255,0.06)' }}
    >
      <div className="flex items-center justify-between mb-6">
        <span
          className="font-mono text-xs px-2 py-1 rounded-sm tracking-[0.15em] uppercase"
          style={{
            background: 'rgba(180,251,255,0.04)',
            border: '1px solid rgba(180,251,255,0.1)',
            color: '#B4FBFF',
            opacity: 0.7,
          }}
        >
          {project.category}
        </span>
        <ExternalLink
          aria-hidden="true"
          size={14}
          className="opacity-20 group-hover:opacity-70 transition-opacity"
          style={{ color: '#B4FBFF' }}
        />
      </div>

      <h3
        className="mb-3 group-hover:text-[#B4FBFF] transition-colors duration-300"
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: '1.15rem',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          color: '#E4E4E7',
        }}
      >
        {project.title}
      </h3>

      <p className="text-xs opacity-40 leading-relaxed mb-6 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-xs px-2 py-0.5 rounded-sm"
            style={{
              background: 'rgba(180,251,255,0.04)',
              border: '1px solid rgba(180,251,255,0.08)',
              color: '#B4FBFF',
              opacity: 0.5,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}

export default function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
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
          Projects
        </p>
        <h2
          id="projects-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Selected
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>work.</span>
        </h2>
        <p className="mt-6 text-sm opacity-40 font-light">
          Click any card to view the repository on GitHub.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.url} project={project} />
        ))}
      </div>
    </section>
  );
}
