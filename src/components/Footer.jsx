import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About SK GeoDrill', href: '#about' },
  { label: 'Equipment & Machinery', href: '#equipment' },
  { label: 'Industries We Serve', href: '#industries' },
  { label: 'Featured Projects', href: '#projects' },
  { label: 'Health & Safety', href: '#safety' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact Us', href: '#contact' },
];

const SERVICE_LINKS = [
  { label: 'Open-Pit Mining Operations', href: '#services' },
  { label: 'Mineral Exploration', href: '#services' },
  { label: 'Mineral Extraction', href: '#services' },
  { label: 'Mineral Processing', href: '#services' },
  { label: 'Heavy Machinery Support', href: '#services' },
  { label: 'Mining Support Services', href: '#services' },
];

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__grid">
          {/* Column 1: Brand & Intro */}
          <div className="site-footer__brand-col">
            <a
              href="#hero"
              className="site-footer__brand"
              onClick={(e) => handleLinkClick(e, '#hero')}
              aria-label="SK GeoDrill Home"
            >
              <span className="site-footer__logo-mark" aria-hidden="true">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="36" height="36" rx="6" fill="#174A78" />
                  <path d="M18 6L24 14H12L18 6Z" fill="#FFC928" />
                  <path d="M16 14H20V25L18 30L16 25V14Z" fill="#FFFFFF" />
                  <path
                    d="M11 21H25"
                    stroke="#FFC928"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="site-footer__brand-text">
                <span className="site-footer__brand-sk">SK</span> GEODRILL
              </span>
            </a>

            <p className="site-footer__intro">
              Delivering open-pit mining, mineral extraction, and heavy
              machinery support solutions across South Africa.
            </p>

            <div className="site-footer__socials" aria-label="Social Media">
              <a
                href="#contact"
                className="site-footer__social-link"
                aria-label="LinkedIn"
                onClick={(e) => handleLinkClick(e, '#contact')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#contact"
                className="site-footer__social-link"
                aria-label="Facebook"
                onClick={(e) => handleLinkClick(e, '#contact')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
              <a
                href="#contact"
                className="site-footer__social-link"
                aria-label="X"
                onClick={(e) => handleLinkClick(e, '#contact')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="site-footer__heading">Quick Links</h3>
            <ul className="site-footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="site-footer__heading">Our Services</h3>
            <ul className="site-footer__list">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="site-footer__heading">Contact Info</h3>
            <ul className="site-footer__contact-list">
              <li>
                <span className="site-footer__contact-label">Region</span>
                <span>South Africa</span>
              </li>
              <li>
                <span className="site-footer__contact-label">Email</span>
                <a
                  href="mailto:info@skgeodrill.co.za"
                  className="site-footer__link"
                >
                  info@skgeodrill.co.za
                </a>
              </li>
              <li>
                <span className="site-footer__contact-label">Hours</span>
                <span>Mon – Fri: 07:30 – 17:00 SAST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} <strong>SK GeoDrill</strong>. All
            rights reserved.
          </p>
          <p>
            Tech &amp; Digital Partner:{' '}
            <a
              href="https://wegeni.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link"
            >
              <strong>WeGeni</strong>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
