import { motion } from 'motion/react';
import { SKILLS } from '../utils/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="surface-marble section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Skills & Technologies</h2>
          <span className="section-link" style={{ color: '#7d7d7d' }}>What I Work With</span>
        </motion.div>

        <div className="skills-grid">
          {SKILLS.map((category, index) => (
            <motion.div
              key={category.category}
              className="skill-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="skill-card-title">{category.category}</div>
              <div className="skill-items">
                {category.items.map((skill) => (
                  <span key={skill.name} className="skill-item">
                    <span>{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
