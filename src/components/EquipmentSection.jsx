import { useState, useEffect } from 'react';
import heroRigImg from '../assets/hero-rig.jpg';
import aboutMiningImg from '../assets/about-mining.jpg';
import aboutRodsImg from '../assets/about-rods.jpg';

const EQUIPMENT = [
  {
    title: 'Borehole & Core Drilling',
    description:
      'Track-mounted and truck-mounted hydraulic drilling rigs designed for borehole drilling and core recovery in challenging ground conditions.',
    image: heroRigImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L15 7H9L12 2Z" />
        <path d="M10 7H14V17L12 21L10 17V7Z" />
        <path d="M5 21H19" />
      </svg>
    ),
  },
  {
    title: 'Reverse Circulation & Rotary Drilling',
    description:
      'Specialized drilling rigs and supporting systems designed for efficient drilling operations and reliable sample collection.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    title: 'Support Equipment & Machinery',
    description:
      'Essential support vehicles, mobile workshops, water systems and other equipment to support smooth and efficient drilling operations.',
    image: aboutRodsImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function EquipmentSection() {
  const [playing, setPlaying] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (!selectedEquipment) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedEquipment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEquipment]);

  const handleOpenModal = (e, title) => {
    e.preventDefault();
    setSubmitStatus(null);
    setSelectedEquipment(title);
  };

  const handleCloseModal = () => {
    setSelectedEquipment(null);
    setSubmitStatus(null);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim() || !formState.phone.trim() || !formState.message.trim()) {
      setSubmitStatus({
        type: 'error',
        text: 'Please complete all required fields before sending your enquiry.',
      });
      return;
    }

    const subject = encodeURIComponent(
      `Equipment Enquiry: ${selectedEquipment}`
    );
    const body = encodeURIComponent(
      `Equipment of Interest: ${selectedEquipment}\nFull Name: ${formState.fullName}\nEmail: ${formState.email}\nPhone: ${formState.phone}\nCompany: ${formState.company || 'N/A'}\n\nMessage:\n${formState.message}`
    );

    window.location.href = `mailto:info@skgeodrill.co.za?subject=${subject}&body=${body}`;
    setSubmitStatus({
      type: 'info',
      text: 'Your email client has been opened with your enquiry details.',
    });
  };

  return (
    <section id="equipment" className="section services-showcase">
      <div className="section__container">
        <div className="services-showcase__header">
          <div className="services-showcase__eyebrow">
            <span className="services-showcase__line" aria-hidden="true" />
            <span>DRILLING EQUIPMENT &amp; MACHINERY</span>
            <span className="services-showcase__line" aria-hidden="true" />
          </div>
          <h2 className="services-showcase__title">
            Our Modern{' '}
            <span className="services-showcase__title-yellow">
              Drilling Fleet
            </span>
          </h2>
          <p className="services-showcase__subtitle">
            Reliable drilling equipment and supporting machinery play an
            essential role in delivering efficient drilling operations across
            challenging site conditions.
          </p>
          <span className="services-showcase__underline" aria-hidden="true" />
        </div>

        <div className="grid grid--3">
          {EQUIPMENT.map((item) => (
            <article key={item.title} className="service-card">
              <div className="service-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="service-card__img"
                  loading="lazy"
                />
                <div className="service-card__banner">
                  <span className="service-card__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="service-card__title">{item.title}</span>
                </div>
              </div>

              <div className="service-card__body">
                <div>
                  <h3
                    className="service-card__title"
                    style={{ marginBottom: '10px', fontSize: '1.12rem' }}
                  >
                    {item.title}
                  </h3>
                  <p className="service-card__text">{item.description}</p>
                </div>
                <button
                  type="button"
                  className="service-card__btn"
                  onClick={(e) => handleOpenModal(e, item.title)}
                >
                  Learn More
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Borehole Drilling Equipment Video Showcase */}
        <div className="video-showcase">
          <div className="video-showcase__info">
            <span className="media-card__tag">Equipment Showcase</span>
            <h3 className="video-showcase__title">
              Borehole Drilling Rigs in Action
            </h3>
            <p className="video-showcase__text">
              See how our hydraulic borehole and mining drilling rigs operate
              on-site with precision mast alignment, casing installation, and
              controlled dust and fluid management.
            </p>
          </div>

          <div className="video-showcase__player">
            {playing ? (
              <video
                className="video-showcase__video"
                controls
                autoPlay
                playsInline
                poster={heroRigImg}
              >
                <source
                  src="https://assets.mixkit.co/videos/preview/mixkit-excavator-working-on-a-construction-site-42480-large.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            ) : (
              <button
                type="button"
                className="video-showcase__poster"
                onClick={() => setPlaying(true)}
                aria-label="Play borehole drilling equipment showcase video"
              >
                <img
                  src={heroRigImg}
                  alt="Borehole drilling rig video preview"
                />
                <span className="video-showcase__play-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {selectedEquipment && (
        <div
          className="equip-modal__backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="equip-modal-title"
        >
          <div
            className="equip-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="equip-modal__close"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              &times;
            </button>

            <h3 id="equip-modal-title" className="equip-modal__title">
              Interested in Our Drilling Equipment?
            </h3>
            <p className="equip-modal__sub">
              Contact our team to learn more about our drilling equipment and
              available solutions.
            </p>

            <form onSubmit={handleEnquirySubmit} noValidate>
              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="equip-name">
                    Full Name *
                  </label>
                  <input
                    id="equip-name"
                    type="text"
                    className="form__input"
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState({ ...formState, fullName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="equip-email">
                    Email Address *
                  </label>
                  <input
                    id="equip-email"
                    type="email"
                    className="form__input"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="equip-phone">
                    Phone Number *
                  </label>
                  <input
                    id="equip-phone"
                    type="tel"
                    className="form__input"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="equip-company">
                    Company Name (Optional)
                  </label>
                  <input
                    id="equip-company"
                    type="text"
                    className="form__input"
                    value={formState.company}
                    onChange={(e) =>
                      setFormState({ ...formState, company: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form__group">
                <label className="form__label" htmlFor="equip-interest">
                  Equipment of Interest
                </label>
                <select
                  id="equip-interest"
                  className="form__select"
                  value={selectedEquipment}
                  onChange={(e) => setSelectedEquipment(e.target.value)}
                >
                  {EQUIPMENT.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form__group">
                <label className="form__label" htmlFor="equip-message">
                  Message *
                </label>
                <textarea
                  id="equip-message"
                  className="form__textarea"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  required
                />
              </div>

              <button type="submit" className="form__submit">
                Send Enquiry
              </button>

              {submitStatus && (
                <div
                  className={`form__status ${
                    submitStatus.type === 'error' ? 'form__status--error' : ''
                  }`}
                  role="status"
                >
                  {submitStatus.text}
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
