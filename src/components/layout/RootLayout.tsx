import { Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { useScrollToHash } from '../../hooks/useScrollToHash';
import styles from './RootLayout.module.css';

export function RootLayout() {
  useScrollToHash();

  return (
    <div className={styles.page}>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}
