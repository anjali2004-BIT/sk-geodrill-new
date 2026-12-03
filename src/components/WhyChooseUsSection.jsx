const REASONS = [
  {
    title: 'Precision & Data Integrity',
    description:
      'Accurate borehole alignment and clean sample recovery that geologists and engineers can rely on.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Dependable Fleet Availability',
    description:
      'Proactive maintenance and on-site spares minimize downtime and keep drilling schedules on track.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Experienced Field Crews',
    description:
      'Skilled drillers and supervisors trained for complex South African ground and weather conditions.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear project scoping, daily shift reporting, and responsive coordination from mobilization to demobilization.',
    image:
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=800&q=80',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="section section--yellow-tint">
      <div className="section__container">
        <div className="section__header section__header--center">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="section__title">
            Built for Reliability in Every Metre Drilled
          </h2>
          <p className="section__subtitle">
            Clients partner with SK GeoDrill for our technical discipline,
            safety culture, and commitment to operational excellence.
          </p>
        </div>

        <div className="grid grid--4">
          {REASONS.map((reason) => (
            <article key={reason.title} className="media-card media-card--light media-card--yellow-top">
              <img
                src={reason.image}
                alt={reason.title}
                className="media-card__img"
                style={{ height: '165px' }}
                loading="lazy"
              />
              <div className="media-card__body">
                <h3 className="media-card__title">{reason.title}</h3>
                <p className="media-card__text">{reason.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
