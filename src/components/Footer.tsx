import { profile } from '../data/content'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <p>
        © {year} {profile.name} · Built for US remote opportunities ·{' '}
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
    </footer>
  )
}
