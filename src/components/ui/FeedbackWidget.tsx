import { useState } from 'react';
import styles from './FeedbackWidget.module.css';

export function FeedbackWidget() {
  const [voted, setVoted] = useState(false);

  return (
    <div className={styles.wrap}>
      <span className={styles.question}>¿Te resultó útil esta página?</span>
      {voted ? (
        <span className={styles.thanks}>¡Gracias por tu opinión!</span>
      ) : (
        <div className={styles.buttons}>
          <button type="button" className={styles.button} onClick={() => setVoted(true)}>
            Sí
          </button>
          <button type="button" className={styles.button} onClick={() => setVoted(true)}>
            No
          </button>
        </div>
      )}
    </div>
  );
}
