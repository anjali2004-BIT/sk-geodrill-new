import { useState, useEffect, useRef } from 'react';
import heroVideo from '../assets/main-banner.mp4';
import heroRigImg from '../assets/hero-rig.jpg';
import './Hero.css';

const FEATURES = [
  {
    label: 'Advanced Drilling Solutions',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2L15 7H9L12 2Z" />
        <path d="M10 7H14V17L12 21L10 17V7Z" />
        <path d="M5 21H19" />
      </svg>
    ),
  },
  {
    label: 'Safety First Always',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Trusted Partner in Mining',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M16 11c1.66 0 3-1.34 3-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3z" />
        <path d="M8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3z" />
        <path d="M2 19c0-2.5 2.7-4 6-4s6 1.5 6 4" />
        <path d="M14 15.5c2.7.4 6 1.7 6 3.5" />
      </svg>
    ),
  },
  {
    label: 'Serving South Africa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const hasLeftViewport = useRef(false);

  useEffect(() => {
    const node = heroRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (hasLeftViewport.current) {
            hasLeftViewport.current = false;
            setAnimKey((prev) => prev + 1);
          }
          setIsVisible(true);
        } else {
          hasLeftViewport.current = true;
          setIsVisible(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeSlide === 0 && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      return undefined;
    }

    if (activeSlide === 1) {
      const timer = setTimeout(() => {
        setActiveSlide(0);
      }, 5000);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [activeSlide]);

  const handleVideoEnded = () => {
    setActiveSlide(1);
  };

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="hero__media" aria-hidden="true">
        {/* Slide 1: Main Banner Video */}
        <video
          ref={videoRef}
          className={`hero__video hero__slide ${
            activeSlide === 0 ? 'is-active' : ''
          }`}
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster={heroRigImg}
          onEnded={handleVideoEnded}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Slide 2: Existing Hero Rig Image */}
        <div
          className={`hero__bg hero__slide ${
            activeSlide === 1 ? 'is-active' : ''
          }`}
          style={{ backgroundImage: `url(${heroRigImg})` }}
        />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__container">
        {isVisible && (
          <div key={animKey} className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-bar" aria-hidden="true" />
            <span>PRECISION &bull; SAFETY &bull; RELIABILITY</span>
            <span className="hero__eyebrow-bar" aria-hidden="true" />
          </div>

          <h1
            className="hero__title"
            aria-label="EXPERT BOREHOLE & MINING DRILLING SERVICES"
          >
            {[
              { text: 'EXPERT BOREHOLE &', accent: false, offset: 0 },
              { text: 'MINING DRILLING', accent: true, offset: 17 },
              { text: 'SERVICES', accent: false, offset: 32 },
            ].map((line) => (
              <span
                key={line.text}
                className={`hero__title-line ${
                  line.accent ? 'hero__title-accent' : ''
                }`}
                aria-hidden="true"
              >
                {line.text.split('').map((char, idx) => (
                  <span
                    key={`${line.text}-${idx}`}
                    className="hero__char"
                    style={{
                      animationDelay: `${0.35 + (line.offset + idx) * 0.045}s`,
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero__description">
            Delivering reliable and professional drilling solutions for mining
            and borehole projects across South Africa.
          </p>

          <div className="hero__actions">
            <a
              href="#services"
              className="hero__btn hero__btn--primary"
              onClick={(e) => handleScrollTo(e, '#services')}
            >
              Explore Our Services
              <svg
                className="hero__btn-icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            <a
              href="#quote"
              className="hero__btn hero__btn--secondary"
              onClick={(e) => handleScrollTo(e, '#quote')}
            >
              Request a Quote
            </a>
          </div>
        </div>
        )}
      </div>

      <div className="hero__feature-bar">
        <div className="hero__feature-container">
          {FEATURES.map((feature) => (
            <div key={feature.label} className="hero__feature-item">
              <span className="hero__feature-icon" aria-hidden="true">
                {feature.icon}
              </span>
              <span className="hero__feature-label">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
