import heroRigImg from '../assets/hero-rig.jpg';
import './Hero.css';

const FEATURES = [
  {
    label: 'Advanced Drilling Solutions',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2L15 7H9L12 2Z" />
        <path d="M10 7H14V17L12 21L10 17V7Z" />
        <path d="M5 21H19" />
      </svg>
    ),
  },
  {
    label: 'Safety First Always',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Trusted Partner in Mining',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M16 11c1.66 0 3-1.34 3-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3z" />
        <path d="M8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3z" />
        <path d="M2 19c0-2.5 2.7-4 6-4s6 1.5 6 4" />
        <path d="M14 15.5c2.7.4 6 1.7 6 3.5" />
      </svg>
    ),
  },
  {
    label: 'Serving South Africa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
];

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: `url(${heroRigImg})` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-bar" aria-hidden="true" />
            <span>PRECISION &bull; SAFETY &bull; RELIABILITY</span>
            <span className="hero__eyebrow-bar" aria-hidden="true" />
          </div>

          <h1 className="hero__title">
            EXPERT BOREHOLE &amp;{' '}
            <span className="hero__title-accent">MINING DRILLING SERVICES</span>
          </h1>

          <p className="hero__description">
            Delivering reliable and professional drilling solutions for mining
            and borehole projects across South Africa.
          </p>

          <div className="hero__actions">
            <a
              href="#services"
              className="hero__btn hero__btn--primary"
              onClick={(e) => handleScrollTo(e, '#services')}
            >
              Explore Our Services
              <svg
                className="hero__btn-icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            <a
              href="#quote"
              className="hero__btn hero__btn--secondary"
              onClick={(e) => handleScrollTo(e, '#quote')}
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>

      <div className="hero__feature-bar">
        <div className="hero__feature-container">
          {FEATURES.map((feature) => (
            <div key={feature.label} className="hero__feature-item">
              <span className="hero__feature-icon" aria-hidden="true">
                {feature.icon}
              </span>
              <span className="hero__feature-label">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
