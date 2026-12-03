const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Assessment & Survey',
    description:
      'Evaluating site access, ground conditions, and borehole target depth to select the right drilling methodology and rig.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '02',
    title: 'Rig Mobilization & Setup',
    description:
      'Safe transport, pad leveling, collar preparation, and pre-start safety inspections before drilling commences.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '03',
    title: 'Precision Drilling & Casing',
    description:
      'Controlled borehole advancement with appropriate steel or uPVC casing, grouting, and sample logging.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '04',
    title: 'Testing & Site Handover',
    description:
      'Borehole development, yield or geotechnical testing, clean site rehabilitation, and full technical reporting.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
];

export default function DrillingProcessSection() {
  return (
    <section id="process" className="section section--offwhite">
      <div className="section__container">
        <div className="section__header section__header--center">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Our Drilling Process</span>
          </div>
          <h2 className="section__title">
            Step-by-Step Borehole &amp; Mining Drilling Execution
          </h2>
          <p className="section__subtitle">
            A structured, safety-first workflow from initial site assessment
            through to final borehole handover.
          </p>
        </div>

        <div className="grid grid--4">
          {PROCESS_STEPS.map((item) => (
            <article key={item.step} className="media-card media-card--light">
              <img
                src={item.image}
                alt={`${item.title} — step ${item.step}`}
                className="media-card__img"
                loading="lazy"
              />
              <div className="media-card__body">
                <div className="process__step">{item.step}</div>
                <h3 className="media-card__title">{item.title}</h3>
                <p className="media-card__text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
