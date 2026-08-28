import { useEffect, useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';
import bakedPosts from '../data/posts.json';

function formatDate(value) {
  if (!value) return '';
  try {
    return new Date(value).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

function PostRow({ post, index }) {
  const { ref, visible } = useReveal();

  return (
    <a
      ref={ref}
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col md:flex-row gap-6 md:gap-8 py-10 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{
        borderBottom: '1px solid rgba(180,251,255,0.06)',
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {post.thumbnail && (
        <div
          className="w-full md:w-44 h-44 md:h-28 rounded-sm overflow-hidden flex-shrink-0"
          style={{ border: '1px solid rgba(180,251,255,0.08)' }}
        >
          <img
            src={post.thumbnail}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:opacity-80 transition-opacity duration-300"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-3">
          <p className="font-mono text-xs tracking-[0.2em] uppercase opacity-30">
            {formatDate(post.isoDate)}
          </p>
          {post.categories?.[0] && (
            <span
              className="font-mono text-xs px-2 py-0.5 rounded-sm tracking-[0.15em] uppercase"
              style={{
                background: 'rgba(180,251,255,0.05)',
                border: '1px solid rgba(180,251,255,0.1)',
                color: '#B4FBFF',
                opacity: 0.7,
              }}
            >
              {post.categories[0]}
            </span>
          )}
        </div>

        <h3
          className="group-hover:text-[#B4FBFF] transition-colors duration-300"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)',
            fontWeight: 300,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            color: '#E4E4E7',
          }}
        >
          {post.title}
        </h3>

        <p className="text-sm opacity-40 mt-3 leading-relaxed line-clamp-2">{post.excerpt}</p>

        <span
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase mt-4 opacity-30 group-hover:opacity-80 transition-opacity"
          style={{ color: '#B4FBFF' }}
        >
          Read on Medium <ExternalLink aria-hidden="true" size={12} />
        </span>
      </div>
    </a>
  );
}

export default function Writing() {
  const { ref, visible } = useReveal();
  // posts.json is baked at build time so static hosts (GitHub Pages) still
  // render real posts; the API below upgrades them wherever it is reachable.
  const [posts, setPosts] = useState(bakedPosts);
  const [loading, setLoading] = useState(bakedPosts.length === 0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}api/medium-posts`);
        if (!res.ok) throw new Error(`api responded ${res.status}`);
        const data = await res.json();
        if (!alive) return;
        if (data?.posts?.length) setPosts(data.posts);
        else if (!bakedPosts.length) setFailed(true);
      } catch {
        // No API here (static host) — the baked snapshot stands in.
        if (alive && !bakedPosts.length) setFailed(true);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section id="writing" aria-labelledby="writing-heading" className="py-24 md:py-40 px-6 md:px-[8vw] relative">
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
          Writing
        </p>
        <h2
          id="writing-heading"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 6rem)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#E4E4E7',
          }}
        >
          Latest
          <br />
          <span style={{ color: '#B4FBFF', opacity: 0.7 }}>stories.</span>
        </h2>
      </div>

      <div className="mt-16 max-w-4xl">
        {loading && (
          <div role="status" className="flex items-center justify-center py-20 opacity-50">
            <Loader2 aria-hidden="true" size={20} className="animate-spin" style={{ color: '#B4FBFF' }} />
            <span className="sr-only">Loading recent posts…</span>
          </div>
        )}
        {failed && !loading && (
          <p role="status" className="text-sm opacity-30 text-center py-20 font-mono tracking-wide">
            Unable to load recent posts right now.
          </p>
        )}
        {!loading &&
          !failed &&
          posts.map((post, i) => <PostRow key={post.link} post={post} index={i} />)}
      </div>
    </section>
  );
}
