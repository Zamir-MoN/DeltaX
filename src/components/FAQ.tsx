import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FAQS } from '../data/siteData';
import { ArrowDownRightIcon, PlusIcon } from './Icons';
import './FAQ.css';

gsap.registerPlugin(ScrollTrigger);

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="faq-section" ref={ref} id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-left faq-reveal">
            <p className="eyebrow">[ FAQ's ]</p>
            <h2 className="t-faq-h2">
              Need
              <br />
              answers<span className="accent-dot">?</span>
            </h2>
            <p className="t-body-sm faq-desc">
              Everything you need to know about working with Kontra. Still curious?
              A real human replies within one working day.
            </p>
            <Link to="/contact" className="dx-btn dx-btn--dark">
              <span>Ask a question</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>
          </div>

          <div className="faq-list faq-reveal">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${item.number}`;
              const triggerId = `faq-trigger-${item.number}`;
              return (
                <div
                  key={item.number}
                  className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span className="faq-num">{item.number}</span>
                    <span className="t-item-h6 faq-question">{item.question}</span>
                    <span className="faq-icon-box" aria-hidden="true">
                      <PlusIcon size={16} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="faq-panel"
                  >
                    <div className="faq-panel__inner">
                      <p className="t-body faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
