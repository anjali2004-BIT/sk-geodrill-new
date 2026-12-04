import { useState } from 'react';
import coverageMapBg from '../assets/coverage-map-bg.jpg';
import coverageRigBg from '../assets/coverage-rig-bg.jpg';

const COUNTRIES = [
  {
    id: 'ghana',
    name: 'Ghana',
    description:
      'Regional drilling service availability and project support information. Contact our team to discuss your requirements.',
  },
  {
    id: 'mali',
    name: 'Mali',
    description:
      'Regional drilling service availability and project support information for Mali. Contact our team to discuss your requirements.',
  },
  {
    id: 'burkina-faso',
    name: 'Burkina Faso',
    description:
      'Regional drilling service availability and project support information for Burkina Faso. Contact our team to discuss your requirements.',
  },
  {
    id: 'cote-divoire',
    name: "Côte d'Ivoire",
    description:
      "Regional drilling service availability and project support information for Côte d'Ivoire. Contact our team to discuss your requirements.",
  },
  {
    id: 'guinea',
    name: 'Guinea',
    description:
      'Regional drilling service availability and project support information for Guinea. Contact our team to discuss your requirements.',
  },
  {
    id: 'senegal',
    name: 'Senegal',
    description:
      'Regional drilling service availability and project support information for Senegal. Contact our team to discuss your requirements.',
  },
  {
    id: 'nigeria',
    name: 'Nigeria',
    description:
      'Regional drilling service availability and project support information for Nigeria. Contact our team to discuss your requirements.',
  },
  {
    id: 'mauritania',
    name: 'Mauritania',
    description:
      'Regional drilling service availability and project support information for Mauritania. Contact our team to discuss your requirements.',
  },
  {
    id: 'niger',
    name: 'Niger',
    description:
      'Regional drilling service availability and project support information for Niger. Contact our team to discuss your requirements.',
  },
];

export default function CoverageSection() {
  const [selectedId, setSelectedId] = useState('ghana');

  const activeCountry =
    COUNTRIES.find((c) => c.id === selectedId) || COUNTRIES[0];

  return (
    <section id="coverage" className="section coverage-section">
      {/* Subtle background West Africa / Africa map silhouette */}
      <img
        src={coverageMapBg}
        alt=""
        className="coverage-section__bg-map"
        aria-hidden="true"
      />

      {/* Realistic industrial drilling rig background top-right */}
      <img
        src={coverageRigBg}
        alt=""
        className="coverage-section__bg-rig"
        aria-hidden="true"
      />

      {/* Top-right & bottom-right orange diagonal stripes */}
      <div className="coverage-section__stripes-top" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="coverage-section__stripes-bottom" aria-hidden="true">
        <span />
      </div>

      <div className="section__container coverage-section__container">
        <div className="coverage-section__header">
          <div className="services-showcase__eyebrow">
            <span className="services-showcase__line" aria-hidden="true" />
            <span>WEST AFRICA COVERAGE</span>
            <span className="services-showcase__line" aria-hidden="true" />
          </div>
          <h2 className="coverage-section__title">
            Interactive Drilling Coverage Map
          </h2>
        </div>

        <div className="coverage-layout">
          <div
            className="coverage-provinces"
            role="group"
            aria-label="West African Countries"
          >
            {COUNTRIES.map((country) => {
              const isActive = country.id === activeCountry.id;
              return (
                <button
                  key={country.id}
                  type="button"
                  className={`coverage-province-card ${
                    isActive ? 'is-active' : ''
                  }`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(country.id)}
                >
                  <span className="coverage-province-card__pin" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </span>
                  <span className="coverage-province-card__divider" aria-hidden="true" />
                  <span className="coverage-province-card__name">{country.name}</span>
                </button>
              );
            })}
          </div>

          <aside
            className="coverage-panel"
            aria-live="polite"
            aria-label="Selected region details"
          >
            <div className="coverage-panel__eyebrow">
              <span className="coverage-panel__label">SELECTED REGION</span>
              <span className="coverage-panel__line" aria-hidden="true" />
            </div>
            <h3 className="coverage-panel__title">{activeCountry.name}</h3>
            <div className="coverage-panel__desc-row">
              <span className="coverage-panel__pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
              </span>
              <p className="coverage-panel__description">
                {activeCountry.description}
              </p>
            </div>

            {/* Orange industrial skyline illustration at bottom */}
            <svg
              className="coverage-panel__skyline"
              viewBox="0 0 360 54"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              <path d="M0 50h360" />
              <path d="M24 50V32h18v18M48 50V22h22v28M76 50V36h16v14M100 50V16h20v34M126 50V28h24v22M158 50V12h14v38M180 50V26h26v24M214 50V4h10v46M219 4V0M232 50V24h22v26M262 50V30h18v20M288 50V18h24v32M320 50V34h18v16" />
            </svg>
          </aside>
        </div>
      </div>
    </section>
  );
}
