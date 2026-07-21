import { motion } from 'framer-motion'
import { projects } from '../data/content'
import styles from './FeaturedWork.module.css'

export function FeaturedWork() {
  return (
    <section className="section" id="work">
      <div className="sectionInner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <span className="sectionLabel">Featured work</span>
          <h2 className="sectionTitle">Payment platforms & backend systems</h2>
        </motion.div>

        <div className={styles.list}>
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`${styles.item} ${index % 2 === 1 ? styles.itemReverse : ''}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.media}>
                <motion.img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className={styles.content}>
                <p className={styles.meta}>
                  {project.role} · {project.period}
                </p>
                <h3 className={styles.company}>{project.company}</h3>
                <p className={styles.location}>{project.location}</p>
                <p className={styles.blurb}>{project.blurb}</p>
                <ul className={styles.bullets}>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className={styles.tech}>
                  {project.tech.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
