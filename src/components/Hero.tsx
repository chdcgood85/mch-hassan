import { motion } from 'framer-motion'
import { profile } from '../data/content'
import styles from './Hero.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.12 + i * 0.1,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
}

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      <div className={styles.glow} aria-hidden />
      <div className={styles.glowSecondary} aria-hidden />
      <div className={styles.inner}>
        <motion.h1
          className={styles.brand}
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          className={styles.headline}
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {profile.title}
        </motion.p>
        <motion.p
          className={styles.support}
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {profile.heroSupport}
        </motion.p>
        <motion.div
          className={styles.meta}
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <span>
            <span className={styles.dot} aria-hidden />
            {profile.location}
          </span>
          <span>
            <span className={styles.dot} aria-hidden />
            {profile.remote}
          </span>
        </motion.div>
        <motion.div
          className={styles.actions}
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <a className="btn btnPrimary" href="#work">
            View Experience
          </a>
          <a className="btn btnGhost" href="#contact">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
