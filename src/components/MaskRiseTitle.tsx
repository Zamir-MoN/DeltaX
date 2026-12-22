import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import './MaskRiseTitle.css';

interface MaskRiseTitleProps {
  text: string;
  className?: string;
  showDot?: boolean;
  dotClassName?: string;
  delay?: number;
}

export const MaskRiseTitle: React.FC<MaskRiseTitleProps> = ({
  text,
  className = '',
  showDot = true,
  dotClassName = 'accent-dot',
  delay = 0.05,
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll<HTMLElement>('.mask-rise__char');
      if (!chars.length) return;

      const stagger = Math.min(0.055, 0.36 / Math.max(chars.length - 1, 1));

      gsap.fromTo(
        chars,
        {
          yPercent: 100,
          opacity: 0,
          willChange: 'transform, opacity',
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          delay,
          stagger,
          ease: 'expo.out',
          clearProps: 'transform,opacity,willChange',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay]);

  return (
    <h1 ref={ref} className={`mask-rise ${className}`.trim()} aria-label={showDot ? `${text}.` : text}>
      {words.map((word, wIdx) => {
        const isLastWord = wIdx === words.length - 1;
        return (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="mask-rise__word" aria-hidden="true">
              <span className="mask-rise__word-mask">
                {Array.from(word).map((ch, cIdx) => (
                  <span key={`${ch}-${cIdx}`} className="mask-rise__char">
                    {ch}
                  </span>
                ))}
              </span>
              {showDot && isLastWord && (
                <span className={`${dotClassName} mask-rise__dot`}>.</span>
              )}
            </span>
            {!isLastWord && ' '}
          </React.Fragment>
        );
      })}
    </h1>
  );
};

export default MaskRiseTitle;
