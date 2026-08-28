import type { ReactNode } from 'react';
import styles from './InlineCode.module.css';

export function InlineCode({ children }: { children: ReactNode }) {
  return <span className={styles.code}>{children}</span>;
}
