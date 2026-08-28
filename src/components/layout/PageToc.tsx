import { Fragment } from 'react';
import { getManual, type ManualSlug } from '../../data/manuals';
import styles from './PageToc.module.css';

export function PageToc({ currentSlug }: { currentSlug: ManualSlug }) {
  const manual = getManual(currentSlug);
  if (!manual) return null;

  return (
    <aside className={styles.toc}>
      <p className={styles.heading}>EN ESTA PÁGINA</p>
      <nav className={styles.nav}>
        {manual.sections.map((section) => (
          <Fragment key={section.id}>
            <a href={`#${section.id}`} className={styles.topLink}>
              {section.title}
            </a>
            {section.children?.map((child) => (
              <a key={child.id} href={`#${child.id}`} className={styles.childLink}>
                {child.title}
              </a>
            ))}
          </Fragment>
        ))}
      </nav>
    </aside>
  );
}
