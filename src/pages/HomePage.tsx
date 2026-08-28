import { Link } from 'react-router-dom';
import { CircleHelp, QrCode, Settings, ShieldCheck, User, UserPlus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { MANUALS, type ManualSlug } from '../data/manuals';
import styles from './HomePage.module.css';

const MANUAL_ICONS: Record<ManualSlug, LucideIcon> = {
  admins: Settings,
  usuarios: User,
  'usuario-secundario': UserPlus,
  guardia: ShieldCheck,
  invitados: QrCode,
};

export function HomePage() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Documentación PassTrack</h1>
          <p className={styles.heroSubtitle}>
            Manuales y guías de la plataforma de control de accesos: llaves dinámicas,
            invitaciones, bitácora y administración del recinto.
          </p>
        </div>
      </div>

      <main className={styles.main}>
        <p className={styles.eyebrow}>MANUALES POR ROL</p>
        <div className={styles.grid}>
          {MANUALS.map((manual) => {
            const Icon = MANUAL_ICONS[manual.slug];
            return (
              <Link key={manual.slug} to={manual.path} className={styles.card}>
                <span className={styles.cardIcon}>
                  <Icon size={20} strokeWidth={2.25} />
                </span>
                <span className={styles.cardTitle}>{manual.label}</span>
                <span className={styles.cardDescription}>{manual.description}</span>
                <span className={styles.cardCta}>Leer manual →</span>
              </Link>
            );
          })}

          <div className={styles.helpCard}>
            <span className={styles.helpIcon}>
              <CircleHelp size={20} strokeWidth={2.25} />
            </span>
            <span className={styles.cardTitle}>¿Necesitas más ayuda?</span>
            <span className={styles.cardDescription}>
              Para dar de alta puntos de acceso, dispositivos o resolver dudas de
              configuración, comunícate con tu contacto PassTrack.
            </span>
            <a
              href="https://www.passtrack.mx"
              target="_blank"
              rel="noreferrer"
              className={styles.helpLink}
            >
              www.passtrack.mx →
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
