import { OWNER, NAV_LINKS } from '../utils/constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container-lambo">
        <div className="footer-grid">
          <div>
            <div className="footer-title">HARSHITH<span style={{ color: '#ffc000' }}>.</span>S</div>
            <p style={{ fontSize: '12px', letterSpacing: '0.023em', textTransform: 'uppercase', color: '#7d7d7d', lineHeight: 1.8, fontFamily: 'var(--font-lambotype)' }}>
              Java Full Stack Developer building scalable web applications, cloud-native solutions, and modern software architectures.
            </p>
          </div>

          <div>
            <div className="footer-title">Quick Links</div>
            <ul className="footer-links">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                    → {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-title">Connect</div>
            <ul className="footer-links">
              <li><a href={OWNER.github} target="_blank" rel="noopener noreferrer">→ GitHub</a></li>
              <li><a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer">→ LinkedIn</a></li>
              <li><a href={`mailto:${OWNER.email}`}>→ Email</a></li>
              <li><a href={`tel:${OWNER.phone}`}>→ Phone</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} Harshith S. All rights reserved.
          </div>
          <button className="back-to-top" onClick={scrollToTop}>
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
