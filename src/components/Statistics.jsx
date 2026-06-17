import { motion } from 'motion/react';
import { STATISTICS } from '../utils/constants';
import { useCountUp } from '../hooks/useCountUp';

function StatItem({ stat }) {
  const { count, ref } = useCountUp(stat.value, 2000);

  return (
    <motion.div
      ref={ref}
      className="stat-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="stat-value">
        {count}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section className="surface-carbony section-padding">
      <div className="container-lambo">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>By the Numbers</h2>
          <span className="section-link" style={{ color: '#969696' }}>Achievements</span>
        </motion.div>

        <div className="stats-grid">
          {STATISTICS.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
