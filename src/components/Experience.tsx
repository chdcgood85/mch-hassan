import { motion } from 'framer-motion'
import { education, experience } from '../data/content'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="sectionInner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <span className="sectionLabel">Experience</span>
          <h2 className="sectionTitle">Career timeline</h2>
        </motion.div>

        <ol className={styles.timeline}>
          {experience.map((item, i) => (
            <motion.li
              key={`${item.company}-${item.period}`}
              className={styles.item}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <div className={styles.marker} aria-hidden />
              <div className={styles.card}>
                <div className={styles.header}>
                  <h3 className={styles.company}>{item.company}</h3>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <p className={styles.role}>{item.role}</p>
                <p className={styles.location}>{item.location}</p>
                <p className={styles.summary}>{item.summary}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div
          className={styles.education}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h3 className={styles.eduTitle}>Education</h3>
          <p className={styles.eduDegree}>{education.degree}</p>
          <p className={styles.eduMeta}>
            {education.school} · {education.period} · {education.location}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
