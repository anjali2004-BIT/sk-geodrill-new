import aboutMiningImg from '../assets/about-mining.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import miningExcavatorImg from '../assets/mining-excavator.jpg';

const PILLARS = [
  {
    label: 'Open-Pit Mining Operations',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 20h18" />
        <path d="M5 20l4-10 4 4 4-8 2 14" />
      </svg>
    ),
  },
  {
    label: 'Mineral Extraction',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    label: 'Heavy Mining Machinery',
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
    label: 'Mining Support Services',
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
          <div className="about-showcase__content">
            <div className="services-showcase__eyebrow">
              <span className="services-showcase__line" aria-hidden="true" />
              <span>WHO WE ARE</span>
              <span className="services-showcase__line" aria-hidden="true" />
            </div>

            <h2 className="about-showcase__title">
              <span className="about-showcase__title-top">ABOUT</span>
              <span className="about-showcase__title-highlight">
                SK GEODRILL
              </span>
            </h2>

            <div className="about-showcase__text-block">
              <p className="about-showcase__lead">
                SK Geodrill is a West African mining operations and support
                services company delivering dependable field execution across
                open-pit and mineral extraction sites.
              </p>
              <p className="about-showcase__body">
                We focus on safe, disciplined mining site operations, heavy
                machinery support, mineral handling, and reliable project
                delivery tailored to West Africa&apos;s mining industry.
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
              Explore Service
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>

          <div className="about-showcase__collage">
            <div className="about-showcase__photo-main">
              <img
                src={aboutMiningImg}
                alt="West African open-pit mining operations with haul trucks and excavator"
                loading="lazy"
              />
            </div>
            <div className="about-showcase__photo-side">
              <div className="about-showcase__photo-sub">
                <img
                  src={miningHaulImg}
                  alt="Yellow mining haul truck on a West African open-pit haul road"
                  loading="lazy"
                />
              </div>
              <div className="about-showcase__photo-sub">
                <img
                  src={miningExcavatorImg}
                  alt="Hydraulic mining excavator digging rocky ore at an open-pit mine"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
