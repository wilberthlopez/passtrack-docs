import type { ReactNode } from 'react';
import styles from './Callout.module.css';

type CalloutVariant = 'tip' | 'note';

const LABELS: Record<CalloutVariant, string> = { tip: 'TIP', note: 'NOTA' };

interface CalloutProps {
  variant?: CalloutVariant;
  children: ReactNode;
}

export function Callout({ variant = 'note', children }: CalloutProps) {
  return (
    <div className={`${styles.callout} ${styles[variant]}`}>
      <span className={styles.label}>{LABELS[variant]}</span>
      <p className={styles.text}>{children}</p>
    </div>
  );
}
