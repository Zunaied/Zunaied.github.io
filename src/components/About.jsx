import { useReveal } from '../hooks/useReveal.js';
import { ABOUT } from '../data/content.js';

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 md:py-40 px-6 md:px-[8vw] relative"
    >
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
          About
        </p>

        {/* Headline and stats share a row, top-aligned. justify-start keeps the gap
            fixed — justify-between stretched it to ~365px on a 1920px screen. */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
          <h2
            id="about-heading"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 'clamp(2.5rem, 5vw, 6rem)',
              fontWeight: 300,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: '#E4E4E7',
            }}
          >
            Engineering the
            <br />
            <span style={{ color: '#B4FBFF', opacity: 0.7 }}>cloud and DevOps</span>
          </h2>

          <div className="grid grid-cols-3 gap-2 md:gap-4 w-full md:w-auto md:max-w-[30rem] md:flex-shrink-0">
            {ABOUT.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-3 sm:p-4 md:p-6 rounded-sm min-w-0"
                style={{ background: '#1E1E22', border: '1px solid rgba(180,251,255,0.06)' }}
              >
                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                    fontWeight: 300,
                    letterSpacing: '-0.04em',
                    color: '#B4FBFF',
                    opacity: 0.8,
                  }}
                >
                  {stat.num}
                </div>
                {/* break-words is the guarantee: single long words like
                    "Experience" wrap instead of spilling past the border. */}
                <div className="font-mono text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.2em] uppercase opacity-40 mt-2 break-words leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mt-16 max-w-3xl transition-all duration-1000 delay-200 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
      >
        <p className="text-[#E4E4E7] opacity-60 leading-relaxed text-lg font-light">{ABOUT.lead}</p>
        <p className="mt-6 text-[#E4E4E7] opacity-40 leading-relaxed">{ABOUT.support}</p>
      </div>
    </section>
  );
}
