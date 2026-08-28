import { Link } from 'react-router-dom';
import styles from './PageNav.module.css';

interface PageNavLink {
  href: string;
  label: string;
}

interface PageNavProps {
  prev?: PageNavLink;
  next?: PageNavLink;
}

export function PageNav({ prev, next }: PageNavProps) {
  return (
    <nav className={styles.nav}>
      {prev ? (
        <Link to={prev.href} className={styles.link}>
          <span className={styles.eyebrow}>← ANTERIOR</span>
          <span className={styles.title}>{prev.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.href} className={`${styles.link} ${styles.next}`}>
          <span className={styles.eyebrow}>SIGUIENTE →</span>
          <span className={styles.title}>{next.label}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
