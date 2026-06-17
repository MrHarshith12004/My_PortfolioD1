import { motion } from 'motion/react';
import { EXPERIENCE } from '../utils/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="surface-white section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Experience & Journey</h2>
          <span className="section-link" style={{ color: '#7d7d7d' }}>Learning Path</span>
        </motion.div>

        <div className="timeline">
          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.title}
              className="timeline-item"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <div className="timeline-dot" />
              <div className="timeline-date">{item.date}</div>
              <span className="timeline-type">{item.type}</span>
              <div className="timeline-title">{item.title}</div>
              <p className="timeline-desc">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
