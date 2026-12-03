import { useState } from 'react';

const PROJECT_SCOPES = [
  {
    tag: 'Borehole Drilling',
    title: 'Industrial & Mining Water Boreholes',
    description:
      'High-yield water supply boreholes and mine dewatering wells engineered for reliable groundwater access and site water management.',
    image:
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Exploration',
    title: 'Deep-Core Resource Definition',
    description:
      'Multi-rig diamond core drilling programs structured for high core recovery, oriented core logging, and geological confidence.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Geotechnical',
    title: 'Geotechnical & Site Investigation',
    description:
      'Precision borehole profiling and rock-mass characterization for mining infrastructure, industrial plants, and civil structures.',
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
  },
];

const STATS = [
  { value: '9', label: 'South African Provinces Served' },
  { value: '24/7', label: 'Operational & Fleet Support' },
  { value: '100%', label: 'Safety-First Field Compliance' },
  { value: '6+', label: 'Specialized Drilling Methods' },
];

const PROVINCES = [
  {
    name: 'Gauteng',
    focus: 'Industrial boreholes, geotechnical site investigations & dewatering.',
  },
  {
    name: 'Limpopo',
    focus: 'Mineral exploration core drilling & rural/mining water boreholes.',
  },
  {
    name: 'Mpumalanga',
    focus: 'Coal-field geotechnical drilling, RC drilling & dewatering wells.',
  },
  {
    name: 'North West',
    focus: 'Hard-rock exploration drilling & mine water supply boreholes.',
  },
  {
    name: 'Northern Cape',
    focus: 'Deep-hole exploration & arid-region borehole development.',
  },
  {
    name: 'KwaZulu-Natal',
    focus: 'Civil geotechnical drilling & coastal/inland water boreholes.',
  },
  {
    name: 'Free State',
    focus: 'Mining support drilling & agricultural/industrial boreholes.',
  },
  {
    name: 'Western Cape',
    focus: 'Infrastructure geotechnical boreholes & groundwater supply.',
  },
  {
    name: 'Eastern Cape',
    focus: 'Community & industrial borehole drilling and site investigations.',
  },
];

export default function ProjectsSection() {
  const [selectedProvince, setSelectedProvince] = useState(PROVINCES[0]);

  return (
    <section id="projects" className="section section--light">
      <div className="section__container">
        <div className="section__header">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Mining &amp; Drilling Projects</span>
          </div>
          <h2 className="section__title">
            Project Scopes &amp; Nationwide Drilling Coverage
          </h2>
          <p className="section__subtitle">
            We structure every borehole and mining drilling campaign around
            clear technical objectives, disciplined site management, and
            transparent reporting.
          </p>
        </div>

        {/* Animated Project Statistics */}
        <div className="stats-bar">
          {STATS.map((stat) => (
            <div key={stat.label} className="stats-bar__item">
              <div className="stats-bar__value">{stat.value}</div>
              <div className="stats-bar__label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid--3">
          {PROJECT_SCOPES.map((project) => (
            <article key={project.title} className="media-card media-card--light">
              <img
                src={project.image}
                alt={project.title}
                className="media-card__img"
                loading="lazy"
              />
              <div className="media-card__body">
                <span className="media-card__tag">{project.tag}</span>
                <h3 className="media-card__title">{project.title}</h3>
                <p className="media-card__text">{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Drilling Project Map of South Africa */}
        <div className="sa-map-card">
          <div className="sa-map-card__header">
            <div>
              <span className="media-card__tag">South Africa Coverage</span>
              <h3 className="sa-map-card__title">
                Interactive Drilling Coverage Map
              </h3>
              <p className="sa-map-card__sub">
                Select a South African province to view our borehole and mining
                drilling support focus.
              </p>
            </div>
          </div>

          <div className="sa-map-card__body">
            <div className="sa-map-card__provinces" role="tablist" aria-label="South African Provinces">
              {PROVINCES.map((prov) => (
                <button
                  key={prov.name}
                  type="button"
                  role="tab"
                  aria-selected={selectedProvince.name === prov.name}
                  className={`sa-map-card__btn ${
                    selectedProvince.name === prov.name ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedProvince(prov)}
                >
                  {prov.name}
                </button>
              ))}
            </div>

            <div className="sa-map-card__detail" role="tabpanel">
              <div className="sa-map-card__detail-badge">Active Region</div>
              <h4 className="sa-map-card__detail-title">
                {selectedProvince.name}
              </h4>
              <p className="sa-map-card__detail-text">
                {selectedProvince.focus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
