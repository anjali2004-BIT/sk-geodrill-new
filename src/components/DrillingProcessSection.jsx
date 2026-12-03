import aboutMiningImg from '../assets/about-mining.jpg';
import miningSupportImg from '../assets/mining-support.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import miningProcessingImg from '../assets/mining-processing.jpg';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Planning & Survey',
    description:
      'Evaluating geological formations, pit geometry, and haulage routes to structure safe mining operations.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="8" y="3" width="8" height="6" rx="1" />
        <circle cx="12" cy="6" r="1.5" />
        <path d="M12 9v4" />
        <path d="M6 21l6-8 6 8" />
        <path d="M9 17h6" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Fleet Mobilization & Prep',
    description:
      'Deploying excavators, drill rigs (blasthole drilling), and site-support units with full pre-shift safety inspections.',
    image: miningSupportImg,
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
    step: '03',
    title: 'Mineral Extraction & Haulage',
    description:
      'Controlled overburden stripping, ore extraction, and haulage to designated stockpiles or processing plants.',
    image: miningHaulImg,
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
    step: '04',
    title: 'Processing & Rehabilitation',
    description:
      'Material crushing, screening support, and progressive site rehabilitation aligned with environmental standards.',
    image: miningProcessingImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 18l10-8 6 4" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="14" cy="15" r="2" />
        <path d="M17 19h4v-4" />
      </svg>
    ),
  },
];

const VALUES = [
  {
    label: 'Safety First',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4zm-1 12l5-5-1.4-1.4L11 11.2 9.4 9.6 8 11l3 3z" />
      </svg>
    ),
  },
  {
    label: 'Efficient Operations',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.14 12.94a7.49 7.49 0 000-1.88l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96a7.2 7.2 0 00-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54a7.2 7.2 0 00-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.71 8.87a.48.48 0 00.12.61l2.03 1.58a7.49 7.49 0 000 1.88l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.04.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.58-.24 1.12-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 00-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.6 3.6 0 0112 15.6z" />
      </svg>
    ),
  },
  {
    label: 'Environmental Care',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
    ),
  },
  {
    label: 'Sustainable Mining',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 17h2v4H3v-4zm4-4h2v8H7v-8zm4-4h2v12h-2V9zm4-4h2v16h-2V5zm4-2h2v18h-2V3z" />
      </svg>
    ),
  },
];

export default function DrillingProcessSection() {
  return (
    <section id="process" className="section process-showcase">
      <div className="section__container">
        <div className="services-showcase__header">
          <div className="services-showcase__eyebrow">
            <span className="services-showcase__line" aria-hidden="true" />
            <span>OUR MINING PROCESS</span>
            <span className="services-showcase__line" aria-hidden="true" />
          </div>
          <h2 className="process-showcase__title">
            Step-by-Step{' '}
            <span className="process-showcase__title-highlight">
              Mining Operations
            </span>{' '}
            Execution
          </h2>
          <p className="services-showcase__subtitle">
            A structured, safety-first workflow from initial site planning
            through to mineral extraction and rehabilitation.
          </p>
        </div>

        <div className="grid grid--4">
          {PROCESS_STEPS.map((item) => (
            <article key={item.step} className="process-card">
              <div className="process-card__media">
                <img
                  src={item.image}
                  alt={`${item.title} — step ${item.step}`}
                  className="process-card__img"
                  loading="lazy"
                />
              </div>

              <div className="process-card__body">
                <div className="process-card__head">
                  <span className="process-card__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="process-card__title">{item.title}</h3>
                </div>
                <p className="process-card__text">{item.description}</p>
                <span className="process-card__bar" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <div className="process-values-bar">
          {VALUES.map((val) => (
            <div key={val.label} className="process-values-bar__item">
              <span className="process-values-bar__icon" aria-hidden="true">
                {val.icon}
              </span>
              <span className="process-values-bar__label">{val.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
