import React from 'react';
import { AboutStudio } from '../components/AboutStudio';
import { Testimonials } from '../components/Testimonials';
import { FinalCTA } from '../components/FinalCTA';
import ScrollStartReveal from '../components/ScrollStartReveal';
import AnimatedContent from '../components/AnimatedContent';
import SubpageHero from '../components/SubpageHero';
import './SubPages.css';

const TEAM_MEMBERS = [
  {
    number: '01',
    name: 'Léa Marchetti',
    role: 'Founder & Creative Director',
    image: '/images/vwdEEuqAIz29Ne4fNvt8sVnPek.png',
  },
  {
    number: '02',
    name: 'Ana Souza',
    role: 'Strategy Director',
    image: '/images/0JBeR1gj7zsNHXQ5jXsTWkAoces.png',
  },
  {
    number: '03',
    name: 'João dos Santos',
    role: 'Design Lead',
    image: '/images/u2jXZ18Ef1hZEXmZcpXsIvqMvWU.png',
  },
  {
    number: '04',
    name: 'Maria da Silva',
    role: 'Motion & Web Lead',
    image: '/images/2gk5SeYqACrUY71fQgNalelcsM.png',
  },
];

const RULES = [
  {
    number: '01',
    title: 'Senior people, start to finish',
    body: 'The people in the pitch are the people doing the work. No handoffs to juniors, no account layers.',
  },
  {
    number: '02',
    title: 'One idea, defended hard',
    body: 'Every project gets one idea we can explain in a sentence, and every decision is checked against it.',
  },
  {
    number: '03',
    title: 'Built to be handed over',
    body: 'Toolkits, templates and an editable Framer site, so your team can run the brand without us.',
  },
];

export const StudioPage: React.FC = () => {
  return (
    <main>
      <SubpageHero
        eyebrow="[ About us — Est. 2014 ]"
        title="Delta X"
        description="A small, senior team of strategists, designers and motion directors working with ambitious brands everywhere."
        meta={['Brand', 'Web', 'Motion']}
        scrollLabel="(Scroll ↓)"
        scrollTargetId="studio-banner"
      />

      {/* Team banner */}
      <ScrollStartReveal id="studio-banner" className="st-banner-wrap">
        <div className="svc-shell">
          <div className="st-banner">
            <img
              src="/images/vDaZ4fX3nTdF7FD5u7Ec0A3yiM.png"
              alt="The Delta X team inside the Lisbon studio"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="st-banner__meta">
            <span>[ The Delta X team ]</span>
            <span>Lisbon studio — Est. 2014</span>
          </div>
        </div>
      </ScrollStartReveal>

      {/* Manifesto */}
      <section className="st-manifesto">
        <AnimatedContent
          className="svc-shell st-manifesto__inner"
          distance={40}
          duration={0.9}
          ease="expo.out"
          threshold={0.12}
        >
          <p className="st-manifesto__text">
            We believe the best brands are{' '}
            <span className="st-accent">built to move.</span> Strategy you can say
            in one breath, identities you can spot from across the street, and
            motion that makes every screen feel{' '}
            <span className="st-accent">alive.</span>
          </p>
        </AnimatedContent>
      </section>

      {/* Small team. Big footprint. */}
      <AboutStudio />

      {/* Team grid */}
      <section className="st-section">
        <div className="svc-shell">
          <AnimatedContent
            className="st-head"
            distance={36}
            duration={0.85}
            ease="expo.out"
            threshold={0.1}
          >
            <div>
              <p className="eyebrow st-head__eyebrow">[ The team ]</p>
              <h2 className="st-head__title">
                The people behind the work<span className="accent-dot">.</span>
              </h2>
            </div>
            <p className="st-head__desc">
              Everyone you meet in the pitch works on your brand. No account layers
              and no handoffs, just a senior team that sweats the details.
            </p>
          </AnimatedContent>

          <AnimatedContent
            className="st-team-grid"
            distance={44}
            duration={0.85}
            stagger={0.08}
            scale={0.985}
            ease="power3.out"
            threshold={0.08}
          >
            {TEAM_MEMBERS.map((member) => (
              <article key={member.number} className="st-member">
                <div className="st-member__media">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="st-member__meta">
                  <div className="st-member__row">
                    <h3 className="st-member__name">{member.name}</h3>
                    <span className="st-member__num">({member.number})</span>
                  </div>
                  <p className="st-member__role">{member.role}</p>
                </div>
              </article>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Three rules we never break */}
      <section className="st-section">
        <div className="svc-shell">
          <AnimatedContent
            className="st-head st-head--single"
            distance={36}
            duration={0.85}
            ease="expo.out"
            threshold={0.1}
          >
            <p className="eyebrow st-head__eyebrow">[ How we work ]</p>
            <h2 className="st-head__title">
              Three rules we never break<span className="accent-dot">.</span>
            </h2>
          </AnimatedContent>

          <AnimatedContent
            className="st-rules-grid"
            distance={40}
            duration={0.82}
            stagger={0.08}
            ease="power3.out"
            threshold={0.08}
          >
            {RULES.map((rule) => (
              <article key={rule.number} className="st-rule">
                <span className="st-rule__num">({rule.number})</span>
                <h3 className="st-rule__title">{rule.title}</h3>
                <p className="st-rule__body">{rule.body}</p>
              </article>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Where the work happens */}
      <section className="st-section">
        <div className="svc-shell">
          <AnimatedContent
            className="st-head"
            distance={36}
            duration={0.85}
            ease="expo.out"
            threshold={0.1}
          >
            <div>
              <p className="eyebrow st-head__eyebrow">[ Inside the studio ]</p>
              <h2 className="st-head__title">
                Where the work happens<span className="accent-dot">.</span>
              </h2>
            </div>
            <p className="st-head__desc">
              Our Lisbon studio is where workshops, critiques and launch days
              happen. Drop by for a coffee and we will show you around.
            </p>
          </AnimatedContent>

          <AnimatedContent
            className="st-gallery"
            distance={44}
            duration={0.9}
            scale={0.985}
            ease="expo.out"
            threshold={0.08}
          >
            <div className="st-gallery__main">
              <img
                src="/images/pMnqXPkyWbtwuIPS0GIhqMhLgu4.png"
                alt="Delta X team collaborating inside glass-walled studio room"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="st-gallery__side">
              <div className="st-gallery__tile">
                <img
                  src="/images/F84JScI0RoCx7ZA0ZK7s3nMjCM.jpg"
                  alt="Design moodboard and studio wall"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="st-gallery__tile">
                <img
                  src="/images/2euuglKbjjd0rTd7cl9mzRL5E30.png"
                  alt="Creative review session around studio table"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent
            className="st-info-bar"
            distance={28}
            duration={0.75}
            stagger={0.07}
            ease="power3.out"
            threshold={0.1}
          >
            <div className="st-info-bar__item">
              <span className="st-info-bar__label">Address</span>
              <span className="st-info-bar__value">[ Studio address ], Lisbon, Portugal</span>
            </div>
            <div className="st-info-bar__item">
              <span className="st-info-bar__label">Opening hours</span>
              <span className="st-info-bar__value">Mon – Fri, 09:00 – 18:00</span>
            </div>
            <div className="st-info-bar__item">
              <span className="st-info-bar__label">Say hello</span>
              <a href="mailto:hello@deltax.studio" className="st-info-bar__value st-info-bar__link">
                hello@deltax.studio
              </a>
            </div>
          </AnimatedContent>
        </div>
      </section>

      <Testimonials />

      <FinalCTA line1="Want to work" line2="together?" ctaLabel="Start a project" />
    </main>
  );
};
