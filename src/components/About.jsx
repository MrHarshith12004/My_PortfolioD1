import { motion } from 'motion/react';
import { ABOUT_TEXT } from '../utils/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <section id="about" className="surface-white section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2>About Me</h2>
          <a href="#contact" className="section-link" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Get in touch <span>→</span>
          </a>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <div style={{ fontSize: '12px', letterSpacing: '0.023em', textTransform: 'uppercase', color: '#ffc000', marginBottom: '16px' }}>
              Who I Am
            </div>
            <h3 className="lambo-heading" style={{ marginBottom: '24px', color: '#202020' }}>
              A Passionate Developer Building the Future
            </h3>
            <p className="lambo-body" style={{ color: '#7d7d7d', lineHeight: 1.8 }}>
              {ABOUT_TEXT}
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } } }}
          >
            <div className="about-details-grid">
              {[
                { label: 'Name', value: 'Harshith S' },
                { label: 'Role', value: 'Full Stack Developer' },
                { label: 'Location', value: 'Karnataka, India' },
                { label: 'Education', value: 'B.E. in CSE' },
                { label: 'Email', value: 'harshithsachary@gmail.com' },
                { label: 'Specialization', value: 'Java & Cloud' },
              ].map((item) => (
                <div key={item.label} style={{ borderLeft: '2px solid #ffc000', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '0.023em', textTransform: 'uppercase', color: '#969696', marginBottom: '4px', fontFamily: 'var(--font-lambotype)' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '16px', letterSpacing: '0.023em', textTransform: 'uppercase', fontFamily: 'var(--font-lambotype)', color: '#202020' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
