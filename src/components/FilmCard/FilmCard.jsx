import { Link } from 'react-router';
import styles from './FilmCard.module.css';

export function FilmCard({ film }) {
  const filmUrl = `/film/${film.id}`;

  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <Link to={filmUrl} className={styles.posterLink}>
          <img
            className={styles.poster}
            src={film.image}
            alt={film.title}
            loading="lazy"
          />
        </Link>
        <span className={styles.score}>🍅 {film.rt_score}%</span>
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link to={filmUrl} className={styles.titleLink}>
            {film.title}
          </Link>
        </h2>
        <p className={styles.meta}>
          {film.release_date} · {film.director}
        </p>
      </div>
    </article>
  );
}