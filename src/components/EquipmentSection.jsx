import { useState, useEffect } from 'react';
import aboutMiningImg from '../assets/about-mining.jpg';
import miningExcavatorImg from '../assets/mining-excavator.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import miningProcessingImg from '../assets/mining-processing.jpg';
import equipmentShowcaseVideo from '../assets/equipment-showcase.mp4';

const EQUIPMENT = [
  {
    title: 'Hydraulic Excavators',
    description:
      'High-capacity hydraulic excavators engineered for open-pit overburden removal, bench loading, and bulk ore excavation.',
    image: miningExcavatorImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 17h18v2H3z" />
        <path d="M5 17V9l5-3 4 3h5v8" />
        <circle cx="8" cy="17" r="2" />
        <circle cx="16" cy="17" r="2" />
      </svg>
    ),
  },
  {
    title: 'Mining Haul Trucks',
    description:
      'Heavy-duty articulated and rigid-frame haul trucks built for reliable material transport across rugged mining terrain.',
    image: miningHaulImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Crushing & Screening Fleet',
    description:
      'Mobile crushing, screening, and site-support machinery supporting efficient mineral processing and stockpile management.',
    image: miningProcessingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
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
    if (
      !formState.fullName.trim() ||
      !formState.email.trim() ||
      !formState.phone.trim() ||
      !formState.message.trim()
    ) {
      setSubmitStatus({
        type: 'error',
        text: 'Please complete all required fields before sending your enquiry.',
      });
      return;
    }

    const subject = encodeURIComponent(
      `Mining Equipment Enquiry: ${selectedEquipment}`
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
    <section id="equipment" className="section equipment-overview">
      <div className="section__container">
        <div className="equipment-overview__header">
          <span className="equipment-overview__label">
            EQUIPMENT &amp; FLEET OVERVIEW
          </span>
          <h2 className="equipment-overview__title">
            DRILLING EQUIPMENT &amp; HEAVY MACHINERY
          </h2>
          <p className="equipment-overview__description">
            Explore our drilling equipment capabilities and flexible fleet
            resources, supporting borehole drilling, underground operations and
            mineral exploration projects across South Africa.
          </p>
        </div>

        <div className="equipment-stats">
          <div className="equipment-stats__item">
            <span className="equipment-stats__value">04</span>
            <span className="equipment-stats__label">
              Core Drilling Services
            </span>
          </div>
          <div className="equipment-stats__item">
            <span className="equipment-stats__value">02</span>
            <span className="equipment-stats__label">
              Equipment Sourcing Options
            </span>
          </div>
          <div className="equipment-stats__item">
            <span className="equipment-stats__value">
              SURFACE &amp; UNDERGROUND
            </span>
            <span className="equipment-stats__label">
              Drilling Capabilities
            </span>
          </div>
          <div className="equipment-stats__item">
            <span className="equipment-stats__value">SOUTH AFRICA</span>
            <span className="equipment-stats__label">Operating Market</span>
          </div>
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
                  Explore Service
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

        {/* Mining Operations Video Showcase */}
        <div className="video-showcase">
          <div className="video-showcase__info">
            <span className="media-card__tag">Equipment Showcase</span>
            <h3 className="video-showcase__title">
              Heavy Mining Machinery in Action
            </h3>
            <p className="video-showcase__text">
              See how our excavators, haul trucks, and site-support machinery
              operate on-site with disciplined safety, load management, and
              continuous productivity.
            </p>
          </div>

          <div className="video-showcase__player">
            {playing ? (
              <video
                className="video-showcase__video"
                autoPlay
                muted
                loop
                playsInline
                poster={aboutMiningImg}
              >
                <source src={equipmentShowcaseVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <button
                type="button"
                className="video-showcase__poster"
                onClick={() => setPlaying(true)}
                aria-label="Play mining equipment showcase video"
              >
                <img
                  src={aboutMiningImg}
                  alt="South African open-pit mining machinery video preview"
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
          <div className="equip-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="equip-modal__close"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              &times;
            </button>

            <h3 id="equip-modal-title" className="equip-modal__title">
              Interested in Our Mining Equipment?
            </h3>
            <p className="equip-modal__sub">
              Contact our team to learn more about our heavy mining machinery
              and available support solutions.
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
