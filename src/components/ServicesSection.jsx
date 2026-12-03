import heroRigImg from '../assets/hero-rig.jpg';
import aboutMiningImg from '../assets/about-mining.jpg';
import aboutRodsImg from '../assets/about-rods.jpg';

const SERVICES = [
  {
    title: 'Diamond Core Drilling',
    description:
      'High-quality diamond core drilling services for mineral exploration and resource definition.',
    image: heroRigImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    title: 'Reverse Circulation (RC) Drilling',
    description:
      'Fast and cost-effective RC drilling for exploration and grade control in South African terrains.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20" />
        <path d="M8 6l4-4 4 4" />
        <path d="M6 12h12" />
        <path d="M8 18h8" />
      </svg>
    ),
  },
  {
    title: 'Geotechnical Drilling',
    description:
      'Reliable geotechnical drilling for foundations, slope stability and site investigations.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 12l10 5 10-5" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Blast Hole Drilling',
    description:
      'Efficient blast hole drilling services for open-pit mining operations.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7-6-4.6h7.6z" />
      </svg>
    ),
  },
  {
    title: 'Water Borehole & Dewatering',
    description:
      'Professional water borehole drilling and dewatering solutions for mining and industry.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
      </svg>
    ),
  },
  {
    title: 'Directional & Deep Hole Drilling',
    description:
      'Precision directional and deep hole drilling for complex mining projects.',
    image: aboutRodsImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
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
          <div className="services-showcase__eyebrow">
            <span className="services-showcase__line" aria-hidden="true" />
            <span>OUR SERVICES</span>
            <span className="services-showcase__line" aria-hidden="true" />
          </div>
          <h2 className="services-showcase__title">
            OUR <span className="services-showcase__title-yellow">SERVICES</span>
          </h2>
          <p className="services-showcase__subtitle">
            Comprehensive drilling solutions for South Africa&apos;s mining and
            exploration industry.
          </p>
          <span className="services-showcase__underline" aria-hidden="true" />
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
                  Learn More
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
