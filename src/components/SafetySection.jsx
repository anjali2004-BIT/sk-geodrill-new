const SAFETY_PRACTICES = [
  'Pre-shift risk assessments, toolbox talks, and site-specific hazard identification.',
  'Full personal protective equipment (PPE) compliance and heavy-machinery safety standards.',
  'Routine equipment inspections, lockout/tagout procedures, and emergency readiness.',
  'Environmental stewardship including dust suppression and progressive site rehabilitation.',
];

export default function SafetySection() {
  return (
    <section id="safety" className="section section--light">
      <div className="section__container">
        <div className="safety__grid">
          <div>
            <div className="section__eyebrow">
              <span className="section__eyebrow-bar" aria-hidden="true" />
              <span>Health &amp; Safety</span>
            </div>
            <h2 className="section__title">
              Zero Compromise on Workplace &amp; Environmental Safety
            </h2>
            <p className="section__subtitle">
              Every mining operation is governed by structured health, safety,
              and environmental protocols designed to protect our crews, clients,
              and surrounding communities.
            </p>

            <ul className="safety__list">
              {SAFETY_PRACTICES.map((practice) => (
                <li key={practice} className="safety__list-item">
                  <span className="safety__check" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="safety__panel" style={{ padding: 0, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
              alt="Mining crew wearing safety helmets, high-visibility vests, and PPE on site"
              className="media-card__img"
              style={{ height: '240px' }}
              loading="lazy"
            />
            <div style={{ padding: '32px 30px' }}>
              <h3 className="safety__panel-title">
                Safety-Driven Mining Culture
              </h3>
              <p className="safety__panel-text">
                We empower every operator and site supervisor with the authority
                to pause work if conditions are unsafe. Continuous training,
                transparent incident reporting, and alignment with South African
                mining safety frameworks ensure disciplined execution on every
                shift.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
