import aboutMiningImg from '../assets/about-mining.jpg';
import miningSupportImg from '../assets/mining-support.jpg';
import miningExcavatorImg from '../assets/mining-excavator.jpg';
import miningProcessingImg from '../assets/mining-processing.jpg';

const INDUSTRIES = [
  {
    title: 'MINING & BLASTHOLE DRILLING',
    description:
      'Exploration, grade-control and production drilling for open-pit and surface mining operations.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2v14" />
        <path d="M9 5h6v6H9z" />
        <path d="M10 16l2 5 2-5" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    title: 'BOREHOLE & WATER SUPPLY',
    description:
      'Exploration, dewatering and water boreholes for mining and industrial sites.',
    image: miningSupportImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
      </svg>
    ),
  },
  {
    title: 'EXPLORATION & CORE DRILLING',
    description:
      'Geological and resource investigation drilling for mineral exploration and reserve assessment.',
    image: miningExcavatorImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    title: 'DEWATERING & MINE WATER MANAGEMENT',
    description:
      'Dewatering boreholes and groundwater control for safe, continuous mining operations.',
    image: miningProcessingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 3v6m-4-4v4m8-4v4" />
        <path d="M4 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
        <path d="M4 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
      </svg>
    ),
  },
];

const INDUSTRY_VALUES = [
  {
    label: 'SAFETY FIRST',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4zm-1 12l5-5-1.4-1.4L11 11.2 9.4 9.6 8 11l3 3z" />
      </svg>
    ),
  },
  {
    label: 'OPERATIONAL RELIABILITY',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.14 12.94a7.49 7.49 0 000-1.88l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96a7.2 7.2 0 00-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54a7.2 7.2 0 00-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.71 8.87a.48.48 0 00.12.61l2.03 1.58a7.49 7.49 0 000 1.88l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.04.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.58-.24 1.12-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 00-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.6 3.6 0 0112 15.6z" />
      </svg>
    ),
  },
  {
    label: 'ENVIRONMENTAL COMPLIANCE',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
    ),
  },
  {
    label: 'SUSTAINABLE MINING',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 17h2v4H3v-4zm4-4h2v8H7v-8zm4-4h2v12h-2V9zm4-4h2v16h-2V5zm4-2h2v18h-2V3z" />
      </svg>
    ),
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="section section--offwhite">
      <div className="section__container">
        <div className="services-showcase__header">
          <div className="services-showcase__eyebrow">
            <span className="services-showcase__line" aria-hidden="true" />
            <span>INDUSTRIES WE SERVE</span>
            <span className="services-showcase__line" aria-hidden="true" />
          </div>
          <h2 className="process-showcase__title">
            Supporting Key Sectors Across{' '}
            <span className="process-showcase__title-highlight">
              South Africa
            </span>
          </h2>
          <p className="services-showcase__subtitle">
            Our drilling and borehole capabilities are structured to meet the
            technical and regulatory demands of multiple industrial sectors.
          </p>
        </div>

        <div className="grid grid--4">
          {INDUSTRIES.map((industry) => (
            <article key={industry.title} className="process-card">
              <div className="process-card__media">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="process-card__img"
                  loading="lazy"
                />
              </div>
              <div className="process-card__body">
                <div className="process-card__head">
                  <span className="process-card__icon" aria-hidden="true">
                    {industry.icon}
                  </span>
                  <h3 className="process-card__title">{industry.title}</h3>
                </div>
                <p className="process-card__text">{industry.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="industries-values">
          {INDUSTRY_VALUES.map((val) => (
            <div key={val.label} className="industries-values__item">
              <span className="industries-values__icon" aria-hidden="true">
                {val.icon}
              </span>
              <span className="industries-values__label">{val.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
