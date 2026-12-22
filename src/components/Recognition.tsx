import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, RECOGNITION } from '../data/siteData';
import AnimatedContent from './AnimatedContent';
import './Recognition.css';

const PREVIEW_ITEMS = RECOGNITION.map((row) => {
  const proj = PROJECTS.find((p) => p.slug === row.slug);
  return {
    key: row.project,
    image: proj?.image ?? PROJECTS[0].image,
    alt: proj?.alt ?? row.project,
    tiltBase: (RECOGNITION.indexOf(row) % 2 === 0 ? -4.5 : 4.5),
  };
});

export const Recognition: React.FC = () => {
  const tableRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const motionRef = useRef({
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    scale: 0.86,
    rot: 4.5,
    targetRot: 4.5,
    visible: false,
    raf: 0,
  });

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = motionRef.current;

    const tick = () => {
      const lerp = reduced ? 1 : 0.095;
      const dx = m.targetX - m.x;
      const dy = m.targetY - m.y;
      m.x += dx * lerp;
      m.y += dy * lerp;

      // Subtle velocity-driven tilt combined with alternating base angle
      const velTilt = Math.max(-7, Math.min(7, dx * 0.1));
      const desiredRot = m.targetRot + velTilt;
      m.rot += (desiredRot - m.rot) * (reduced ? 1 : 0.08);

      const targetScale = m.visible ? 1 : 0.86;
      m.scale += (targetScale - m.scale) * (reduced ? 1 : 0.075);

      preview.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%) rotate(${m.rot.toFixed(2)}deg) scale(${m.scale.toFixed(3)})`;

      m.raf = requestAnimationFrame(tick);
    };

    m.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(m.raf);
  }, []);

  const syncPointer = (e: React.PointerEvent, snap: boolean) => {
    const table = tableRef.current;
    if (!table) return;
    const rect = table.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const m = motionRef.current;
    m.targetX = nx;
    m.targetY = ny;
    if (snap) {
      m.x = nx;
      m.y = ny;
      m.rot = m.targetRot;
      m.scale = 0.86;
      const preview = previewRef.current;
      if (preview) {
        preview.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%) rotate(${m.rot.toFixed(2)}deg) scale(${m.scale.toFixed(3)})`;
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const m = motionRef.current;
    const wasHidden = !m.visible;
    syncPointer(e, wasHidden);
    m.visible = true;
  };

  const handleRowEnter = (idx: number, e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return;
    const m = motionRef.current;
    const wasHidden = !m.visible;
    m.targetRot = PREVIEW_ITEMS[idx].tiltBase;
    syncPointer(e, wasHidden);
    m.visible = true;
    setActiveIdx(idx);
  };

  const handleTableLeave = () => {
    motionRef.current.visible = false;
    setActiveIdx(null);
  };

  return (
    <section className="recognition-section" id="recognition">
      <div className="container">
        <AnimatedContent className="recognition-header" distance={36} duration={0.85} stagger={0.08} ease="expo.out" threshold={0.1}>
          <div className="recognition-header__left">
            <p className="eyebrow">[ Recognition &amp; press ]</p>
            <h2 className="t-section-h2">
              We don’t chase awards<span className="accent-dot">.</span>
            </h2>
          </div>

          <p className="t-mono recognition-header__note">
            Sample entries — replace with yours
          </p>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.85} ease="power3.out" threshold={0.08}>
        <div
          className="recognition-table"
          role="table"
          aria-label="Recognition and press"
          ref={tableRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handleTableLeave}
        >
          <div className="recognition-row recognition-row--head t-mono" role="row">
            <span role="columnheader">Project</span>
            <span role="columnheader">Recognition</span>
            <span role="columnheader">Category</span>
            <span role="columnheader">Year</span>
          </div>

          {RECOGNITION.map((row, idx) => (
            <Link
              key={row.project}
              to={row.slug ? `/work/${row.slug}` : '/work'}
              className={`recognition-row recognition-row--link${
                activeIdx === idx ? ' recognition-row--active' : ''
              }`}
              role="row"
              onPointerEnter={(e) => handleRowEnter(idx, e)}
            >
              <span className="t-item-h6 recognition-row__project" role="cell">
                <span className="recognition-roll">
                  <span className="recognition-roll__inner">
                    <span className="recognition-roll__text">{row.project}</span>
                    <span
                      className="recognition-roll__text recognition-roll__text--accent"
                      aria-hidden="true"
                    >
                      {row.project}
                    </span>
                  </span>
                </span>
              </span>

              <span className="t-body-sm recognition-cell recognition-row__recognition" role="cell">
                {row.recognition}
              </span>

              <span className="t-body-sm recognition-cell recognition-row__category" role="cell">
                {row.category}
              </span>

              <span className="recognition-year" role="cell">
                {row.year}
              </span>
            </Link>
          ))}

          {/* Floating tilted project preview card */}
          <div
            ref={previewRef}
            className={`recognition-preview${
              activeIdx !== null ? ' recognition-preview--visible' : ''
            }`}
            aria-hidden="true"
          >
            <div className="recognition-preview__media">
              {PREVIEW_ITEMS.map((item, idx) => (
                <img
                  key={item.key}
                  src={item.image}
                  alt={item.alt}
                  className={`recognition-preview__img${
                    activeIdx === idx ? ' recognition-preview__img--active' : ''
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <span className="recognition-preview__badge">VIEW PROJECT ↗</span>
            </div>
          </div>
        </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
