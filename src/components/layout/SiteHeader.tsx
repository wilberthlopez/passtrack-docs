import { Link } from 'react-router-dom';
import { SearchBox } from './SearchBox';
import logo from '../../assets/logo-header.webp';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <img src={logo} alt="PassTrack Docs" className={styles.logo} />
        </Link>
        <SearchBox />
        <nav className={styles.nav}>
          <a href="https://www.passtrack.mx" target="_blank" rel="noreferrer" className={styles.navLink}>
            passtrack.mx
          </a>
          <a href="https://tenant.passtrack.mx" target="_blank" rel="noreferrer" className={styles.cta}>
            Iniciar sesión
          </a>
        </nav>
      </div>
    </header>
  );
}
