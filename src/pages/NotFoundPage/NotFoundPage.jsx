import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.box}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Сторінку не знайдено</h1>
      <p className={styles.text}>
        Схоже, такої адреси не існує. Поверніться до каталогу фільмів.
      </p>
      <Link to="/" className={styles.link}>
        ← На головну
      </Link>
    </section>
  );
}