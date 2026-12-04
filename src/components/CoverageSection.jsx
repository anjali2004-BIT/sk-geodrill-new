import { useState } from 'react';
import coverageMapBg from '../assets/coverage-map-bg.jpg';
import coverageRigBg from '../assets/coverage-rig-bg.jpg';

const PROVINCES = [
  {
    id: 'gauteng',
    name: 'Gauteng',
    description:
      'Regional drilling service availability and project support information. Contact our team to discuss your requirements.',
  },
  {
    id: 'limpopo',
    name: 'Limpopo',
    description:
      'Regional drilling service availability and project support information for Limpopo. Contact our team to discuss your requirements.',
  },
  {
    id: 'mpumalanga',
    name: 'Mpumalanga',
    description:
      'Regional drilling service availability and project support information for Mpumalanga. Contact our team to discuss your requirements.',
  },
  {
    id: 'north-west',
    name: 'North West',
    description:
      'Regional drilling service availability and project support information for North West. Contact our team to discuss your requirements.',
  },
  {
    id: 'northern-cape',
    name: 'Northern Cape',
    description:
      'Regional drilling service availability and project support information for Northern Cape. Contact our team to discuss your requirements.',
  },
  {
    id: 'kwazulu-natal',
    name: 'KwaZulu-Natal',
    description:
      'Regional drilling service availability and project support information for KwaZulu-Natal. Contact our team to discuss your requirements.',
  },
  {
    id: 'free-state',
    name: 'Free State',
    description:
      'Regional drilling service availability and project support information for Free State. Contact our team to discuss your requirements.',
  },
  {
    id: 'western-cape',
    name: 'Western Cape',
    description:
      'Regional drilling service availability and project support information for Western Cape. Contact our team to discuss your requirements.',
  },
  {
    id: 'eastern-cape',
    name: 'Eastern Cape',
    description:
      'Regional drilling service availability and project support information for Eastern Cape. Contact our team to discuss your requirements.',
  },
];

export default function CoverageSection() {
  const [selectedId, setSelectedId] = useState('gauteng');

  const activeProvince =
    PROVINCES.find((p) => p.id === selectedId) || PROVINCES[0];

  return (
    <section id="coverage" className="section coverage-section">
      {/* Subtle background South Africa / Africa map silhouette */}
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
          <div className="coverage-section__eyebrow">
            <span className="coverage-section__label">SOUTH AFRICA COVERAGE</span>
            <span className="coverage-section__line" aria-hidden="true" />
          </div>
          <h2 className="coverage-section__title">
            Interactive Drilling Coverage Map
          </h2>
          <p className="coverage-section__description">
            Select a South African province to explore our drilling service
            coverage and regional project support.
          </p>
        </div>

        <div className="coverage-layout">
          <div
            className="coverage-provinces"
            role="group"
            aria-label="South African Provinces"
          >
            {PROVINCES.map((province) => {
              const isActive = province.id === activeProvince.id;
              return (
                <button
                  key={province.id}
                  type="button"
                  className={`coverage-province-card ${
                    isActive ? 'is-active' : ''
                  }`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(province.id)}
                >
                  <span className="coverage-province-card__pin" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </span>
                  <span className="coverage-province-card__divider" aria-hidden="true" />
                  <span className="coverage-province-card__name">{province.name}</span>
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
            <h3 className="coverage-panel__title">{activeProvince.name}</h3>
            <div className="coverage-panel__desc-row">
              <span className="coverage-panel__pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
              </span>
              <p className="coverage-panel__description">
                {activeProvince.description}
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
