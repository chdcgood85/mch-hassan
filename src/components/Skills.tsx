import { motion } from 'framer-motion'
import { skillGroups } from '../data/content'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="sectionInner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <span className="sectionLabel">Technical skills</span>
          <h2 className="sectionTitle">Stack for reliable financial backends</h2>
        </motion.div>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              className={styles.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <h3 className={styles.title}>{group.title}</h3>
              <div className={styles.chips}>
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
