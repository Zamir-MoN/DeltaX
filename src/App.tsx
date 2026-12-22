import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import GradualBlur from './components/GradualBlur';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { StudioPage } from './pages/StudioPage';
import { BlogsPage } from './pages/BlogsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

gsap.registerPlugin(ScrollTrigger);

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />

      {/* Full-website viewport gradual scroll blur (auto-hides at top & footer edges) */}
      <GradualBlur
        target="page"
        position="top"
        height="4.25rem"
        strength={1.5}
        layers={8}
        curve="bezier"
        exponential
        saturation={1.1}
        tint="rgba(244, 239, 232, 0.12)"
        autoHide
        zIndex={80}
      />
      <GradualBlur
        target="page"
        position="bottom"
        height="4.75rem"
        strength={1.75}
        layers={8}
        curve="bezier"
        exponential
        saturation={1.15}
        tint="rgba(244, 239, 232, 0.14)"
        autoHide
        showOnScroll
        zIndex={80}
      />
    </BrowserRouter>
  );
};

export default App;
