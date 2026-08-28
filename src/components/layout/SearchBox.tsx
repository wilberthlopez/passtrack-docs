import { Link } from 'react-router-dom';
import { useSearch } from '../../hooks/useSearch';
import styles from './SearchBox.module.css';

export function SearchBox() {
  const { query, setQuery, inputRef, results, showResults, noResults, clear } = useSearch();

  return (
    <div className={styles.wrap}>
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar en la documentación…"
        className={styles.input}
      />
      <span className={styles.icon}>⌕</span>
      <span className={styles.kbd}>
        <span className={styles.key}>Ctrl</span>
        <span className={styles.key}>K</span>
      </span>
      {showResults && (
        <div className={styles.results}>
          {results.map((r) => (
            <Link key={r.h} to={r.h} onClick={clear} className={styles.result}>
              <span className={styles.resultTitle}>{r.t}</span>
              <span className={styles.resultMeta}>Manual · {r.m}</span>
            </Link>
          ))}
          {noResults && <div className={styles.empty}>Sin resultados</div>}
        </div>
      )}
    </div>
  );
}
