import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export function Header({ title}) {
    return (
        <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>
          <span className={styles.icon} aria-hidden="true">🎬</span>
          <span className={styles.title}>{title}</span>
        </NavLink>

        <nav className={styles.nav} aria-label="Головна навігація">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Фільми
          </NavLink>
        </nav>
      </div>
    </header>
  );
}