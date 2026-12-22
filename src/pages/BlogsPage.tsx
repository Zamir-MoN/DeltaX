import React, { useEffect, useState } from 'react';
import { BLOGS, type BlogItem } from '../data/siteData';
import { FinalCTA } from '../components/FinalCTA';
import ScrollStartReveal from '../components/ScrollStartReveal';
import SubpageHero from '../components/SubpageHero';
import './SubPages.css';

export const BlogsPage: React.FC = () => {
  const [selected, setSelected] = useState<BlogItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <main>
      <SubpageHero
        eyebrow="[ Blog & insights ]"
        title="Blogs"
        description="Notes on strategy, identity, motion and running a small studio — written by the people doing the work."
        meta={['Brand', 'Web', 'Motion']}
        scrollLabel="(Scroll ↓)"
        scrollTargetId="blogs-grid"
      />

      <section id="blogs-grid" className="blogs-section">
        <ScrollStartReveal className="svc-shell">
          <div className="blogs-grid">
            {BLOGS.map((post) => (
              <button
                key={post.slug}
                type="button"
                className="blog-card"
                onClick={() => setSelected(post)}
              >
                <div className="blog-card__media">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="blog-card__badge">{post.category}</span>
                </div>

                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span>{post.date}</span>
                    <span>—</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="blog-card__title">{post.title}</h2>
                </div>
              </button>
            ))}
          </div>
        </ScrollStartReveal>
      </section>

      {selected && (
        <div
          className="blog-article-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="blog-article-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="blog-article-sheet__top t-mono">
              <span>{selected.category} · {selected.date} · {selected.readTime}</span>
              <button
                type="button"
                className="filter-pill"
                onClick={() => setSelected(null)}
              >
                Close ×
              </button>
            </div>
            <div className="blog-article-sheet__media">
              <img src={selected.image} alt={selected.title} />
            </div>
            <h2 id="blog-modal-title" className="t-section-h2" style={{ fontSize: 'clamp(28px, 3.2vw, 44px)' }}>
              {selected.title}
            </h2>
            {selected.content.map((para, i) => (
              <p key={i} className="t-body" style={{ color: 'var(--text-muted)' }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      )}

      <FinalCTA />
    </main>
  );
};
