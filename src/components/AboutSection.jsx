import heroRigImg from '../assets/hero-rig.jpg';
import aboutMiningImg from '../assets/about-mining.jpg';
import aboutRodsImg from '../assets/about-rods.jpg';

const PILLARS = [
  {
    label: 'Borehole Drilling Expertise',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2L15 7H9L12 2Z" />
        <path d="M10 7H14V17L12 21L10 17V7Z" />
        <path d="M5 21H19" />
      </svg>
    ),
  },
  {
    label: 'Mining Drilling Operations',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 17h18v2H3z" />
        <path d="M5 17V9l5-3 4 3h5v8" />
        <circle cx="8" cy="17" r="2" />
        <circle cx="16" cy="17" r="2" />
      </svg>
    ),
  },
  {
    label: 'Quality Drilling Equipment',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    label: 'Reliable Field Service',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function AboutSection() {
  const handleLearnMore = (e) => {
    e.preventDefault();
    const target = document.querySelector('#services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="section about-showcase">
      <div className="section__container">
        <div className="about-showcase__grid">
          {/* Left Column */}
          <div className="about-showcase__content">
            <div className="about-showcase__eyebrow-row">
              <span className="about-showcase__pill">Who We Are</span>
              <span className="about-showcase__eyebrow-line" aria-hidden="true" />
            </div>

            <h2 className="about-showcase__title">
              <span className="about-showcase__title-top">ABOUT</span>
              <span className="about-showcase__title-highlight">
                SK GEODRILL
              </span>
            </h2>

            <div className="about-showcase__text-block">
              <p className="about-showcase__lead">
                SK Geodrill is a professional Borehole Drilling and Mining
                Drilling Services company serving clients across South Africa.
              </p>
              <p className="about-showcase__body">
                We focus on delivering dependable drilling expertise, reliable
                field operations, quality drilling equipment, and professional
                service. Every project is executed with disciplined planning and
                a commitment to safe, accurate borehole and mining drilling
                results.
              </p>
            </div>

            <div className="about-showcase__pillars">
              {PILLARS.map((pillar) => (
                <div key={pillar.label} className="about-showcase__pillar">
                  <span className="about-showcase__pillar-icon" aria-hidden="true">
                    {pillar.icon}
                  </span>
                  <span className="about-showcase__pillar-label">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="about-showcase__btn"
              onClick={handleLearnMore}
            >
              Learn More
              <svg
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
          </div>

          {/* Right Column: Angled 3-Photo Collage */}
          <div className="about-showcase__collage">
            <div className="about-showcase__photo-main">
              <img
                src={heroRigImg}
                alt="Yellow borehole drilling rig and operator in PPE"
                loading="lazy"
              />
            </div>
            <div className="about-showcase__photo-side">
              <div className="about-showcase__photo-sub">
                <img
                  src={aboutMiningImg}
                  alt="Open-pit mining operations in South Africa"
                  loading="lazy"
                />
              </div>
              <div className="about-showcase__photo-sub">
                <img
                  src={aboutRodsImg}
                  alt="Industrial steel drill rods and drilling equipment"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-showcase__bottom-bar" aria-hidden="true" />
    </section>
  );
}
