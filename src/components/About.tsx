import { motion } from 'framer-motion'
import { about, profile } from '../data/content'
import styles from './About.module.css'

export function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="sectionInner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sectionLabel">{about.heading}</span>
          <h2 className="sectionTitle">Built for payment systems that stay consistent</h2>
          <p className={styles.body}>{about.body}</p>
          <p className={styles.summary}>{profile.summary}</p>
        </motion.div>
      </div>
    </section>
  )
}
