import { useState } from 'react';

const EQUIPMENT = [
  {
    tag: 'Borehole & Core',
    title: 'Hydraulic Borehole & Core Rigs',
    description:
      'Track- and truck-mounted hydraulic rigs engineered for high-torque, deep-capacity borehole and core recovery in challenging South African formations.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'High-Production',
    title: 'Reverse Circulation & Rotary Rigs',
    description:
      'High-output pneumatic and rotary systems equipped with auxiliary compressors and boosters for rapid borehole advancement and clean sample return.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Site Support',
    title: 'Support Fleet & Mud Systems',
    description:
      'Dedicated water bowsers, mobile workshops, casing handlers, and closed-loop fluid management systems.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function EquipmentSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="equipment" className="section section--navy-deep">
      <div className="section__container">
        <div className="section__header">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Drilling Equipment &amp; Machinery</span>
          </div>
          <h2 className="section__title">
            Modern Borehole &amp; Mining Drilling Fleet
          </h2>
          <p className="section__subtitle">
            Every rig and support vehicle is maintained under a preventative
            maintenance schedule to maximize mechanical availability in remote
            South African operating environments.
          </p>
        </div>

        <div className="grid grid--3">
          {EQUIPMENT.map((item) => (
            <article key={item.title} className="media-card">
              <img
                src={item.image}
                alt={item.title}
                className="media-card__img"
                loading="lazy"
              />
              <div className="media-card__body">
                <span className="media-card__tag">{item.tag}</span>
                <h3 className="media-card__title">{item.title}</h3>
                <p className="media-card__text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Borehole Drilling Equipment Video Showcase */}
        <div className="video-showcase">
          <div className="video-showcase__info">
            <span className="media-card__tag">Equipment Showcase</span>
            <h3 className="video-showcase__title">
              Borehole Drilling Rigs in Action
            </h3>
            <p className="video-showcase__text">
              See how our hydraulic borehole and mining drilling rigs operate
              on-site with precision mast alignment, casing installation, and
              controlled dust and fluid management.
            </p>
          </div>

          <div className="video-showcase__player">
            {playing ? (
              <video
                className="video-showcase__video"
                controls
                autoPlay
                playsInline
                poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
              >
                <source
                  src="https://assets.mixkit.co/videos/preview/mixkit-excavator-working-on-a-construction-site-42480-large.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            ) : (
              <button
                type="button"
                className="video-showcase__poster"
                onClick={() => setPlaying(true)}
                aria-label="Play borehole drilling equipment showcase video"
              >
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                  alt="Borehole drilling rig video preview"
                />
                <span className="video-showcase__play-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
