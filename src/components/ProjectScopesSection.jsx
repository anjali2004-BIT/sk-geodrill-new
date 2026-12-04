const PROJECT_STATS = [
  { value: '9', label: 'South African Provinces Served' },
  { value: '24/7', label: 'Operational & Fleet Support' },
  { value: '100%', label: 'Safety-First Field Compliance' },
  { value: '6+', label: 'Specialized Drilling Methods' },
];

export default function ProjectScopesSection() {
  return (
    <section id="projects" className="section project-scopes">
      <div className="section__container">
        <div className="project-scopes__header">
          <div className="project-scopes__eyebrow">
            <span className="project-scopes__line" aria-hidden="true" />
            <span>DRILLING PROJECTS &amp; REGIONAL COVERAGE</span>
          </div>
          <h2 className="project-scopes__title">
            Project Scopes &amp; Nationwide Drilling Coverage
          </h2>
          <p className="project-scopes__description">
            From borehole drilling and underground horizontal drilling to
            mineral exploration using RC and RAB drilling methods, SK Geodrill
            supports diverse drilling project requirements across South Africa.
          </p>
        </div>

        <div className="project-scopes__stats">
          {PROJECT_STATS.map((stat) => (
            <div key={stat.label} className="project-scopes__stat">
              <span className="project-scopes__stat-value">{stat.value}</span>
              <span className="project-scopes__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
