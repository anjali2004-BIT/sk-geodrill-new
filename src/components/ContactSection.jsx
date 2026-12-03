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
              <span>Contact Us</span>
            </div>
            <h2 className="section__title">
              Ready to Mobilize for Your Next Drilling Project
            </h2>
            <p className="section__subtitle">
              Share your project scope, site location, and drilling
              requirements. Our team will respond with a tailored technical
              and commercial proposal.
            </p>

            <div className="contact__info-list">
              <div className="contact__info-item">
                <div>
                  <div className="contact__info-label">Operations</div>
                  <div className="contact__info-value">
                    South Africa — Mining, Exploration &amp; Infrastructure
                  </div>
                </div>
              </div>
              <div className="contact__info-item">
                <div>
                  <div className="contact__info-label">Email</div>
                  <div className="contact__info-value">
                    info@skgeodrill.co.za
                  </div>
                </div>
              </div>
              <div className="contact__info-item">
                <div>
                  <div className="contact__info-label">Business Hours</div>
                  <div className="contact__info-value">
                    Monday – Friday: 07:30 – 17:00 SAST
                  </div>
                </div>
              </div>
            </div>

            <div className="about__media" style={{ marginTop: '24px' }}>
              <img
                src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=900&q=80"
                alt="SK GeoDrill active mining and borehole drilling site"
                className="media-card__img"
                style={{ height: '190px', borderRadius: '6px' }}
                loading="lazy"
              />
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <h3 className="contact__form-title">Request a Quote</h3>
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
                  Drilling Service
                </label>
                <select id="service" name="service" className="form__select">
                  <option value="Diamond Core Drilling">
                    Diamond Core Drilling
                  </option>
                  <option value="Reverse Circulation Drilling">
                    Reverse Circulation Drilling
                  </option>
                  <option value="Geotechnical Drilling">
                    Geotechnical Drilling
                  </option>
                  <option value="Blast Hole Drilling">
                    Blast Hole Drilling
                  </option>
                  <option value="Water Borehole & Dewatering">
                    Water Borehole &amp; Dewatering
                  </option>
                  <option value="Other / General Inquiry">
                    Other / General Inquiry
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
                placeholder="Tell us about your site location, target depth, and timeline..."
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
