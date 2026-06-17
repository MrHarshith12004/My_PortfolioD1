import { motion } from 'motion/react';
import { OWNER } from '../utils/constants';

const GITHUB_USERNAME = 'MrHarshith12004';

export default function GitHub() {
  return (
    <section id="github" className="surface-white section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>GitHub Activity</h2>
          <a href={OWNER.github} className="section-link" target="_blank" rel="noopener noreferrer">
            View Profile <span>→</span>
          </a>
        </motion.div>

        <div className="github-stats-grid">
          <motion.div
            className="github-stat-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=dark&bg_color=202020&title_color=ffc000&icon_color=ffc000&text_color=ffffff&border_color=494949&hide_border=false`}
              alt="GitHub Stats"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="github-stat-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=dark&bg_color=202020&title_color=ffc000&text_color=ffffff&border_color=494949&hide_border=false`}
              alt="Most Used Languages"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="github-stat-card"
            style={{ gridColumn: '1 / -1' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=dark&background=202020&ring=ffc000&fire=ffc000&currStreakLabel=ffc000&border=494949`}
              alt="GitHub Streak"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="github-stat-card"
            style={{ gridColumn: '1 / -1' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${GITHUB_USERNAME}&bg_color=202020&color=ffffff&line=ffc000&point=ffc000&area=true&area_color=ffc000&hide_border=false&custom_title=Contribution%20Graph`}
              alt="Contribution Graph"
              loading="lazy"
              style={{ width: '100%' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
