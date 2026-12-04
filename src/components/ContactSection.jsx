import { useState } from 'react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section id="contact" className="section section--light section--yellow-accent">
      <div id="quote" className="section__container">
        <div className="contact__grid">
          <div>
            <div className="section__eyebrow">
              <span className="section__eyebrow-bar" aria-hidden="true" />
              <span>CONTACT US</span>
            </div>
            <h2 className="section__title">
              Ready to Mobilize for Your Next{' '}
              <span className="contact-title-highlight">Mining Project</span>
            </h2>
            <p className="section__subtitle">
              Share your project scope, site location, and operational
              requirements. Our team will respond with a tailored technical
              and commercial proposal.
            </p>

            <div className="contact__info-list">
              <div className="contact__info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 18h20v2H2z" />
                    <path d="M4 18v-4a8 8 0 0116 0v4" />
                    <path d="M12 6V4" />
                  </svg>
                </span>
                <div>
                  <div className="contact__info-label">OPERATIONS</div>
                  <div className="contact__info-value">
                    South Africa — Open-Pit Mining &amp; Support Services
                  </div>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <div className="contact__info-label">EMAIL</div>
                  <div className="contact__info-value">
                    info@skgeodrill.co.za
                  </div>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                </span>
                <div>
                  <div className="contact__info-label">BUSINESS HOURS</div>
                  <div className="contact__info-value">
                    Monday – Friday: 07:30 – 17:00 SAST
                  </div>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <div className="contact__info-label">CONTACT NUMBER</div>
                  <div className="contact__info-value">
                    +27 (0) 11 000 0000
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <h3 className="contact__form-title">Request a Quote</h3>
            <span className="contact-form-bar" aria-hidden="true" />
            <p className="contact__form-sub">
              Complete the form below and our operations team will get in touch.
            </p>

            <div className="form__row">
              <div className="form__group">
                <label className="form__label" htmlFor="name">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form__input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="form__input"
                  placeholder="Company name"
                />
              </div>
            </div>

            <div className="form__row">
              <div className="form__group">
                <label className="form__label" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form__input"
                  placeholder="name@company.co.za"
                  required
                />
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="service">
                  Mining Service
                </label>
                <select id="service" name="service" className="form__select">
                  <option value="Open-Pit Mining Operations">
                    Open-Pit Mining Operations
                  </option>
                  <option value="Mineral Exploration">
                    Mineral Exploration
                  </option>
                  <option value="Mineral Extraction">
                    Mineral Extraction
                  </option>
                  <option value="Mineral Processing">
                    Mineral Processing
                  </option>
                  <option value="Heavy Machinery Support">
                    Heavy Machinery Support
                  </option>
                  <option value="Mining Support Services">
                    Mining Support Services
                  </option>
                </select>
              </div>
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="message">
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                className="form__textarea"
                placeholder="Tell us about your site location, operational scope, and timeline..."
                required
              />
            </div>

            <button type="submit" className="form__submit">
              Submit Quote Request
            </button>

            {submitted && (
              <div className="form__status" role="status">
                Thank you. Your quote request has been received.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
