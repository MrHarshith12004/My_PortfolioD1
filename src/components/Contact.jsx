import { useState } from 'react';
import { motion } from 'motion/react';
import { OWNER } from '../utils/constants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="surface-carbony section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Get in Touch</h2>
          <span className="section-link" style={{ color: '#969696' }}>Let's Connect</span>
        </motion.div>

        <div className="contact-grid">
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="YOUR NAME"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="YOUR EMAIL"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="SUBJECT"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="YOUR MESSAGE"
                required
              />
            </div>
            <button type="submit" className="btn-giallo" style={{ alignSelf: 'flex-start' }}>
              {submitted ? 'Message Sent ✓' : 'Send Message'} <span className="arrow">→</span>
            </button>
          </motion.form>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <div style={{ fontSize: '12px', letterSpacing: '0.023em', textTransform: 'uppercase', color: '#ffc000', marginBottom: '16px', fontFamily: 'var(--font-lambotype)' }}>
                Contact Information
              </div>
              <p className="lambo-body" style={{ color: '#969696', marginBottom: '32px' }}>
                Feel free to reach out for collaboration, opportunities, or just a friendly conversation about technology.
              </p>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">📧</div>
              <div>
                <div className="contact-info-label">Email</div>
                <a href={`mailto:${OWNER.email}`} className="contact-info-value" style={{ transition: 'color 0.3s' }}>
                  {OWNER.email}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">📱</div>
              <div>
                <div className="contact-info-label">Phone</div>
                <a href={`tel:${OWNER.phone}`} className="contact-info-value">
                  {OWNER.phone}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">📍</div>
              <div>
                <div className="contact-info-label">Location</div>
                <div className="contact-info-value">{OWNER.location}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <a href={OWNER.github} className="social-link" target="_blank" rel="noopener noreferrer">GH</a>
              <a href={OWNER.linkedin} className="social-link" target="_blank" rel="noopener noreferrer">IN</a>
              <a href={`mailto:${OWNER.email}`} className="social-link">@</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
