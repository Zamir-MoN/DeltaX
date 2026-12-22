import React, { useState } from 'react';
import { BLOGS, type BlogItem } from '../data/siteData';
import { FinalCTA } from '../components/FinalCTA';
import { ArrowDownRightIcon } from '../components/Icons';
import './SubPages.css';

export const BlogsPage: React.FC = () => {
  const [selected, setSelected] = useState<BlogItem | null>(null);

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Journal &amp; notes ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Blogs<span className="accent-dot">.</span>
          </h1>
          <p className="t-body subpage-hero__desc">
            Notes on strategy, identity, motion and running a small studio, written
            by the people doing the work.
          </p>
        </div>
      </section>

      <section className="container">
        <div className="blogs-grid">
          {BLOGS.map((post) => (
            <button
              key={post.slug}
              type="button"
              className="blog-card"
              onClick={() => setSelected(post)}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="blog-card__meta t-mono">
                  <span>{post.category}</span>
                  <span>{post.date} · {post.readTime}</span>
                </div>
                <h2 className="t-card-h5">{post.title}</h2>
                <p className="t-body-sm" style={{ color: 'var(--text-muted)' }}>
                  {post.excerpt}
                </p>
              </div>
              <span className="t-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
                Read article <ArrowDownRightIcon size={13} />
              </span>
            </button>
          ))}
        </div>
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
            <div className="blog-card__meta t-mono">
              <span>{selected.category} · {selected.date}</span>
              <button
                type="button"
                className="filter-pill"
                onClick={() => setSelected(null)}
              >
                Close ×
              </button>
            </div>
            <h2 id="blog-modal-title" className="t-section-h2">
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
