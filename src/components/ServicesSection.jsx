import aboutMiningImg from '../assets/about-mining.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import boreholeDrillingImg from '../assets/borehole-drilling.jpg';
import horizontalDrillingImg from '../assets/horizontal-drilling.jpg';
import reverseCirculationDrillingImg from '../assets/reverse-circulation-drilling.jpg';
import rotaryAirBlastDrillingImg from '../assets/rotary-air-blast-drilling.jpg';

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
    title: 'Borehole Drilling',
    description:
      'Precision vertical borehole drilling for water supply, dewatering, and geotechnical site investigations across rugged terrain.',
    image: boreholeDrillingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v16" />
        <path d="M8 14l4 4 4-4" />
        <path d="M4 21h16" />
      </svg>
    ),
  },
  {
    title: 'Horizontal Drilling',
    description:
      'Targeted horizontal directional drilling for underground utility installation, slope drainage, and minimal surface disruption.',
    image: horizontalDrillingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h16" />
        <path d="M15 8l4 4-4 4" />
        <path d="M3 6v12" />
      </svg>
    ),
  },
  {
    title: 'Reverse Circulation Drilling',
    description:
      'High-recovery RC exploration drilling delivering uncontaminated rock chip samples for accurate mineral resource estimation.',
    image: reverseCirculationDrillingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v18" />
        <path d="M7 8l5-5 5 5" />
        <path d="M17 16l-5 5-5-5" />
      </svg>
    ),
  },
  {
    title: 'Rotary Air Blast Drilling',
    description:
      'Fast, cost-effective RAB drilling for shallow mineral exploration, geochemical sampling, and production blasthole patterns.',
    image: rotaryAirBlastDrillingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10" />
        <path d="M9 14l3 3 3-3" />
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
