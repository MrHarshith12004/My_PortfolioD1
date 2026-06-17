import { motion } from 'motion/react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { OWNER, TYPING_ROLES, HERO_INTRO } from '../utils/constants';

export default function Hero() {
  const typingText = useTypingEffect(TYPING_ROLES, 80, 40, 1500);

  return (
    <section id="home" className="hero">
      <img src="/hero-bg.png" alt="" className="hero-bg" aria-hidden="true" />

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          <div className="hero-eyebrow">Welcome to my portfolio</div>

          <h1 className="hero-title">
            Hello, I'm<br />
            <span style={{ color: '#ffc000' }}>Harshith S</span>
          </h1>

          <div className="hero-typing">
            I am a <span className="typing-text">{typingText}</span>
            <span className="typing-cursor" />
          </div>

          <p className="hero-description">{HERO_INTRO}</p>

          <div className="hero-actions">
            <a href={OWNER.resumeLink} className="btn-giallo" download>
              Download Resume <span className="arrow">→</span>
            </a>
            <a href="#contact" className="btn-ghost btn-ghost--light" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Contact Me <span className="arrow">→</span>
            </a>
          </div>

          <div className="hero-social">
            <a href={OWNER.github} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              GH
            </a>
            <a href={OWNER.linkedin} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              IN
            </a>
            <a href={`mailto:${OWNER.email}`} className="social-link" aria-label="Email">
              @
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 3.0 }}
        >
          <img src="/profile.png" alt="Harshith S" className="hero-image" />
        </motion.div>
      </div>
    </section>
  );
}
