const CAPABILITIES = [
  {
    num: '01',
    title: 'Geological & Lithological Adaptability',
    description:
      'Proven drilling methodologies for hard-rock formations, fractured zones, and variable overburden.',
  },
  {
    num: '02',
    title: 'High Core Recovery & Sample Integrity',
    description:
      'Strict handling, orientation, and contamination-control protocols to protect sample quality.',
  },
  {
    num: '03',
    title: 'Rapid Site Mobilization',
    description:
      'Self-sufficient field teams and mobile support units ready for deployment across South Africa.',
  },
  {
    num: '04',
    title: 'Daily Production & QA Reporting',
    description:
      'Structured shift logs, meterage tracking, and clear communication with site geologists and engineers.',
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section section--steel">
      <div className="section__container">
        <div className="about__grid" style={{ marginBottom: '40px' }}>
          <div className="section__header" style={{ marginBottom: 0 }}>
            <div className="section__eyebrow">
              <span className="section__eyebrow-bar" aria-hidden="true" />
              <span>Our Expertise &amp; Capabilities</span>
            </div>
            <h2 className="section__title">
              Technical Precision From Collar to Target Depth
            </h2>
            <p className="section__subtitle">
              Our operational model pairs experienced drillers with disciplined
              engineering oversight to deliver consistent results.
            </p>
          </div>

          <div className="about__media">
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80"
              alt="Drilling professionals operating machinery at a drilling site"
              className="media-card__img"
              style={{ height: '260px', borderRadius: '6px' }}
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid grid--2">
          {CAPABILITIES.map((item) => (
            <div key={item.num} className="capability-item">
              <div className="capability-item__num">{item.num}</div>
              <div>
                <h3 className="capability-item__title">{item.title}</h3>
                <p className="capability-item__text">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
