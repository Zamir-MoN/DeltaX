import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LiquidDrag, { type LiquidDragHandle, type LiquidDragItem } from './LiquidDrag';
import { ArrowDownRightIcon } from './Icons';
import './SectionSwitcher.css';

gsap.registerPlugin(ScrollTrigger);

interface SwitcherSection extends LiquidDragItem {
  num: string;
  navLabel: string;
  eyebrow: string;
  description: string;
  route: string;
  routeLabel: string;
  sectionId: string;
  jumpLabel: string;
}

const SWITCHER_SECTIONS: SwitcherSection[] = [
  {
    num: '01',
    navLabel: 'Work',
    title: 'Work',
    image: '/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png',
    background: '#111111',
    color: '#f4efe8',
    imageScale: 1,
    imagePosY: 0.5,
    alt: 'Chrome and character 3D visual system for Norra Labs',
    eyebrow: '01 / 04 — SELECTED ARCHIVE',
    description:
      'Identity systems, product launches and motion-first websites for founders who refuse to blend in.',
    route: '/work',
    routeLabel: 'Explore work',
    sectionId: 'work',
    jumpLabel: 'Jump to section',
  },
  {
    num: '02',
    navLabel: 'Services',
    title: 'Services',
    image: '/images/UxnGdEUG8AetSbSZnyFmrBpbA4.png',
    background: '#008ee6',
    color: '#f4efe8',
    imageScale: 1,
    imagePosY: 0.5,
    alt: 'Brand strategy packaging presentation',
    eyebrow: '02 / 04 — FOUR DISCIPLINES',
    description:
      'Brand strategy, visual identity, web design & dev, and motion systems — one senior team from sprint to launch.',
    route: '/services',
    routeLabel: 'Explore services',
    sectionId: 'services',
    jumpLabel: 'Jump to section',
  },
  {
    num: '03',
    navLabel: 'Studio',
    title: 'Studio',
    image: '/images/kRNPBVSC0t5bEu7xwcPgNBTjnc.png',
    background: '#e5ddd0',
    color: '#0b0b0b',
    imageScale: 1,
    imagePosY: 0.2,
    alt: 'Founder portrait of Léa Marchetti in Lisbon studio',
    eyebrow: '03 / 04 — EST. 2014 · LISBON / REMOTE',
    description:
      'Small senior team, big footprint. 12+ years of practice, 140+ brands launched, 86% return clients.',
    route: '/studio',
    routeLabel: 'Explore studio',
    sectionId: 'studio',
    jumpLabel: 'Jump to section',
  },
  {
    num: '04',
    navLabel: 'Blogs',
    title: 'Blogs',
    image: '/images/wp4bohpiYbPLHswhZv2Zu2wCI.webp',
    background: '#1a1715',
    color: '#f4efe8',
    imageScale: 1,
    imagePosY: 0.5,
    alt: 'Web design interface showcase for Delta X journal',
    eyebrow: '04 / 04 — JOURNAL & NOTES',
    description:
      'Notes on brand strategy, visual systems, motion principles, and running an independent studio.',
    route: '/blogs',
    routeLabel: 'Read blogs',
    sectionId: 'process',
    jumpLabel: 'Jump to method',
  },
];

export const SectionSwitcher: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragRef = useRef<LiquidDragHandle | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const current = SWITCHER_SECTIONS[activeIndex] ?? SWITCHER_SECTIONS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.section-switcher__shell', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSelectTab = (idx: number) => {
    setActiveIndex(idx);
    dragRef.current?.goTo(idx);
  };

  const handleJumpToSection = () => {
    const target = document.getElementById(current.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="section-switcher"
      ref={sectionRef}
      id="section-switcher"
      aria-label="Interactive section switcher"
    >
      <div className="section-switcher__shell">
        <div className="section-switcher__top">
          <div className="section-switcher__heading-group">
            <p className="eyebrow">[ Quick section switcher ]</p>
            <p className="t-mono section-switcher__hint">
              ← Drag liquid stage or pick a section →
            </p>
          </div>

          <div className="section-switcher__tabs" role="tablist" aria-label="Choose section">
            {SWITCHER_SECTIONS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`section-switcher__tab${isActive ? ' section-switcher__tab--active' : ''}`}
                  onClick={() => handleSelectTab(idx)}
                >
                  <span className="section-switcher__tab-num">{item.num}</span>
                  <span>{item.navLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="section-switcher__card">
          <div className="section-switcher__stage">
            <LiquidDrag
              ref={dragRef}
              items={SWITCHER_SECTIONS}
              initialIndex={0}
              duration={0.85}
              dragSensitivity={1.05}
              distortion={1}
              dispersion={1}
              shine={1}
              titleSize={1.08}
              imageSize={1}
              rotateImages={false}
              fontFamily="'Inter Tight', -apple-system, sans-serif"
              fontWeight={600}
              maxDpr={2}
              draggable
              keyboard
              showArrows
              loop
              onIndexChange={setActiveIndex}
              ariaLabel="Switch between Work, Services, Studio, and Blogs"
            />
          </div>

          <div className="section-switcher__bar">
            <div className="section-switcher__meta" key={current.num}>
              <p className="eyebrow">{current.eyebrow}</p>
              <p className="t-body-sm section-switcher__desc">{current.description}</p>
            </div>

            <div className="section-switcher__actions">
              <button
                type="button"
                className="section-switcher__jump"
                onClick={handleJumpToSection}
              >
                <span>{current.jumpLabel}</span>
                <span aria-hidden="true">↓</span>
              </button>

              <Link to={current.route} className="dx-btn dx-btn--dark">
                <span>{current.routeLabel}</span>
                <span className="dx-btn__icon">
                  <span className="dx-btn__arrow">
                    <ArrowDownRightIcon size={13} />
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSwitcher;
