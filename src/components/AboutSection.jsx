const PILLARS = [
  'Borehole Drilling Expertise',
  'Mining Drilling Operations',
  'Quality Drilling Equipment',
  'Reliable Field Service',
];

export default function AboutSection() {
  const handleLearnMore = (e) => {
    e.preventDefault();
    const target = document.querySelector('#services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="section section--light">
      <div className="section__container">
        <div className="about__grid">
          <div>
            <div className="section__eyebrow">
              <span className="section__eyebrow-bar" aria-hidden="true" />
              <span>Who We Are</span>
            </div>
            <h2 className="section__title">ABOUT SK GEODRILL</h2>
            <p className="about__lead">
              SK Geodrill is a professional Borehole Drilling and Mining
              Drilling Services company serving clients across South Africa.
            </p>
            <p className="about__body">
              We focus on delivering dependable drilling expertise, reliable
              field operations, quality drilling equipment, and professional
              service. Every project is executed with disciplined planning and
              a commitment to safe, accurate borehole and mining drilling
              results.
            </p>

            <div className="about__pillars">
              {PILLARS.map((pillar) => (
                <div key={pillar} className="about__pillar">
                  <span className="about__pillar-title">{pillar}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '28px' }}>
              <a
                href="#services"
                className="hero__btn hero__btn--primary"
                onClick={handleLearnMore}
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="about__media">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
              alt="Borehole drilling rig and mining drilling operations"
              className="about__image"
              loading="lazy"
            />
            <div className="about__badge">
              <div className="about__badge-title">
                Borehole &amp; Mining Drilling Specialists
              </div>
              <div className="about__badge-text">
                Quality equipment and dedicated field crews across South Africa.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
