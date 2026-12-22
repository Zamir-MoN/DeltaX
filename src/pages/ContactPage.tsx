import React, { useState } from 'react';
import { ArrowDownRightIcon } from '../components/Icons';
import './SubPages.css';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Brand Strategy',
    budget: '$6,500 – $15,000',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Start a conversation ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Let’s talk<span className="accent-dot">.</span>
          </h1>
          <p className="t-body subpage-hero__desc">
            Tell us what you're building. We reply within one working day with next
            steps, a rough timeline and a ballpark.
          </p>
        </div>
      </section>

      <section className="container contact-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>Email</p>
            <a href="mailto:hello@deltax.studio" className="t-card-h5">
              hello@deltax.studio
            </a>
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>Studio</p>
            <p className="t-body">Delta X Studio</p>
            <p className="t-body" style={{ color: 'var(--text-muted)' }}>Delhi, India · Remote Worldwide</p>
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>Availability</p>
            <p className="t-body">Booking new projects — Q1 2027</p>
          </div>
        </div>

        {submitted ? (
          <div className="form-success">
            <p className="eyebrow eyebrow--inverse">[ Brief received ]</p>
            <h2 className="t-card-h5">Thanks, {form.name || 'friend'}. We’ll be in touch within one working day.</h2>
            <p className="t-body" style={{ color: 'rgba(244,239,232,0.88)' }}>
              A copy of your inquiry regarding {form.service} ({form.budget}) has been logged.
            </p>
            <button
              type="button"
              className="dx-btn dx-btn--dark"
              style={{ width: 'fit-content', marginTop: 8 }}
              onClick={() => setSubmitted(false)}
            >
              <span>Send another brief</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name" className="eyebrow">Your name</label>
              <input
                id="name"
                type="text"
                required
                className="form-input"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email" className="eyebrow">Email address</label>
              <input
                id="email"
                type="email"
                required
                className="form-input"
                placeholder="jane@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="service" className="eyebrow">What do you need?</label>
              <select
                id="service"
                className="form-select"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option>Brand Strategy</option>
                <option>Visual Identity</option>
                <option>Web Design &amp; Dev</option>
                <option>Motion Systems</option>
                <option>Full Brand Journey</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="budget" className="eyebrow">Estimated budget</label>
              <select
                id="budget"
                className="form-select"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
              >
                <option>$4,000 – $6,500</option>
                <option>$6,500 – $15,000</option>
                <option>$15,000 – $30,000</option>
                <option>$30,000+</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="message" className="eyebrow">Tell us about the project</label>
              <textarea
                id="message"
                required
                className="form-textarea"
                placeholder="Timeline, goals, links, or anything else that helps..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="dx-btn dx-btn--dark" style={{ width: 'fit-content' }}>
              <span>Send brief</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </button>
          </form>
        )}
      </section>
    </main>
  );
};
