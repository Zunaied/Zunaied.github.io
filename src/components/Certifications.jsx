import { ExternalLink } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';
import { CERTIFICATION } from '../data/content.js';

export default function Certifications() {
  const { ref, visible } = useReveal();

  return (
    <section aria-labelledby="certifications-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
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
          Certifications
        </p>
        <h2
          id="certifications-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Credentials &amp;
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>recognition.</span>
        </h2>

        <div className="mt-20 max-w-2xl">
          <a
            href={CERTIFICATION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div
              className="p-10 rounded-sm transition-all duration-500 hover:border-[rgba(180,251,255,0.2)]"
              style={{ background: '#1E1E22', border: '1px solid rgba(180,251,255,0.08)' }}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-6">
                  <div
                    className="w-20 h-20 rounded-sm flex items-center justify-center flex-shrink-0 overflow-hidden"
                    style={{
                      background: 'rgba(180,251,255,0.06)',
                      border: '1px solid rgba(180,251,255,0.12)',
                    }}
                  >
                    <img
                      src={CERTIFICATION.badge}
                      alt="AWS Certified Solutions Architect – Associate badge"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '1.4rem',
                        fontWeight: 300,
                        letterSpacing: '-0.03em',
                        color: '#E4E4E7',
                      }}
                    >
                      {CERTIFICATION.title}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.2em] uppercase mt-2 opacity-40">
                      {CERTIFICATION.code}
                    </p>
                    <p className="text-sm opacity-40 mt-3">{CERTIFICATION.issuer}</p>
                    <p
                      className="font-mono text-xs tracking-[0.2em] uppercase mt-2"
                      style={{ color: '#B4FBFF', opacity: 0.5 }}
                    >
                      {CERTIFICATION.date}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  aria-hidden="true"
                  size={16}
                  className="flex-shrink-0 opacity-20 group-hover:opacity-60 transition-opacity duration-300 mt-1"
                  style={{ color: '#B4FBFF' }}
                />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
