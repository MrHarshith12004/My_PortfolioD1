import { motion } from 'motion/react';
import { PROJECTS } from '../utils/constants';

const imageMap = {
  ridechain: '/project-ridechain.png',
  disease: '/project-disease.png',
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2 },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="surface-carbony section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Featured Projects</h2>
          <span className="section-link" style={{ color: '#969696' }}>Built With Passion</span>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <img
                src={imageMap[project.image]}
                alt={project.title}
                className="project-card-image"
              />
              <div className="project-card-body">
                <div className="project-card-icon">{project.icon}</div>
                <div className="project-card-title">{project.title}</div>
                <div className="project-card-subtitle">{project.subtitle}</div>
                <p className="project-card-desc">{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tag">{tech}</span>
                  ))}
                </div>

                <ul className="project-features">
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
