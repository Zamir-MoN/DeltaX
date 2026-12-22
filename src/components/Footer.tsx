import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_INDEX, FOOTER_LEGAL, FOOTER_SOCIALS } from '../data/siteData';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-outer" role="contentinfo">
      <div className="site-footer">
        <div className="site-footer__glow" aria-hidden="true" />

        <div className="site-footer__top">
          <div className="site-footer__brand">
            <h2 className="site-footer__name">Delta X Studio</h2>
            <p className="site-footer__loc">Delhi, India</p>
            <a href="mailto:hello@deltax.studio" className="site-footer__email">
              hello@deltax.studio
            </a>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Index</p>
            <div className="site-footer__links">
              {FOOTER_INDEX.map((item) => (
                <Link key={item.label} to={item.to} className="site-footer__link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Legal</p>
            <div className="site-footer__links">
              {FOOTER_LEGAL.map((item) => (
                <Link key={item.label} to={item.to} className="site-footer__link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Socials</p>
            <div className="site-footer__links">
              {FOOTER_SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__link"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__wordmark-wrap" aria-label="Delta X">
          <span className="site-footer__wordmark">Delta X</span>
          <span className="site-footer__reg" aria-hidden="true">®</span>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 DELTA X</span>
          <span>38.7223° N, 9.1393° W</span>
        </div>
      </div>
    </footer>
  );
};
