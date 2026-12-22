import React from 'react';
import { Hero } from '../components/Hero';
import { BrandMarquee } from '../components/BrandMarquee';
import { SectionSwitcher } from '../components/SectionSwitcher';
import { StudioIntro } from '../components/StudioIntro';
import { FeaturedWork } from '../components/FeaturedWork';
import { Services } from '../components/Services';
import { AboutStudio } from '../components/AboutStudio';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { Testimonials } from '../components/Testimonials';
import { Recognition } from '../components/Recognition';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <BrandMarquee />
      <SectionSwitcher />
      <StudioIntro />
      <FeaturedWork />
      <Services />
      <AboutStudio />
      <ProcessTimeline />
      <Testimonials />
      <Recognition />
      <FAQ />
      <FinalCTA />
    </main>
  );
};
