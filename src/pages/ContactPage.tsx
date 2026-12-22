import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDownRightIcon } from '../components/Icons';
import AnimatedContent from '../components/AnimatedContent';
import MaskRiseTitle from '../components/MaskRiseTitle';
import './SubPages.css';

const SERVICE_OPTIONS = [
  'Brand Strategy',
  'Visual Identity',
  'Website',
  'Motion',
  'Packaging',
  'Not sure yet',
] as const;

const BUDGET_OPTIONS = ['< $10K', '$10–25K', '$25–50K', '$50K +'] as const;

const SERVICE_PARAM_MAP: Record<string, string[]> = {
  'Brand Strategy': ['Brand Strategy'],
  'Visual Identity': ['Visual Identity'],
  'Web Design & Dev': ['Website'],
  'Motion Systems': ['Motion'],
  'Full Brand Journey': ['Brand Strategy', 'Visual Identity', 'Website'],
};

const CONTACT_INFO = [
  { label: 'New business', value: 'hello@deltax.studio', href: 'mailto:hello@deltax.studio' },
  { label: 'Careers', value: 'jobs@deltax.studio', href: 'mailto:jobs@deltax.studio' },
  { label: 'Studio', value: 'Delhi, India — by appointment' },
  { label: 'Availability', value: '2 slots open — Q1 2027' },
];

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const resolveInitialServices = (): string[] => {
    const requested = searchParams.get('service');
    if (requested && SERVICE_PARAM_MAP[requested]) return SERVICE_PARAM_MAP[requested];
    return [];
  };

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    services: resolveInitialServices(),
    budget: '',
    message: '',
  });

  useEffect(() => {
    const requested = searchParams.get('service');
    if (requested && SERVICE_PARAM_MAP[requested]) {
      setForm((prev) => ({ ...prev, services: SERVICE_PARAM_MAP[requested] }));
    }
  }, [searchParams]);

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <div className="svc-shell">
        <div className="contact-layout">
          {/* Left editorial column */}
          <div className="contact-left">
            <AnimatedContent trigger="mount" distance={18} duration={0.65} ease="expo.out">
              <p className="eyebrow contact-eyebrow">[ Start a project ]</p>
            </AnimatedContent>

            <div className="contact-heading">
              <MaskRiseTitle
                text="Let’s"
                className="contact-title-line"
                showDot={false}
                delay={0.04}
              />
              <MaskRiseTitle
                text="talk"
                className="contact-title-line"
                showDot
                delay={0.14}
              />
            </div>

            <AnimatedContent trigger="mount" distance={22} duration={0.75} delay={0.18} ease="expo.out">
              <p className="contact-desc">
                Tell us what you’re building. We reply within one working day with
                next steps, a rough timeline and a ballpark.
              </p>

              <div className="contact-info-list">
                {CONTACT_INFO.map((row) => (
                  <div key={row.label} className="contact-info-row">
                    <span className="contact-info-label">{row.label}</span>
                    {row.href ? (
                      <a href={row.href} className="contact-info-value contact-info-link">
                        {row.value}
                      </a>
                    ) : (
                      <span className="contact-info-value">{row.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </AnimatedContent>
          </div>

          {/* Right form card */}
          <AnimatedContent trigger="mount" distance={32} duration={0.82} delay={0.12} ease="expo.out">
            {submitted ? (
              <div className="contact-card form-success">
                <p className="eyebrow eyebrow--inverse">[ Brief received ]</p>
                <h2 className="t-card-h5">
                  Thanks, {form.name || 'friend'}. We’ll reply within one working day.
                </h2>
                <p className="t-body" style={{ color: 'rgba(244,239,232,0.9)' }}>
                  Your inquiry
                  {form.services.length > 0 ? ` for ${form.services.join(', ')}` : ''}
                  {form.budget ? ` (${form.budget})` : ''} has been logged.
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
              <form className="contact-card" onSubmit={handleSubmit}>
                <div className="contact-row-2">
                  <div className="c-field">
                    <label htmlFor="contact-name" className="c-label">
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="c-input"
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="c-field">
                    <label htmlFor="contact-email" className="c-label">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className="c-input"
                      placeholder="jane@brand.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="c-field">
                  <label htmlFor="contact-company" className="c-label">
                    Company / Brand
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className="c-input"
                    placeholder="Acme Studio"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>

                <div className="c-field">
                  <span className="c-label">What do you need?</span>
                  <div className="c-pills" role="group" aria-label="Services needed">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = form.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          className={`c-pill${active ? ' c-pill--active' : ''}`}
                          onClick={() => toggleService(service)}
                        >
                          <span className="c-pill__box" aria-hidden="true" />
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="c-field">
                  <span className="c-label">Budget</span>
                  <div className="c-pills" role="radiogroup" aria-label="Project budget">
                    {BUDGET_OPTIONS.map((tier) => {
                      const active = form.budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`c-pill${active ? ' c-pill--active' : ''}`}
                          onClick={() => setForm({ ...form, budget: tier })}
                        >
                          <span className="c-pill__radio" aria-hidden="true" />
                          <span>{tier}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="c-field">
                  <label htmlFor="contact-message" className="c-label">
                    Tell us about the project *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    className="c-input c-textarea"
                    placeholder="Goals, timing, anything we should know"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <div className="c-submit-row">
                  <button type="submit" className="dx-btn dx-btn--blue c-submit-btn">
                    <span>Send brief</span>
                    <span className="dx-btn__icon">
                      <span className="dx-btn__arrow">
                        <ArrowDownRightIcon size={13} />
                      </span>
                    </span>
                  </button>
                  <span className="c-reply-note">
                    We reply within one working day
                  </span>
                </div>
              </form>
            )}
          </AnimatedContent>
        </div>
      </div>
    </main>
  );
};
