import aboutMiningImg from '../assets/about-mining.jpg';
import miningExcavatorImg from '../assets/mining-excavator.jpg';
import miningHaulImg from '../assets/mining-haul.jpg';
import miningSupportImg from '../assets/mining-support.jpg';

const MINI_VALUES = [
  'Safety Driven',
  'Reliable Execution',
  'Higher Productivity',
  'Environmental Responsibility',
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Open-Pit & Geological Adaptability',
    description:
      'Proven mining methodologies for hard-rock formations, overburden stripping, and complex pit geometries.',
    image: aboutMiningImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 20h18" />
        <path d="M5 20l4-10 4 4 4-8 2 14" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Ore Quality & Grade Control',
    description:
      'Strict material handling and stockpile segregation protocols to protect mineral grade integrity.',
    image: miningExcavatorImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Rapid Fleet Mobilization',
    description:
      'Self-sufficient field teams and heavy machinery units ready for deployment across South Africa.',
    image: miningSupportImg,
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
    num: '04',
    title: 'Daily Production & QA Reporting',
    description:
      'Structured shift logs, tonnage tracking, and clear communication with mine planners and engineers.',
    image: miningHaulImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 17h2v4H3v-4zm4-4h2v8H7v-8zm4-4h2v12h-2V9zm4-4h2v16h-2V5z" />
      </svg>
    ),
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section section--steel">
      <div className="section__container">
        <div className="about__grid" style={{ marginBottom: '44px' }}>
          <div className="section__header" style={{ marginBottom: 0 }}>
            <div className="section__eyebrow">
              <span className="section__eyebrow-bar" aria-hidden="true" />
              <span>OUR EXPERTISE &amp; CAPABILITIES</span>
            </div>
            <h2 className="section__title">
              Operational Precision Across{' '}
              <span className="cap-title-highlight">Every Mining Phase</span>
            </h2>
            <p className="section__subtitle">
              Our operational model pairs experienced operators with disciplined
              engineering oversight to deliver consistent mining results.
            </p>

            <div className="cap-mini-values">
              {MINI_VALUES.map((val) => (
                <span key={val} className="cap-mini-values__item">
                  <span className="cap-mini-values__dot" aria-hidden="true" />
                  {val}
                </span>
              ))}
            </div>
          </div>

          <div className="about__media" style={{ border: '3px solid var(--yellow)' }}>
            <img
              src={aboutMiningImg}
              alt="Mining professionals and heavy machinery operating at an open-pit mine"
              className="media-card__img"
              style={{ height: '290px', borderRadius: '6px' }}
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid grid--2">
          {CAPABILITIES.map((item) => (
            <article key={item.num} className="cap-card">
              <div className="cap-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cap-card__img"
                  loading="lazy"
                />
                <span className="cap-card__num">{item.num}</span>
              </div>

              <div className="cap-card__body">
                <span className="cap-card__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <h3 className="cap-card__title">{item.title}</h3>
                  <p className="cap-card__text">{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
