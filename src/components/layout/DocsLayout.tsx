import type { ReactNode } from 'react';
import type { ManualSlug } from '../../data/manuals';
import { DocsSidebar } from './DocsSidebar';
import { PageToc } from './PageToc';
import styles from './DocsLayout.module.css';

interface DocsLayoutProps {
  currentSlug: ManualSlug;
  children: ReactNode;
}

export function DocsLayout({ currentSlug, children }: DocsLayoutProps) {
  return (
    <div className={styles.grid}>
      <DocsSidebar currentSlug={currentSlug} />
      <main className={styles.main}>{children}</main>
      <PageToc currentSlug={currentSlug} />
    </div>
  );
}
