const SERVICES = [
  {
    tag: 'Exploration',
    title: 'Diamond Core Drilling',
    description:
      'High-recovery core drilling for mineral exploration and resource definition, delivering intact geological samples across varied rock formations.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Grade Control',
    title: 'Reverse Circulation (RC) Drilling',
    description:
      'Efficient, contamination-controlled RC drilling designed for rapid sample collection and grade control in active mining environments.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Site Investigation',
    title: 'Geotechnical Drilling',
    description:
      'Subsurface investigation, soil and rock sampling, and in-situ testing to support mine design, foundations, and civil infrastructure.',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Open-Pit Mining',
    title: 'Blast Hole Drilling',
    description:
      'Accurate production drilling for open-pit mining and quarrying operations, supporting controlled fragmentation and operational efficiency.',
    image:
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Groundwater',
    title: 'Water Borehole & Dewatering',
    description:
      'Industrial water supply boreholes and mine dewatering wells engineered for sustainable groundwater management.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Precision',
    title: 'Directional & Deep Hole Drilling',
    description:
      'Controlled trajectory drilling for targeted orebody intersections and complex geological structures.',
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section section--dark">
      <div className="section__container">
        <div className="section__header section__header--center">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Our Services</span>
          </div>
          <h2 className="section__title">
            Comprehensive Drilling Services for Every Project Phase
          </h2>
          <p className="section__subtitle">
            From early-stage exploration to production and civil
            geotechnics, we provide tailored drilling methodologies built for
            accuracy and reliability.
          </p>
        </div>

        <div className="grid grid--3">
          {SERVICES.map((service) => (
            <article key={service.title} className="media-card">
              <img
                src={service.image}
                alt={`${service.title} operations`}
                className="media-card__img"
                loading="lazy"
              />
              <div className="media-card__body">
                <span className="media-card__tag">{service.tag}</span>
                <h3 className="media-card__title">{service.title}</h3>
                <p className="media-card__text">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
