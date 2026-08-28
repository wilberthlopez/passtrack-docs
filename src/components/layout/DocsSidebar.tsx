import { Link } from 'react-router-dom';
import { MANUALS, type ManualSlug } from '../../data/manuals';
import styles from './DocsSidebar.module.css';

export function DocsSidebar({ currentSlug }: { currentSlug: ManualSlug }) {
  return (
    <aside className={styles.sidebar}>
      <Link to="/" className={styles.back}>
        ← Documentación PassTrack
      </Link>
      <p className={styles.heading}>MANUALES</p>
      {MANUALS.map((manual) => {
        const isCurrent = manual.slug === currentSlug;
        return (
          <details key={manual.slug} open={isCurrent} className={styles.group}>
            <summary className={isCurrent ? styles.summaryActive : styles.summary}>
              {manual.label}
            </summary>
            <nav className={styles.subnav}>
              {manual.sections.map((section) => (
                <Link
                  key={section.id}
                  to={isCurrent ? `#${section.id}` : `${manual.path}#${section.id}`}
                  className={isCurrent ? styles.subLinkActive : styles.subLink}
                >
                  {section.title}
                </Link>
              ))}
            </nav>
          </details>
        );
      })}
    </aside>
  );
}
