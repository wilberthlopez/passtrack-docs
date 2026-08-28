import { Link } from 'react-router-dom';
import { MANUALS } from '../../data/manuals';
import logo from '../../assets/logo.webp';
import styles from './SiteFooter.module.css';

const RESOURCE_LINKS = [
  { label: 'Centro de ayuda', href: '/' },
  { label: 'Buenas prácticas', href: '/admins#practicas' },
  { label: 'Problemas comunes', href: '/invitados#problemas' },
  { label: 'Casos en el punto de acceso', href: '/guardia#casos' },
];

const PASSTRACK_LINKS = [
  { label: 'Sitio web', href: 'https://www.passtrack.mx' },
  { label: 'Iniciar sesión', href: 'https://tenant.passtrack.mx' },
  { label: 'Contacto', href: 'https://www.passtrack.mx' },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.about}>
            <img src={logo} alt="PassTrack Docs" className={styles.logo} />
            <span className={styles.tagline}>
              Manuales de la plataforma de control de accesos PassTrack.
            </span>
          </div>

          <div>
            <p className={styles.heading}>MANUALES</p>
            <nav className={styles.linkList}>
              {MANUALS.map((manual) => (
                <Link key={manual.slug} to={manual.path} className={styles.link}>
                  {manual.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className={styles.heading}>RECURSOS</p>
            <nav className={styles.linkList}>
              {RESOURCE_LINKS.map((item) => (
                <Link key={item.label} to={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className={styles.heading}>PASSTRACK</p>
            <nav className={styles.linkList}>
              {PASSTRACK_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span className={styles.copyright}>
            © 2026 PassTrack · Contenido basado en la documentación oficial
          </span>
          <nav className={styles.bottomLinks}>
            <a href="https://www.passtrack.mx" target="_blank" rel="noreferrer" className={styles.bottomLink}>
              Aviso de privacidad
            </a>
            <a href="https://www.passtrack.mx" target="_blank" rel="noreferrer" className={styles.bottomLink}>
              passtrack.mx
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
