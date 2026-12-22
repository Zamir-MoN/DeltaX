import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/siteData';
import { ArrowDownRightIcon, DeltaXAsterisk } from './Icons';
import { useLiquidTransition } from './LiquidPageTransition';
import { scrollToTopSmooth } from '../utils/smoothScroll';
import './Header.css';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { navigateWithLiquid } = useLiquidTransition();

  const handleLiquidNav = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    if (pathname === to) {
      scrollToTopSmooth();
      return;
    }
    navigateWithLiquid(to);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="site-header" role="banner">
        <nav className="site-header__bar" aria-label="Main navigation">
          <Link
            to="/"
            className="site-header__brand"
            aria-label="Delta X Home"
            onClick={handleLiquidNav('/')}
          >
            <DeltaXAsterisk size={20} color="#008ee6" />
            <span>Delta X</span>
          </Link>

          <div className="site-header__nav">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={handleLiquidNav(item.to)}
                className={({ isActive }) =>
                  `site-header__link${isActive ? ' active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="site-header__actions">
            <Link to="/contact" className="dx-btn dx-btn--light site-header__cta">
              <span>Get an estimate</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>

            <button
              type="button"
              className={`site-header__toggle${menuOpen ? ' site-header__toggle--open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="site-header__toggle-line" />
              <span className="site-header__toggle-line" />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__links">
          <Link to="/" className="mobile-menu__link" onClick={handleLiquidNav('/')}>
            <span>Home</span>
            <ArrowDownRightIcon size={22} />
          </Link>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-menu__link"
              onClick={handleLiquidNav(item.to)}
            >
              <span>{item.label}</span>
              <ArrowDownRightIcon size={22} />
            </Link>
          ))}
          <Link to="/contact" className="mobile-menu__link">
            <span>Contact</span>
            <ArrowDownRightIcon size={22} />
          </Link>
        </div>

        <div className="mobile-menu__footer">
          <Link to="/contact" className="dx-btn dx-btn--blue" style={{ width: '100%', justifyContent: 'space-between' }}>
            <span>Get an estimate</span>
            <span className="dx-btn__icon">
              <span className="dx-btn__arrow">
                <ArrowDownRightIcon size={14} />
              </span>
            </span>
          </Link>
          <div className="mobile-menu__meta t-mono">
            <span>Delhi, India</span>
            <span>hello@deltax.studio</span>
          </div>
        </div>
      </div>
    </>
  );
};
