import { motion } from 'framer-motion'
import { profile } from '../data/content'
import styles from './Contact.module.css'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\D/g, '')}` },
  { label: 'LinkedIn', value: 'michael-hassan-291692411', href: profile.linkedin },
  { label: 'GitHub', value: 'mauricio0607', href: profile.github },
]

export function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className="sectionInner">
        <motion.div
          className={styles.panel}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sectionLabel">Contact</span>
          <h2 className={styles.title}>Let's build reliable payment systems</h2>
          <p className={styles.copy}>
            Open to US remote Senior Backend / Fintech engineering roles. Reach out for
            conversations about ACH platforms, reconciliation, and cloud backends.
          </p>

          <div className={styles.grid}>
            {links.map((link) => (
              <a key={link.label} className={styles.linkCard} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>
                <span className={styles.linkLabel}>{link.label}</span>
                <span className={styles.linkValue}>{link.value}</span>
              </a>
            ))}
          </div>

          <a className={`btn btnPrimary ${styles.cta}`} href={`mailto:${profile.email}`}>
            Email Michael
          </a>
        </motion.div>
      </div>
    </section>
  )
}
