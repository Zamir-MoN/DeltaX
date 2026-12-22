import React, { useEffect, useState } from 'react';
import './ScrollStartReveal.css';

interface ScrollStartRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  thresholdY?: number;
  className?: string;
}

export const ScrollStartReveal: React.FC<ScrollStartRevealProps> = ({
  children,
  thresholdY = 20,
  className = '',
  ...props
}) => {
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    if (window.location.hash) return true;
    return window.scrollY >= thresholdY;
  });

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const handleScroll = () => {
      const y = window.scrollY;
      setRevealed((prev) => {
        if (!prev && (y >= thresholdY || window.location.hash)) return true;
        if (prev && y <= 4 && !window.location.hash) return false;
        return prev;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleScroll);
    };
  }, [thresholdY]);

  return (
    <div
      className={`scroll-start-reveal${revealed ? ' scroll-start-reveal--visible' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};

export default ScrollStartReveal;
