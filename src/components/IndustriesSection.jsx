const INDUSTRIES = [
  {
    title: 'Mining & Mineral Exploration',
    description:
      'Supporting platinum, gold, coal, iron ore, and base-metal operations with accurate exploration and grade-control drilling.',
  },
  {
    title: 'Civil & Infrastructure',
    description:
      'Geotechnical site investigations for bridges, dams, highways, rail corridors, and heavy industrial foundations.',
  },
  {
    title: 'Energy & Utilities',
    description:
      'Subsurface drilling for power generation facilities, substation foundations, and renewable energy developments.',
  },
  {
    title: 'Water & Environmental',
    description:
      'Monitoring wells, dewatering boreholes, and hydrogeological testing for sustainable resource management.',
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="section section--offwhite">
      <div className="section__container">
        <div className="section__header section__header--center">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Industries We Serve</span>
          </div>
          <h2 className="section__title">
            Supporting Key Sectors Across South Africa
          </h2>
          <p className="section__subtitle">
            Our drilling capabilities are structured to meet the technical and
            regulatory demands of multiple industrial sectors.
          </p>
        </div>

        <div className="grid grid--4">
          {INDUSTRIES.map((industry) => (
            <article key={industry.title} className="card card--light">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 21h18" />
                  <path d="M5 21V7l8-4v18" />
                  <path d="M19 21V11l-6-4" />
                </svg>
              </div>
              <h3 className="card__title">{industry.title}</h3>
              <p className="card__text">{industry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
