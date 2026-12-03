import aboutMiningImg from '../assets/about-mining.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import miningExcavatorImg from '../assets/mining-excavator.jpg';
import miningProcessingImg from '../assets/mining-processing.jpg';
import miningMachineryImg from '../assets/mining-machinery.jpg';
import miningSupportImg from '../assets/mining-support.jpg';

const SERVICES = [
  {
    title: 'Open-Pit Mining Operations',
    description:
      'Structured open-pit excavation, bench development, and bulk earthmoving tailored to South African mining sites.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 20h18" />
        <path d="M5 20l4-10 4 4 4-8 2 14" />
      </svg>
    ),
  },
  {
    title: 'Mineral Exploration',
    description:
      'Systematic geological site assessment, sampling support, and resource evaluation for mining developments.',
    image: miningExcavatorImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    title: 'Mineral Extraction',
    description:
      'Safe, high-efficiency ore extraction and overburden removal utilizing heavy-duty mining fleets.',
    image: miningHaulImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    title: 'Mineral Processing',
    description:
      'Crushing, screening, and material handling support to prepare extracted ore for downstream operations.',
    image: miningProcessingImg,
    ctaLabel: 'Explore Service',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    title: 'Heavy Machinery Support',
    description:
      'Dedicated haulage, loading, and site-support equipment maintained for continuous mining productivity.',
    image: miningMachineryImg,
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
    title: 'Mining Support Services',
    description:
      'Haul road maintenance, stockpile management, and site rehabilitation for compliant mining operations.',
    image: miningSupportImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const handleQuoteClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="section services-showcase">
      <div className="section__container">
        <div className="services-showcase__header">
          <div className="services-showcase__pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
            <span>Our Services</span>
          </div>
          <h2 className="services-showcase__title">
            Comprehensive{' '}
            <span className="services-showcase__title-ribbon">
              Mining Solutions
            </span>
          </h2>
          <p className="services-showcase__subtitle">
            End-to-end support for mining operations, from exploration to
            ongoing site management.
          </p>
          <span className="services-showcase__underline services-showcase__underline--dual" aria-hidden="true" />
        </div>

        <div className="grid grid--3">
          {SERVICES.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card__img"
                  loading="lazy"
                />
                <div className="service-card__banner">
                  <span className="service-card__icon" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3 className="service-card__title">{service.title}</h3>
                </div>
              </div>

              <div className="service-card__body">
                <p className="service-card__text">{service.description}</p>
                <a
                  href="#quote"
                  className="service-card__btn"
                  onClick={handleQuoteClick}
                >
                  {service.ctaLabel || 'Explore Service'}
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
